<?php

namespace App\Tests\Integration;

use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

class CategoriesApiTest extends WebTestCase
{
    public function testGetCategories(): void
    {
        $client = static::createClient();
        $client->request('GET', '/categories');

        $this->assertResponseIsSuccessful();
        $this->assertResponseHeaderSame('content-type', 'application/json');

        $data = json_decode($client->getResponse()->getContent(), true);
        $this->assertIsArray($data);
    }

    public function testGetCategory(): void
    {
        $client = static::createClient();
        $client->request('GET', '/categories/1'); // On suppose qu'une catégorie existe

        $this->assertTrue(
            $client->getResponse()->getStatusCode() === 200
            || $client->getResponse()->getStatusCode() === 404
        );
    }
}
