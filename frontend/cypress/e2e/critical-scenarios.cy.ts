describe('Tech&Buy Critical Scenarios', () => {

  beforeEach(() => {
    // Avant chaque test, on vide le localStorage et on recharge la page d'accueil
    localStorage.clear();
    cy.visit('/');
  });

  // ✅ Scénario 1 : Parcourt du catalogue, ajout au panier et commande
  it('Scenario 1: Parcourt le catalogue, consulte un produit, ajoute au panier et passe une commande', () => {

    // 1️⃣ Parcourt le catalogue (on prend le premier produit visible)
    cy.get('.mini-product').first().within(() => {
      cy.get('a').click(); // Cliquer sur le produit pour aller sur la page produit
    });

    // 2️⃣ Vérifie qu'on est bien sur la page produit (avec hash)
    cy.url({ timeout: 10000 }).should('include', '#/product/');
    cy.get('h1').should('exist'); // Nom du produit affiché

    // 3️⃣ Ajouter le produit au panier via l'ID #addtocart
    cy.get('#addtocart').click();

    // 4️⃣ Vérifie qu'on est redirigé vers le panier
    cy.url({ timeout: 10000 }).should('include', '#/cart');
    cy.get('#cart-content .cart-line', { timeout: 10000 }).should('have.length.at.least', 1);

    // 5️⃣ Vérifie le nom du produit dans le panier
    cy.get('#cart-content .cart-line').first().within(() => {
      cy.get('p').should('not.be.empty');
      cy.get('input[type="number"]').should('have.value', '1'); // quantité = 1
    });

    // 6️⃣ Passer la commande
    cy.get('#cart-total button').contains('Passer la commande').click();

    // 7️⃣ Vérifie qu'on est sur la page order
    cy.url({ timeout: 15000 }).should('include', '#/order');
    cy.get('form').should('exist');

    // 8️⃣ Remplit le formulaire de commande
    cy.get('input[name="name"]').type('Reda Yahya');
    cy.get('input[name="address"]').type('123 Rue Exemple');
    cy.get('input[name="city"]').type('Casablanca');
    cy.get('input[name="zipcode"]').type('20000');
    cy.get('input[name="email"]').type('redayahya@gmail.com');

    // 9️⃣ Valider la commande
    cy.get('button').contains('Valider la commande').click();

    // 10️⃣ Vérifie qu'on arrive sur la page thanks
    cy.url({ timeout: 10000 }).should('include', '#/thanks');
    cy.get('h1').should('contain.text', 'Merci pour votre commande');
    cy.get('.thanks-actions a').contains('Voir mon panier').should('exist');
    cy.get('.thanks-actions a').contains('Continuer vos achats').should('exist');

  });

  // ✅ Scénario 2 : Gestion du stock insuffisant
  it('Scenario 2: Stock insuffisant', () => {
    cy.get('.mini-product').first().within(() => {
      cy.get('a').click();
    });

    cy.url({ timeout: 10000 }).should('include', '#/product/');
    cy.get('h1').should('exist');

    // Saisie d'une quantité trop grande
    cy.get('#quantity').clear().type('110');
    cy.get('#addtocart').click();

    // Vérifie message d'erreur
    cy.get('.error-message', { timeout: 25000 })
      .should('exist')
      .and('contain.text', 'Quantité trop grande');

    // On reste sur la page produit
    cy.url({ timeout: 10000 }).should('include', '#/product/');
  });


});
