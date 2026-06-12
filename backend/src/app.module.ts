import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DrupalModule } from './drupal/drupal.module';

@Module({
  imports: [DrupalModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
