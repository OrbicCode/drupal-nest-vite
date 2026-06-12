import { Injectable } from '@nestjs/common';

@Injectable()
export class DrupalService {
  async test() {
    return { message: 'Drupal service is working!' };
  }

  async getHomepageConfig() {
    const response = await fetch('http://drupal/api/homepage-config');
    if (response.ok) {
      console.log('Received response from Drupal:', response);
      return response.json();
    }
  }
}
