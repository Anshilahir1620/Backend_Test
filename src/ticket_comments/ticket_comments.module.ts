import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CommentsService } from './ticket_comments.service';
import { CommentsController } from './ticket_comments.controller';

import { TicketComment } from './entities/ticket_comment.entity';
import { Ticket } from 'src/ticket/entities/ticket.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TicketComment, Ticket])],
  controllers: [CommentsController],
  providers: [CommentsService],
})
export class CommentsModule {}