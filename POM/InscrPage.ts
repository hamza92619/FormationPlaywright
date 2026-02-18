import { Locator, Page, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

export class ContactPage {
  readonly ctaContact: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly subjectSelect: Locator;
  readonly messageTextarea: Locator;
  readonly termsCheckbox: Locator;
  readonly submitButton: Locator;
  readonly notification: Locator;

  constructor(private page: Page) {
    this.ctaContact = page.getByTestId('cta-contact');
    this.nameInput = page.getByTestId('name-input');
    this.emailInput = page.getByTestId('email-input');
    this.phoneInput = page.getByTestId('phone-input');
    this.subjectSelect = page.getByTestId('subject-select');
    this.messageTextarea = page.getByTestId('message-textarea');
    this.termsCheckbox = page.getByTestId('terms-checkbox');
    this.submitButton = page.getByTestId('contact-submit-button');
    this.notification = page.getByTestId('contact-notification');
  }

  async goto() {
    await this.page.goto(process.env.URL!);
  }


  async RemplirFormulaire() {
    await this.ctaContact.click();
    //await this.nameInput.fill(process.env.firstName!);
    await this.nameInput.fill(faker.person.firstName());
    await this.emailInput.fill(faker.internet.email());
    await this.phoneInput.fill(faker.string.numeric(10));
    await this.subjectSelect.selectOption('support');
    await this.messageTextarea.fill('Bonjour');

    await expect(this.termsCheckbox).not.toBeChecked();
    await this.termsCheckbox.check();

    await this.submitButton.click();
  }

  async verifierSucces() {
    await expect(this.notification).toContainText('Message sent successfully');
  }
}