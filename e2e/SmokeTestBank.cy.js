describe("Test suite-conjunto de pruebas", () =>{ 
    beforeEach(() => {
    // runs before each test in the block
    //con esto básicamente hago acciones repetitivas en una sola línea de código (por ej: entrar a la url)
    cy.visit("http://zero.webappsecurity.com/index.html")
  })

    it("Validar página de inicio",() =>{
        
        cy.get('.active > img').should("be.visible")
        cy.get("#online_banking_features > :nth-child(1) > h4").contains("Online Banking")
    })
    
    it("Prueba E2E Transfer Funds",() =>{
        
        cy.get("#signin_button").click()
        cy.get('[name="user_login"]').type("username")
        cy.get('[name="user_password"]').type("password")
        cy.get('[name="submit"]').click()
        cy.get('#transfer_funds_tab > a').click()
        cy.get('[name="fromAccountId"]').select("1")
        cy.get('[name="toAccountId"]').select("5")
        cy.get('[name="amount"]').type("300")
        cy.get('[name="description"]').type("Test Transfer")
        cy.get('#btn_submit').click()
        cy.get('#btn_submit').click()
        cy.get('.alert').contains("You successfully submitted your transaction.")
        
    })

    it("Prueba de validación de actualización del gráfico",() =>{
        
        cy.get("#signin_button").click()
        cy.get('[name="user_login"]').type("username")
        cy.get('[name="user_password"]').type("password")
        cy.get('[name="submit"]').click()
        cy.get('#money_map_tab > a').click()
        cy.get("#ext-sprite-1259").should("be.visible")
        cy.get("#ext-sprite-1167 > tspan").click()
        cy.get("#ext-sprite-1259").should("not.be.visible")


        
    })


} )