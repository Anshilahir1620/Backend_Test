import { Module } from '@nestjs/common';
import { TicketsController } from './ticket.controller';
import { TicketsService } from './ticket.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ticket, TicketStatus } from './entities/ticket.entity';
import { User } from 'src/users/entities/user.entity';
import { TicketStatusLog } from 'src/ticket-status-logs/entities/ticket-status-log.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ticket, User, TicketStatusLog])],
  controllers: [TicketsController],
  providers: [TicketsService],
  exports: [TicketsService]
})
export class TicketModule {}
