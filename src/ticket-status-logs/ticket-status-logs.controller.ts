import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  UseGuards,
  Request,
} from '@nestjs/common';

import { TicketStatusLogsService } from './ticket-status-logs.service';
import { AuthGuard } from '@nestjs/passport';

@Controller()
@UseGuards(AuthGuard('jwt'))
export class TicketStatusLogsController {
  constructor(private service: TicketStatusLogsService) {}

  @Get('tickets/:id/logs')
  findLogs(
    @Param('id', ParseIntPipe) id: number,
    @Request() req,
  ) {
    return this.service.findByTicket(id, req.user);
  }
}