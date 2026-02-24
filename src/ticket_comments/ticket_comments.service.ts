import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { TicketComment } from './entities/ticket_comment.entity';
import { Ticket } from 'src/ticket/entities/ticket.entity';
import { User } from '../users/entities/user.entity';
import { CreateCommentDto } from './dto/create-ticket_comment.dto';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(TicketComment)
    private repo: Repository<TicketComment>,

    @InjectRepository(Ticket)
    private ticketRepo: Repository<Ticket>,
  ) {}

  async create(ticketId: number, dto: CreateCommentDto, user: any) {
    const ticket = await this.ticketRepo.findOne({
      where: { id: ticketId },
      relations: ['createdBy', 'assignedTo'],
    });

    if (!ticket) throw new NotFoundException('Ticket not found');


    if (user.role === 'USER' && ticket.createdBy.id !== user.id) {
      throw new ForbiddenException();
    }

    if (
      user.role === 'SUPPORT' &&
      ticket.assignedTo?.id !== user.id
    ) {
      throw new ForbiddenException();
    }

    const comment = this.repo.create({
      comment: dto.comment,
      ticket,
      user,
    });

    return this.repo.save(comment);
  }

  async findAll(ticketId: number, user: any) {
    const ticket = await this.ticketRepo.findOne({
      where: { id: ticketId },
      relations: ['createdBy', 'assignedTo'],
    });

    if (!ticket) throw new NotFoundException();

    if (user.role === 'USER' && ticket.createdBy.id !== user.id)
      throw new ForbiddenException();

    if (
      user.role === 'SUPPORT' &&
      ticket.assignedTo?.id !== user.id
    )
      throw new ForbiddenException();

    return this.repo.find({
      where: { ticket: { id: ticketId } },
      relations: ['user'],
    });
  }

  async remove(id: number, user: any) {
    const comment = await this.repo.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!comment) throw new NotFoundException();

    if (user.role !== 'MANAGER' && comment.user.id !== user.id)
      throw new ForbiddenException();

    return this.repo.remove(comment);
  }
}