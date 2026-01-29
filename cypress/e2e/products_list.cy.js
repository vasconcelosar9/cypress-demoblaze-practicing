describe('ProductsList', () => {
    beforeEach(() => {
        cy.visitHome()
        cy.login()
    })

    it('Deve deslogar com sucesso', () => {
        cy.get('#logout2').click()
        cy.get('#login2').should('be.visible')
    })
    it('Deve navegar para o próximo item do carrossel', () => {
        cy.get('.carousel-item.active').should('exist')

        // Pega o item ativo no carrossel através de uma jquery do Cypress e cria variável com a quantidade total de itens
        cy.get('.carousel-item.active').then(($active) => {
            const $items = Cypress.$('.carousel-item')
            const indexAtual = $items.index($active)
            const total = $items.length

            cy.get('.carousel-control-next')
                .should('be.visible')
                .click()

            // Calcula o índice esperado do próximo item, tratando o caso em que o item atual é o último
            cy.get('.carousel-item.active')
                .should(($novoAtivo) => {
                    const novoIndex = $items.index($novoAtivo)
                    const indexEsperado = (indexAtual + 1) % total
                    expect(novoIndex).to.eq(indexEsperado)
                })
        })
    })
    it('Deve navegar para o item anterior do carrossel', () => {
        cy.get('.carousel-item.active').should('exist')

        cy.get('.carousel-item.active').then(($active) => {
            const $items = Cypress.$('.carousel-item')
            const indexAtual = $items.index($active)
            const total = $items.length

            cy.get('.carousel-control-prev')
                .should('be.visible')
                .click()

            // Calcula o índice esperado do próximo item, tratando o caso em que o item atual é o primeiro
            cy.get('.carousel-item.active')
                .should(($novoAtivo) => {
                    const novoIndex = $items.index($novoAtivo)
                    const indexEsperado = (indexAtual - 1 + total) % total
                    expect(novoIndex).to.eq(indexEsperado)
                })
        })
    })

})