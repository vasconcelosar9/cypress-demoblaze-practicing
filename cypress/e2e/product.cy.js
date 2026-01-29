describe('Products', () => {
    beforeEach(() => {
        cy.visitHome()
        cy.login()
    })

    it('Deve acessar o produto', () => {
        cy.openFirstProduct()
        cy.get('.name').should('be.visible')
    })
})