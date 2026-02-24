import {
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { TicketStatusLog } from './entities/ticket-status-log.entity';
import { Ticket } from 'src/ticket/entities/ticket.entity';

@Injectable()
export class TicketStatusLogsService {
  constructor(
    @InjectRepository(TicketStatusLog)
    private repo: Repository<TicketStatusLog>,

    @InjectRepository(Ticket)
    private ticketRepo: Repository<Ticket>,
  ) {}

  async findByTicket(ticketId: number, user: any) {
    const ticket = await this.ticketRepo.findOne({
      where: { id: ticketId },
      relations: ['createdBy', 'assignedTo'],
    });

    if (!ticket) throw new NotFoundException('Ticket not found');

    // RBAC
    if (user.role === 'USER' && ticket.createdBy.id !== user.id)
      throw new ForbiddenException();

    if (
      user.role === 'SUPPORT' &&
      ticket.assignedTo?.id !== user.id
    )
      throw new ForbiddenException();

    return this.repo.find({
      where: { ticket: { id: ticketId } },
      relations: ['changedBy'],
      order: { changedAt: 'ASC' },
    });
  }
}