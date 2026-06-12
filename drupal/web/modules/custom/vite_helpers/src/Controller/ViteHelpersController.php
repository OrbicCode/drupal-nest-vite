<?php

namespace Drupal\vite_helpers\Controller;

use Drupal\Core\Controller\ControllerBase;
use Symfony\Component\HttpFoundation\JsonResponse;

class ViteHelpersController extends ControllerBase {

  public function test() {
    return new JsonResponse(['message' => 'Vite Helpers Controller is working!']);
  }

}