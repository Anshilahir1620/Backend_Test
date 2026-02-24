import { Test, TestingModule } from '@nestjs/testing';
import { CommentsController } from './ticket_comments.controller';
import { CommentsService } from './ticket_comments.service';

describe('TicketCommentsController', () => {
  let controller: CommentsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommentsController],
      providers: [CommentsService],
    }).compile();

    controller = module.get<CommentsController>(CommentsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
