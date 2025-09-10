describe('Pruebas de localizadores', () => {
  
  it('Localizador por etiqueta', () => {
    cy.visit('http://localhost:8000/users')
    cy.get('h1').should('contain', 'Bienvenido')
  })

  it('Localizador por id', () => {
    cy.visit('http://localhost:8000/users')
    cy.get('#nombre').type('Anthony')
  })

  it('Localizador por clase', () => {
    cy.visit('http://localhost:8000/users')
    cy.get('.btn-guardar').click()
  })

  it('Localizador por atributo', () => {
    cy.visit('http://localhost:8000/users')
    cy.get('input[placeholder="Last Name"]').type('Oyola')
  })

  it('Localizador por texto', () => {
    cy.visit('http://localhost:8000/users')
    cy.contains('Guardar').click()
  })

  it('Localizadores relacionales', () => {
    cy.visit('http://localhost:8000/users')
    cy.get('form').children('input').first().type('Anthony')
    cy.get('form').parent().should('exist')
  })

})