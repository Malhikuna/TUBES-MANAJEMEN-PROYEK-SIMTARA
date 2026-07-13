import { Controller, Get } from '@nestjs/common';
import { PddiktiService } from './pddikti.service';

@Controller('api/v1/pddikti')
export class PddiktiController {
  constructor(private readonly pddiktiService: PddiktiService) {}

  @Get('logs')
  async getLogs() {
    return this.pddiktiService.getSyncLogs();
  }
}
