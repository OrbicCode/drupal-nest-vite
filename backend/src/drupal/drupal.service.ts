import { Injectable } from '@nestjs/common';

@Injectable()
export class DrupalService {
  async test() {
    return { message: 'Drupal service is working!' };
  }
}
