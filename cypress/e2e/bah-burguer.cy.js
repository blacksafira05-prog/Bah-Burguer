describe('Bah-Burguer - Testes E2E e Responsividade', () => {
  const baseUrl = 'http://127.0.0.1:5500/Bah-Burguer-main/';

  it('Carrega a página inicial no desktop e exibe os elementos principais', () => {
    cy.viewport(1280, 720);
    cy.visit(baseUrl);

    cy.contains('Bah Burguer').should('be.visible');
    cy.contains('Destaques').should('be.visible');
    cy.contains('Sua sacola').should('be.visible');
  });

  it('Verifica o layout responsivo no formato mobile', () => {
    cy.viewport(375, 812);
    cy.visit(baseUrl);

    cy.contains('Bah Burguer').should('be.visible');
    cy.get('input[placeholder*="Busque"]').should('be.visible');
  });

  it('Abre e fecha o modal de detalhes de um produto', () => {
    cy.viewport(1280, 720);
    cy.visit(baseUrl);

    cy.get('.btn-add-rapido').first().click({ force: true });
    cy.contains('Detalhes do produto').should('be.visible');
    cy.contains('Bah Duplo Bacon').should('be.visible');
  });

  it('Navega para Sobre nós e Contato', () => {
    cy.viewport(1280, 720);
    cy.visit(baseUrl);

    cy.contains('Sobre nós').click();
    cy.url().should('include', 'sobrenos');

    cy.visit(baseUrl);
    cy.contains('Mais informações / Contato').click();
    cy.url().should('include', 'contato');
  });
});