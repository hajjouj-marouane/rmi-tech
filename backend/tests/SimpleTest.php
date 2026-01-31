<?php

namespace App\Tests;

use App\Controller\ProductsController;
use App\Controller\CategoriesController;
use App\Repository\ProductRepository;
use App\Repository\CategoryRepository;
use App\Entity\Product;
use App\Entity\Category;
use App\Entity\User;
use PHPUnit\Framework\TestCase;
use Symfony\Component\HttpFoundation\JsonResponse;
use App\Repository\UserRepository;
use Symfony\Component\Security\Core\Exception\UnsupportedUserException;
use Symfony\Component\Security\Core\User\PasswordAuthenticatedUserInterface;

class SimpleTest extends TestCase
{
    public function testEntities()
    {
        // 1. Test de l'entité Category
        $category = new Category();
        $category->setName('Électronique');

        $this->assertEquals('Électronique', $category->getName());
        $this->assertNull($category->getId());
        $this->assertCount(0, $category->getProducts());

        // 2. Test de l'entité Product
        $product = new Product();
        $product->setName('PC Gamer')
            ->setReference('REF-123')
            ->setPrice(1200.50)
            ->setDescription('Description longue')
            ->setShortDescription('Description courte')
            ->setImage('pc.jpg')
            ->setBest(true)
            ->setSuggested(false);

        $this->assertEquals('PC Gamer', $product->getName());
        $this->assertEquals(1200.50, $product->getPrice());
        $this->assertTrue($product->isBest());
        $this->assertFalse($product->isSuggested());

        // Test de la relation Category <-> Product
        $category->addProduct($product);
        $this->assertCount(1, $category->getProducts());
        $this->assertEquals($category, $product->getCategory());

        $category->removeProduct($product);
        $this->assertCount(0, $category->getProducts());

        // 3. Test de l'entité User
        $user = new User();
        $user->setEmail('admin@techbuy.fr')
            ->setPassword('password123')
            ->setRoles(['ROLE_ADMIN']);

        $this->assertEquals('admin@techbuy.fr', $user->getEmail());
        $this->assertEquals('admin@techbuy.fr', $user->getUserIdentifier());
        $this->assertContains('ROLE_ADMIN', $user->getRoles());
        $this->assertContains('ROLE_USER', $user->getRoles()); // Test du rôle par défaut
        $this->assertEquals('password123', $user->getPassword());

        // Appel d'une méthode vide pour la couverture
        $user->eraseCredentials();
    }

    public function testControllers()
    {
        // On crée des "Mocks" (doublures) des Repositories pour éviter de toucher à la vraie BDD
        $productRepo = $this->createMock(ProductRepository::class);
        $productRepo->method('findAll')->willReturn([]);
        $productRepo->method('findBy')->willReturn([]);

        $categoryRepo = $this->createMock(CategoryRepository::class);
        $categoryRepo->method('findAll')->willReturn([]);

        // 1. Test ProductsController
        $productController = new ProductsController();
        // On force Symfony à charger le container de base pour la méthode json()
        $productController->setContainer($this->createMock(\Symfony\Component\DependencyInjection\ContainerInterface::class));

        // On appelle les méthodes pour couvrir les lignes
        $this->assertInstanceOf(JsonResponse::class, $productController->getProducts($productRepo));
        $this->assertInstanceOf(JsonResponse::class, $productController->getBestProducts($productRepo));
        $this->assertInstanceOf(JsonResponse::class, $productController->getSuggestedProducts($productRepo));

        // Test de getProduct (avec une entité fictive)
        $dummyProduct = new Product();
        $this->assertInstanceOf(JsonResponse::class, $productController->getProduct($dummyProduct));

        // 2. Test CategoriesController
        $categoryController = new CategoriesController();
        $categoryController->setContainer($this->createMock(\Symfony\Component\DependencyInjection\ContainerInterface::class));

        $this->assertInstanceOf(JsonResponse::class, $categoryController->getCategories($categoryRepo));

        // Test de getCategory
        $dummyCategory = new Category();
        $this->assertInstanceOf(JsonResponse::class, $categoryController->getCategory($dummyCategory));
    }

    public function testUserRepository()
    {
        $mockUser = $this->createMock(PasswordAuthenticatedUserInterface::class);
        $registry = $this->createMock(\Doctrine\Persistence\ManagerRegistry::class);

        $repository = new UserRepository($registry);

        // On teste la méthode upgradePassword pour couvrir les lignes
        $this->expectException(UnsupportedUserException::class);
        $repository->upgradePassword($mockUser, 'new_password');
    }
}
