import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TicketStatusLogsService } from './ticket-status-logs.service';
import { TicketStatusLogsController } from './ticket-status-logs.controller';

import { TicketStatusLog } from './entities/ticket-status-log.entity';
import { Ticket } from 'src/ticket/entities/ticket.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([TicketStatusLog, Ticket]),
  ],
  controllers: [TicketStatusLogsController],
  providers: [TicketStatusLogsService],
})
export class TicketStatusLogsModule {}