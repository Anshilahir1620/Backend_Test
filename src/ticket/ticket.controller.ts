import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  Request,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';

import { TicketsService } from './ticket.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { AssignTicketDto } from 'src/ticket-status-logs/dto/create-ticket-status-log.dto';
import { UpdateStatusDto } from 'src/ticket-status-logs/dto/update-ticket-status-log.dto';

import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('tickets')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class TicketsController {
  constructor(private service: TicketsService) {}


  @Post()
  @Roles('USER', 'MANAGER')
  create(@Body() dto: CreateTicketDto, @Request() req) {
    return this.service.create(dto, req.user);
  }


  @Get()
  @Roles('MANAGER', 'SUPPORT', 'USER')
  findAll(@Request() req) {
    return this.service.findAll(req.user);
  }

  @Patch(':id/assign')
  @Roles('MANAGER', 'SUPPORT')
  assign(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: AssignTicketDto,
  ) {
    return this.service.assign(id, dto);
  }

  @Patch(':id/status')
  @Roles('MANAGER', 'SUPPORT')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateStatusDto,
    @Request() req,
  ) {
    return this.service.updateStatus(id, dto, req.user);
  }

  @Delete(':id')
  @Roles('MANAGER')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}