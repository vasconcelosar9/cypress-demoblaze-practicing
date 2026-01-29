// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// Dimensionamento do browser, acesso ao site de testes e validação
Cypress.Commands.add('visitHome', () => {
  cy.viewport(1440, 900)
  cy.visit('https://www.demoblaze.com/')
  cy.get('nav .navbar-brand#nava').should('be.visible')
})

// Abertura do modal de login
Cypress.Commands.add('openLoginModal', () => {
  cy.get('#login2').click()
})

// Preenchimento do formulário de login
Cypress.Commands.add('fillLoginForm', (user, password) => {
  if (user) {
    cy.get('#loginusername')
      .should('be.visible')
      .should('not.be.disabled')
      .click()
      .clear()
      .type(user, { force: true })
      .should('have.value', user)
  }

  if (password) {
    cy.get('#loginpassword')
      .should('be.visible')
      .should('not.be.disabled')
      .click()
      .clear()
      .type(password, { force: true })
      .should('have.value', password)
  }
})

// Submetendo o login
Cypress.Commands.add('submitLogin', () => {
  cy.contains('button', 'Log in').click()
})

// Todo o processo de login com sucesso
Cypress.Commands.add('login', () => {
  cy.openLoginModal()
  cy.fixture('users').then((users) => {
    cy.fillLoginForm(users.validUser.username, users.validUser.password)
    cy.submitLogin()
  })
  cy.get('#nameofuser').should('be.visible')
})

// Capturar o alerta de browser exibido em algumas ações
Cypress.Commands.add('takeAlert', () => {
  cy.window().then((win) => {
    cy.stub(win, 'alert').as('alert')
  })
})

// Capturar o nome do primeiro produto exibido na página e adaptar para comparação
Cypress.Commands.add('captureFirstProductName', () => {
  cy.get('a.hrefch')
    .first()
    .should('be.visible')
    .invoke('text')
    .then(t => t.trim())
    .as('productName')
})

// Abrir a página do primeiro produto exibido na página e validação
Cypress.Commands.add('openFirstProduct', () => {
  cy.get('a.hrefch')
    .first()
    .should('be.visible')
    .click()

  cy.url().should('include', 'prod.html?idp_=')
})

// Adicionar produto ao carrinho
Cypress.Commands.add('addProductToCart', () => {
  cy.contains('a', 'Add to cart')
    .should('be.visible')
    .click()
})

// Clicar no botão de ir até a página do carrinho
Cypress.Commands.add('goToCart', () => {
  cy.contains('a', 'Cart')
    .should('be.visible')
    .click()
})

// Adicionar o primeiro produto exibido na página ao carrinho
Cypress.Commands.add('addFirstProductToCart', () => {
  cy.captureFirstProductName()
  cy.openFirstProduct()
  cy.takeAlert()
  cy.addProductToCart()
})

// Abrir a página de checkout
Cypress.Commands.add('openPlaceOrder', () => {
  cy.contains('button', 'Place Order')
    .should('be.visible')
    .click()

  cy.get('#orderModal').should('be.visible')
})

// Preencher o formulário de checkout
Cypress.Commands.add('fillOrderForm', ({ name, country, city, card, month, year }) => {
  cy.get('#name')
    .should('be.visible')
    .and('be.enabled')
    .clear()
    .type(name)

  cy.get('#country').clear().type(country)
  cy.get('#city').clear().type(city)
  cy.get('#card').clear().type(card)
  cy.get('#month').clear().type(month)
  cy.get('#year').clear().type(year)
})

// Finalizar o checkout e verificar mensagem de sucesso
Cypress.Commands.add('purchaseAndVerifySuccess', () => {
  cy.contains('button', 'Purchase')
    .should('be.visible')
    .click()

  cy.fixture('messages').then((msg) => {
    cy.get('.sweet-alert', { timeout: 10000 })
      .should('be.visible')
      .and('contain', msg.purchaseSuccess)
  })
})

