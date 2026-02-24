import { PartialType } from '@nestjs/mapped-types';
import { CreateCommentDto } from './create-ticket_comment.dto';

export class UpdateTicketCommentDto extends PartialType(CreateCommentDto) {}
