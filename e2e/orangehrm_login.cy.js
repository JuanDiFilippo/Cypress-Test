describe('OrangeHRM - Validaciones básicas de Login', () => {

  const baseUrl = 'https://opensource-demo.orangehrmlive.com/';

  beforeEach(() => {
    cy.visit(baseUrl);
  });

  it('Debe mostrar el logo OrangeHRM en la parte superior', () => {
    // El logo se renderiza como imagen dentro del login
    cy.get('img[src*="ohrm_logo"]')
      .should('be.visible');
  });

  it('Debe mostrar el campo Username', () => {
    // En la versión actual el input tiene name="username"
    cy.get('input[name="username"]')
      .should('be.visible');
  });

  it('Debe mostrar la versión en el footer', () => {
    cy.contains('OrangeHRM OS')
      .should('be.visible')
      .and('contain.text', 'OrangeHRM');
  });

  it('Debe mostrar el botón Login', () => {
    cy.contains('button', 'Login')
      .should('be.visible');
  });

});