import { test, expect } from '@playwright/test';


test.beforeEach(async({page}) => {
    await page.goto('https://test-automation-demo-reva.bolt.host/')
})

test.only('remplir formulaire', async ({page}) => {
  await page.getByTestId('cta-contact').click();
  await page.getByTestId('name-input').fill('hamzabekkali');
  await page.getByTestId('email-input').fill('hamza.bekk@gmail.com');
  await page.getByTestId('phone-input').fill('0989876789');
  await page.getByTestId('subject-select').selectOption('support');
  await page.getByTestId('message-textarea').fill('Bonjour');
  await expect(page.getByTestId('terms-checkbox')).not.toBeChecked;
  await page.getByTestId('terms-checkbox').check();
  await page.getByTestId('contact-submit-button').click();
  await expect(page.getByTestId('contact-notification')).toContainText('Message sent successfully! We will get back to you soon.');
});





