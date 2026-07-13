import { Module } from '@nestjs/common';
import { EwsService } from './ews.service';
import { EwsController } from './ews.controller';

@Module({
  providers: [EwsService],
  controllers: [EwsController]
})
export class EwsModule {}
