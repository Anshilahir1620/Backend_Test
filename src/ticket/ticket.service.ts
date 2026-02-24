import {
  Injectable,
  ForbiddenException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Ticket, TicketStatus } from './entities/ticket.entity';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { AssignTicketDto } from 'src/ticket-status-logs/dto/create-ticket-status-log.dto';
import { UpdateStatusDto } from 'src/ticket-status-logs/dto/update-ticket-status-log.dto';

import { User } from '../users/entities/user.entity';
import { TicketStatusLog } from 'src/ticket-status-logs/entities/ticket-status-log.entity';

@Injectable()
export class TicketsService {
  constructor(
    @InjectRepository(Ticket)
    private repo: Repository<Ticket>,

    @InjectRepository(User)
    private userRepo: Repository<User>,

    @InjectRepository(TicketStatusLog)
    private logRepo: Repository<TicketStatusLog>,
  ) {}


  async create(dto: CreateTicketDto, user: any) {
    return this.repo.save({
      ...dto,
      createdBy: user,
      status: TicketStatus.OPEN,
    });
  }

  async findAll(user: any) {
    if (user.role === 'MANAGER') {
      return this.repo.find({ relations: ['createdBy', 'assignedTo'] });
    }

    if (user.role === 'SUPPORT') {
      return this.repo.find({
        where: { assignedTo: { id: user.id } },
        relations: ['createdBy', 'assignedTo'],
      });
    }

    return this.repo.find({
      where: { createdBy: { id: user.id } },
      relations: ['createdBy', 'assignedTo'],
    });
  }


  async assign(id: number, dto: AssignTicketDto) {
    const ticket = await this.repo.findOne({ where: { id } });
    if (!ticket) throw new NotFoundException();

    const user = await this.userRepo.findOne({
      where: { id: dto.userId },
      relations: ['role'],
    });

    if (!user) throw new NotFoundException();

    if (user.role.name === 'USER')
      throw new BadRequestException('Cannot assign to USER');

    ticket.assignedTo = user;

    return this.repo.save(ticket);
  }

  
  async updateStatus(id: number, dto: UpdateStatusDto, currentUser: any) {
    const ticket = await this.repo.findOne({ where: { id } });
    if (!ticket) throw new NotFoundException();

    const allowed = {
      OPEN: 'IN_PROGRESS',
      IN_PROGRESS: 'RESOLVED',
      RESOLVED: 'CLOSED',
    };

    if (allowed[ticket.status] !== dto.status)
      throw new BadRequestException('Invalid transition');

    await this.logRepo.save({
      ticket,
      oldStatus: ticket.status,
      newStatus: dto.status,
      changedBy: currentUser,
    });

    ticket.status = dto.status;

    return this.repo.save(ticket);
  }


  async remove(id: number) {
    const ticket = await this.repo.findOne({ where: { id } });
    if (!ticket) throw new NotFoundException();

    await this.repo.remove(ticket);

    return { message: 'Ticket deleted' };
  }
}