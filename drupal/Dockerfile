FROM drupal:11.3-php8.5-apache

# Install system packages required for Composer, Git, and various Drupal modules
RUN apt-get update && apt-get install -y \
    git \
    unzip \
    zip \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

RUN composer require drush/drush

EXPOSE 80

RUN ln -sf /bin/bash /bin/sh