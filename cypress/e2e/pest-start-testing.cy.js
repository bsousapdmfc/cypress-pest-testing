const baseUrl = Cypress.config('baseUrl');

describe('PestPHP website screenshots', () => {
  it('homepage screenshot', () => {
    cy.visit('/');
    cy.scrollTo('bottom', { duration: 5000 });
    cy.wait(1000);
    cy.screenshot('pestphp-homepage', { capture: 'fullPage' });
  });

  it('installation page screenshot', () => {
    cy.visit('/docs/installation');
    cy.scrollTo('bottom', { duration: 5000 });
    cy.wait(1000);
    cy.screenshot('pestphp-installation', { capture: 'fullPage' });
  });

  it('why pest page screenshot', () => {
    cy.visit('/docs/why-pest');
    cy.scrollTo('bottom', { duration: 5000 });
    cy.wait(1000);
    cy.screenshot('pestphp-why-pest', { capture: 'fullPage' });
  });
});

describe('PestPHP Start Testing Button', () => {
  it('redirects to the Pest v4 docs on clicking Start Testing', () => {
    cy.visit('/');

    cy.contains('a', 'Start Testing').click();

    cy.url().should('eq', `${baseUrl}/docs/pest-v4-is-here-now-with-browser-testing`);
  });
});

describe('PestPHP Docs Search', () => {
  it('searches for Getting Started and finds plugin installation command', () => {
    cy.visit('/docs/why-pest');

    cy.get('button.DocSearch.DocSearch-Button').click();

    cy.get('#docsearch-input')
      .click()
      .clear()
      .type('Getting Started{enter}', {delay: 100});

    cy.contains('composer require pestphp/pest-plugin-browser --dev').should('exist');
  });
});