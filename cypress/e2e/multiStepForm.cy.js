describe('MultiStepForm', () => {
  it('should be able to see a summary', () => {
    asAUser();
    iWantToSeeASummaryOfTheSelectionIHaveMade();
    soThatICanBeSureThatMyOrderIsCorrect();
  });

  it('should be able to validates each step before allowing progress', () => {
    asAUser();
    iWantTheFormToPreventInvalidProgress();
    soThatICanFixMyMistakesBeforeContinuing();
  });

  it('should be able to return to previous step', () => {
    asAUser();
    iWantToReturnToAPreviousStep();
    soThatICanChangeMyOrderBeforeSubmitting();
  });
});

async function asAUser() {
  cy.visit('http://localhost:5173/');
  cy.findByText(/personal info/i).should('be.visible');
}

async function iWantToSeeASummaryOfTheSelectionIHaveMade() {
  // fill step 1
  cy.findByLabelText(/name/i).type('user');
  cy.findByLabelText(/email/i).type('user@email.com');
  cy.findByLabelText(/phone/i).type('+123456789');

  cy.findByRole('button', { name: /next step/i }).click();

  // fill step 2
  cy.get('label')
    .contains(/advanced/i)
    .click();
  cy.findByLabelText(/toggle monthly yearly plan/i).click();

  cy.findByRole('button', { name: /next step/i }).click();

  // fill step 3
  cy.findByLabelText(/online service/i).click();
  cy.findByLabelText(/customizable profile/i).click();

  cy.findByRole('button', { name: /next step/i }).click();

  cy.findByText(/finishing up/i).should('be.visible');
}

async function soThatICanBeSureThatMyOrderIsCorrect() {
  cy.findByText(/total/i).should('be.visible');
  cy.findByText('+$160/yr').should('be.visible');
}

async function iWantTheFormToPreventInvalidProgress() {
  // error trigger
  cy.findByRole('button', { name: /next step/i }).click();

  cy.findAllByText(/this field is required/i).should('be.visible');

  // fill step 1
  cy.findByLabelText(/name/i).type('user');

  // invalid email
  cy.findByLabelText(/email/i).type('invalidEmail');
  cy.findByText(/please enter a valid email address/i);

  // invalid phone number
  cy.findByLabelText(/phone/i).type('invalidPhoneNumber');
  cy.findByText(/please enter a valid phone number/i);

  // valid email and phone number
  cy.findByLabelText(/email/i).type('{selectall}{del}user@email.com');
  cy.findByLabelText(/phone/i).type('{selectall}{del}+123456789');

  cy.findByRole('button', { name: /next step/i }).click();

  // step 2 always valid because it has default value
  cy.findByRole('button', { name: /next step/i }).click();

  // unselect step 3 default value
  cy.findByLabelText(/online service/i).click();
  cy.findByLabelText(/larger storage/i).click();

  cy.findByText(/please select at least one option/i).should('be.visible');

  // select one of add ons
  cy.findByLabelText(/customizable profile/i).click();
  cy.findByRole('button', { name: /next step/i }).click();

  cy.findByText(/finishing up/i).should('be.visible');
}

async function soThatICanFixMyMistakesBeforeContinuing() {
  cy.findByRole('button', { name: /confirm/i }).click();

  cy.findByText(/thank you!/i).should('be.visible');
}

async function iWantToReturnToAPreviousStep() {
  // fill step 1
  cy.findByLabelText(/name/i).type('user');
  cy.findByLabelText(/email/i).type('user@email.com');
  cy.findByLabelText(/phone/i).type('+123456789');

  cy.findByRole('button', { name: /next step/i }).click();

  // fill step 2
  cy.get('label')
    .contains(/advanced/i)
    .click();
  cy.findByLabelText(/toggle monthly yearly plan/i).click();

  cy.findByRole('button', { name: /next step/i }).click();

  // fill step 3
  cy.findByLabelText(/online service/i).click();
  cy.findByLabelText(/customizable profile/i).click();

  cy.findByRole('button', { name: /next step/i }).click();

  cy.findByText(/finishing up/i).should('be.visible');

  // go back to step 2 using change button
  cy.findByRole('button', { name: /change/i }).click();

  // go back to step 1 using go back button
  cy.findByRole('button', { name: /go back/i }).click();
}

async function soThatICanChangeMyOrderBeforeSubmitting() {
  // fill step 1
  cy.findByLabelText(/name/i).type('{selectall}{del}changedUser');
  cy.findByLabelText(/email/i).type('{selectall}{del}changedUser@email.com');
  cy.findByLabelText(/phone/i).type('{selectall}{del}+987654321');

  cy.findByRole('button', { name: /next step/i }).click();

  // fill step 2
  cy.get('label').contains(/pro/i).click();
  cy.findByLabelText(/toggle monthly yearly plan/i).click();

  cy.findByRole('button', { name: /next step/i }).click();

  // fill step 3
  cy.findByLabelText(/customizable profile/i).click();
  cy.findByLabelText(/online service/i).click();

  cy.findByRole('button', { name: /next step/i }).click();

  cy.findByRole('button', { name: /confirm/i }).click();

  cy.findByText(/thank you!/i).should('be.visible');
}
