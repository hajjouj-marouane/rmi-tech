FROM php:8.1-fpm

# Chemin absolu
WORKDIR /var/www/backend

# Installation des dépendances système + extensions PHP + Composer (RUN fusionné)
RUN apt-get update \
    && apt-get install -y \
        curl \
        libicu-dev \
        libpq-dev \
        libzip-dev \
    && docker-php-ext-install -j$(nproc) intl pdo pdo_mysql zip \
    && curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

COPY . .

RUN composer install --prefer-dist --no-progress --no-interaction

EXPOSE 8081

CMD ["php", "-S", "0.0.0.0:8081", "-t", "public/"]
