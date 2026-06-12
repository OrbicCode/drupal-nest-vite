import { Controller, Get } from '@nestjs/common';
import { DrupalService } from './drupal.service';

@Controller('drupal')
export class DrupalController {
  constructor(private readonly drupalService: DrupalService) {}

  @Get('test')
  async test() {
    return this.drupalService.test();
  }

  @Get('homepage-config')
  async getHomepageConfig() {
    return this.drupalService.getHomepageConfig();
  }
}
