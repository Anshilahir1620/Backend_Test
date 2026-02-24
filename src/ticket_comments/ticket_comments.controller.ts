import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  Body,
  UseGuards,
  Request,
  ParseIntPipe,
} from '@nestjs/common';

import { CommentsService } from './ticket_comments.service';
import { CreateCommentDto } from './dto/create-ticket_comment.dto';

import { AuthGuard } from '@nestjs/passport';

@Controller()
@UseGuards(AuthGuard('jwt'))
export class CommentsController {
  constructor(private service: CommentsService) {}

  @Post('tickets/:id/comments')
  create(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateCommentDto,
    @Request() req,
  ) {
    return this.service.create(id, dto, req.user);
  }

  @Get('tickets/:id/comments')
  findAll(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.service.findAll(id, req.user);
  }

  @Delete('comments/:id')
  remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.service.remove(id, req.user);
  }
}