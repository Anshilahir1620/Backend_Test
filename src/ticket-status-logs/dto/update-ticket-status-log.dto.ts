import { IsEnum } from 'class-validator';
import { TicketStatus } from 'src/ticket/entities/ticket.entity';

export class UpdateStatusDto {
  @IsEnum(TicketStatus)
  status: TicketStatus;
}