describe('Create an account on Trymima app', () => {
  it('can create a new account on the app', () => {
    cy.visit('https://staging.trymima.com/signup')
    cy.get('#fullname').type('john dew')
    cy.get('#businessname').type('training')
    cy.get('#businessemail').type('dewj@yopmail.com')
    cy.get('#businessphonenumber').type('09099876655')
    cy.get('#businessRegNum').type('89876005')
    cy.get('.sc-imWYAI.fDRXF').then(($btn) => {
    expect($btn).to.be.visible
    })
    cy.get('.sc-imWYAI.fDRXF').click()
     cy.get('#website').type('dewj.ng.com')
  cy.get('#instagramHandle').type('notexist')
  cy.get('#twitterHandle').type('nohandle')
 cy.get('.sc-cPiKLX.iafYdr').click()
  cy.get('.sc-jEACwC.biUzeP').click().then(($items)=>{
   expect($items).to.contain('Instagram')
  })
  
 // cy.get('.sc-cPiKLX.iafYdr').type('online')
  cy.get('#password').type('Passworded@2')
  cy.get('.sc-imWYAI.fDRXF').click()
  cy.get('h2').click().then(($message)=>{
   expect($message).to.contain('Thank you for Signing up with Mima.')
 
  })
  })
})



