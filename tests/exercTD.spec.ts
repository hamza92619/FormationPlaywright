import { test, expect } from '@playwright/test';

test.beforeEach(async({page}) => {
    await page.goto('https://stirring-wisp-e293f2.netlify.app/')
})

test('Inscription', async ({ page }) => {
  await page.getByRole('button', { name: 'Connexion' }).click();
  await page.getByRole('button', { name: 'Inscription' }).click();
  await page.getByRole('textbox', { name: 'Jean' }).click();
  await page.getByRole('textbox', { name: 'Jean' }).fill('ldovicc');
  await page.getByRole('textbox', { name: 'Dupont' }).click();
  await page.getByRole('textbox', { name: 'Dupont' }).fill('ludoviccc');
  await page.getByRole('textbox', { name: 'votre@email.com' }).click();
  await page.getByRole('textbox', { name: 'votre@email.com' }).fill('ladoviccc@gmail.com');
  await page.getByRole('textbox', { name: 'Au moins 6 caractères' }).click();
  await page.getByRole('textbox', { name: 'Au moins 6 caractères' }).fill('ludovicx');
  await page.getByRole('textbox', { name: 'Confirmer votre mot de passe' }).click();
  await page.getByRole('textbox', { name: 'Confirmer votre mot de passe' }).fill('ludovicx');
  await page.getByRole('checkbox', { name: 'J\'accepte les conditions d\'' }).check();
  await page.getByRole('checkbox', { name: 'Je souhaite recevoir les' }).check();
  await page.getByTestId('register-submit-btn').click();
  await expect(page.getByText('Compte créé avec succès !')).toBeVisible();
  await page.waitForTimeout(2000);
  await expect(page.locator('#hero-title')).toBeVisible();

 
});

test('Achatproduit', async ({ page }) => {
  await page.getByTestId('featured-products-view-all-btn').click();
  await expect(page.getByRole('heading', { name: 'Our Products' })).toBeVisible();
  await page.locator('#products-category-filter').selectOption('laptops');
  await page.locator('#products-sort-select').selectOption('price-low');
  await page.getByTestId('add-to-cart-btn').nth(3).click();
  await page.getByRole('button', { name: '1' }).click();
  await expect(page.getByRole('heading', { name: 'Panier (1)' })).toBeVisible();
  await page.getByTestId('cart-checkout-btn').click();
  await page.getByTestId('shipping-first-name').click();
  await page.getByTestId('shipping-first-name').fill('hamza');
  await page.getByTestId('shipping-last-name').click();
  await page.getByTestId('shipping-last-name').fill('bekkali');
  await page.getByTestId('shipping-email').click();
  await page.getByTestId('shipping-email').fill('lavie@paris.com');
  await page.getByTestId('shipping-phone').click();
  await page.getByTestId('shipping-phone').fill('+334566789');
  await page.getByTestId('shipping-address').click();
  await page.getByTestId('shipping-address').fill('1 rue ghty');
  await page.getByTestId('shipping-city').click();
  await page.getByTestId('shipping-city').fill('paris');
  await page.getByTestId('shipping-postal-code').click();
  await page.getByTestId('shipping-postal-code').fill('7500');
  await page.getByTestId('continue-btn').click();
  await page.getByText('Livraison StandardLivraison gratuite5-7 joursGratuit').click();
  await page.getByTestId('continue-btn').click();
  await page.getByTestId('payment-method-card').click();
  await page.getByTestId('card-holder-name').click();
  await page.getByTestId('card-holder-name').fill('gtfrhy');
  await page.getByTestId('card-number').click();
  await page.getByTestId('card-number').fill('123456765489');
  await page.getByTestId('card-expiry').click();
  await page.getByTestId('card-expiry').fill('12/01');
  await page.getByTestId('card-cvv').click();
  await page.getByTestId('card-cvv').fill('123');
  await page.getByTestId('place-order-btn').click();
  await expect(page.getByTestId('order-success-title')).toBeVisible();
  await page.getByTestId('continue-shopping-btn').click();
  await expect(page.getByRole('heading', { name: 'Our Products' })).toBeVisible();
});