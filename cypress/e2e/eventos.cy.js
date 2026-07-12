describe('Gestión de eventos', () => {
  it('permite buscar un evento publicado', () => {
    cy.visit('/eventos');
    cy.contains('Eventos universitarios');
    cy.get('#search').type('React');
    cy.contains('Taller de desarrollo frontend con React').should('be.visible');
  });

  it('valida el formulario de nuevo evento', () => {
    cy.visit('/eventos/nuevo');
    cy.contains('button', 'Registrar evento').click();
    cy.contains('Ingrese el título del evento.').should('be.visible');
  });
});
