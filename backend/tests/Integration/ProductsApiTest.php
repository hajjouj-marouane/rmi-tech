<?php

namespace App\Tests\Integration;

use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

class ProductsApiTest extends WebTestCase
{
    public function testGetBestProducts(): void
    {
        $client = static::createClient();
        $client->request('GET', '/products/best');

        $this->assertResponseIsSuccessful();
        $this->assertResponseHeaderSame('content-type', 'application/json');

        $data = json_decode($client->getResponse()->getContent(), true);
        $this->assertIsArray($data);
    }

    public function testGetSuggestedProducts(): void
    {
        $client = static::createClient();
        $client->request('GET', '/products/suggested');

        $this->assertResponseIsSuccessful();
        $data = json_decode($client->getResponse()->getContent(), true);
        $this->assertIsArray($data);
    }

    public function testGetProduct(): void
    {
        $client = static::createClient();
        $client->request('GET', '/products/1'); // Suppose qu'un produit existe

        $this->assertTrue(
            $client->getResponse()->getStatusCode() === 200
            || $client->getResponse()->getStatusCode() === 404
        );
    }
}
