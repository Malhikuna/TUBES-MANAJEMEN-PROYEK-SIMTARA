import { Module } from '@nestjs/common';
import { PddiktiController } from './pddikti.controller';
import { PddiktiService } from './pddikti.service';

@Module({
  controllers: [PddiktiController],
  providers: [PddiktiService],
})
export class PddiktiModule {}
