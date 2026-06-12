<?php

namespace Drupal\vite_helpers\Controller;

use Drupal\Core\Controller\ControllerBase;
use Symfony\Component\HttpFoundation\JsonResponse;

class ViteHelpersController extends ControllerBase {

  public function test() {
    return new JsonResponse(['message' => 'Vite Helpers Controller is working!']);
  }

  public function getHomepageConfig() {
    $config_page = \Drupal::entityTypeManager()->getStorage('config_pages')->load('homepage');
    if ($config_page) {
      $data = [
        'id' => $config_page->id(),
        'heading' => $config_page->get('field_heading')->value,
      ];
      return new JsonResponse($data);
    } else {
    return new JsonResponse(['error' => 'Config page not found'], 404);
    }
  }
}