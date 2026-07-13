import { Controller, Get } from '@nestjs/common';
import { EwsService } from './ews.service';

@Controller('api/v1/ews')
export class EwsController {
  constructor(private readonly ewsService: EwsService) {}

  @Get()
  async getAlerts() {
    return this.ewsService.getAlertData();
  }
}
