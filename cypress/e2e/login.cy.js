describe('Login', () => {

  beforeEach(() => {
    cy.visitHome()
  })

  it('Deve logar com sucesso', () => {
    cy.openLoginModal()
    cy.fixture('users').then((users) => {
      cy.fillLoginForm(users.validUser.username, users.validUser.password)
    })
    cy.submitLogin()

    cy.get('#nameofuser').should('be.visible')
  })

  it('Deve impedir login sem informar credenciais', () => {
    cy.takeAlert()
    cy.openLoginModal()
    cy.submitLogin()

    cy.fixture('messages').then((msg) => {
      cy.get('@alert')
        .should('have.been.calledWith', msg.emptyLoginFields)
    })
  })

  it('Deve impedir login sem informar senha', () => {
    cy.takeAlert()
    cy.openLoginModal()
    cy.fixture('users').then((users) => {
      cy.fillLoginForm(users.validUser.username, null)
    })
    cy.submitLogin()

    cy.fixture('messages').then((msg) => {
      cy.get('@alert')
        .should('have.been.calledWith', msg.emptyLoginFields)
    })
  })

  it('Deve impedir login sem informar usuário', () => {
    cy.takeAlert()
    cy.openLoginModal()
    cy.fixture('users').then((users) => {
      cy.fillLoginForm(null, users.validUser.password)
    })
    cy.submitLogin()

    cy.fixture('messages').then((msg) => {
      cy.get('@alert')
        .should('have.been.calledWith', msg.emptyLoginFields)
    })
  })

  it('Deve impedir login com usuário inválido', () => {
    cy.takeAlert()
    cy.openLoginModal()
    cy.fixture('users').then((users) => {
      cy.fillLoginForm(users.invalidUser.username, users.validUser.password)
    })
    cy.submitLogin()

    cy.fixture('messages').then((msg) => {
      cy.get('@alert')
        .should('have.been.calledWith', msg.loginError)
    })
  })

  it('Deve impedir login com senha inválida', () => {
    cy.takeAlert()
    cy.openLoginModal()
    cy.fixture('users').then((users) => {
      cy.fillLoginForm(users.validUser.username, users.invalidUser.password)
    })
    cy.submitLogin()

    cy.fixture('messages').then((msg) => {
      cy.get('@alert')
        .should('have.been.calledWith', msg.loginError)
    })
  })
})
