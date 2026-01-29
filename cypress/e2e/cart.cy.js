describe('Cart', () => {
    beforeEach(() => {
        cy.visitHome()
        cy.login()

    })

    it('Deve adicionar produto ao carrinho', () => {
        cy.addFirstProductToCart()

        cy.fixture('messages').then((msg) => {
            cy.get('@alert')
                .should('have.been.calledWith', msg.productAdded)
        })

        cy.goToCart()

        cy.get('@productName').then((name) => {
            cy.get('#tbodyid')
                .should('be.visible')
                .and('contain', name.trim())

        })
    })
    it('Deve deletar um item do carrinho', () => {
        cy.addFirstProductToCart()
        cy.fixture('messages').then((msg) => {
            cy.get('@alert')
                .should('have.been.calledOnce')
                .and('have.been.calledWith', msg.productAdded)
        })

        cy.goToCart()
        cy.get('#tbodyid tr').then(($rowsBefore) => {
            const quantityBefore = $rowsBefore.length
            cy.get('#tbodyid a')
                .contains('Delete')
                .first()
                .click()
            cy.get('#tbodyid tr', { timeout: 10000 })
                .should('have.length', quantityBefore - 1)
        })
    })
    it('Deve acessar o checkout', () => {
        cy.addFirstProductToCart()
        cy.fixture('messages').then((msg) => {
            cy.get('@alert')
                .should('have.been.calledWith', msg.productAdded)
        })

        cy.goToCart()
        cy.openPlaceOrder()
    })
    it('Deve finalizar a compra', () => {
        cy.addFirstProductToCart()
        cy.fixture('messages').then((msg) => {
            cy.get('@alert')
                .should('have.been.calledWith', msg.productAdded)
        })

        cy.goToCart()
        cy.openPlaceOrder()

        cy.fixture('order').then((order) => {
            cy.fillOrderForm(order.defaultOrder)
        })
        cy.purchaseAndVerifySuccess()
    })
})