describe('Testes para a agenda de contatos', () => {
    
beforeEach(() => {
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
})

it('Deve incluir um novo contato', () => {
    cy.get('input[type="text"]').type('Novo Contato Teste')
    cy.get('input[type="email"]').type('teste@exemplo.com')
    cy.get('input[type="tel"]').type('1199999999')
    cy.get('.adicionar').click()
    cy.contains('Novo Contato Teste').should('exist')
})

it('Deve alterar um contato existente', () => {
    cy.get('.edit').first().click()
    cy.get('input[type="text"]').clear().type('Contato Alterado')
    cy.get('.alterar').click()
    cy.contains('Contato Alterado').should('exist')
})

it('Deve remover um contato da lista', () => {
    cy.get('.sc-beqWaB').then((contatosAntes) => {
    const quantidadeInicial = contatosAntes.length
    cy.get('.delete').last().click()
    cy.get('.sc-beqWaB').should('have.length', quantidadeInicial - 1)
    })
})
})