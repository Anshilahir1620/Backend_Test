import { Test, TestingModule } from '@nestjs/testing';
import { TicketsController } from './ticket.controller';
import { TicketsService } from './ticket.service';

describe('TicketController', () => {
  let controller: TicketsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TicketsController],
      providers: [TicketsService],
    }).compile();

    controller = module.get<TicketsController>(TicketsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
