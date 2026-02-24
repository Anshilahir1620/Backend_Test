import { Test, TestingModule } from '@nestjs/testing';
import { TicketStatusLogsController } from './ticket-status-logs.controller';
import { TicketStatusLogsService } from './ticket-status-logs.service';

describe('TicketStatusLogsController', () => {
  let controller: TicketStatusLogsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TicketStatusLogsController],
      providers: [TicketStatusLogsService],
    }).compile();

    controller = module.get<TicketStatusLogsController>(TicketStatusLogsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
