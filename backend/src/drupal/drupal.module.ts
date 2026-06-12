import { Module } from '@nestjs/common';
import { DrupalService } from './drupal.service';
import { DrupalController } from './drupal.controller';

@Module({
  controllers: [DrupalController],
  providers: [DrupalService],
})
export class DrupalModule {}
