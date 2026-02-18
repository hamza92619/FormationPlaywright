import { Page, Locator, expect } from '@playwright/test';

export class AchatProduitPage {
  readonly btnViewAll: Locator;
  readonly titreOurProducts: Locator;

  readonly categoryFilter: Locator;
  readonly sortSelect: Locator;
  readonly addToCartBtn: Locator;

  readonly btnPanier: Locator;
  readonly btnCheckout: Locator;

  readonly shipFirstName: Locator;
  readonly shipLastName: Locator;
  readonly shipEmail: Locator;
  readonly shipPhone: Locator;
  readonly shipAddress: Locator;
  readonly shipCity: Locator;
  readonly shipPostalCode: Locator;

  readonly btnContinue: Locator;

  readonly paymentCard: Locator;
  readonly cardHolderName: Locator;
  readonly cardNumber: Locator;
  readonly cardExpiry: Locator;
  readonly cardCvv: Locator;

  readonly btnPlaceOrder: Locator;
  readonly orderSuccessTitle: Locator;
  readonly btnContinueShopping: Locator;

  constructor(private page: Page) {
    this.btnViewAll = page.getByTestId('featured-products-view-all-btn');
    this.titreOurProducts = page.getByRole('heading', { name: 'Our Products' });

    this.categoryFilter = page.locator('#products-category-filter');
    this.sortSelect = page.locator('#products-sort-select');
    this.addToCartBtn = page.getByTestId('add-to-cart-btn');

    this.btnPanier = page.getByRole('button', { name: '1' });
    this.btnCheckout = page.getByTestId('cart-checkout-btn');

    this.shipFirstName = page.getByTestId('shipping-first-name');
    this.shipLastName = page.getByTestId('shipping-last-name');
    this.shipEmail = page.getByTestId('shipping-email');
    this.shipPhone = page.getByTestId('shipping-phone');
    this.shipAddress = page.getByTestId('shipping-address');
    this.shipCity = page.getByTestId('shipping-city');
    this.shipPostalCode = page.getByTestId('shipping-postal-code');

    this.btnContinue = page.getByTestId('continue-btn');

    this.paymentCard = page.getByTestId('payment-method-card');
    this.cardHolderName = page.getByTestId('card-holder-name');
    this.cardNumber = page.getByTestId('card-number');
    this.cardExpiry = page.getByTestId('card-expiry');
    this.cardCvv = page.getByTestId('card-cvv');

    this.btnPlaceOrder = page.getByTestId('place-order-btn');
    this.orderSuccessTitle = page.getByTestId('order-success-title');
    this.btnContinueShopping = page.getByTestId('continue-shopping-btn');
  }

  async ouvrirProduits() {
    await this.btnViewAll.click();
    await expect(this.titreOurProducts).toBeVisible();
  }

  async filtrerEtTrier() {
    await this.categoryFilter.selectOption('laptops');
    await this.sortSelect.selectOption('price-low');
  }

  async ajouterAuPanier(index = 3) {
    await this.addToCartBtn.nth(index).click();
  }

  async allerAuPanierEtCheckout() {
    await this.btnPanier.click();
    await this.btnCheckout.click();
  }

  async remplirLivraison() {
    await this.shipFirstName.fill('hamza');
    await this.shipLastName.fill('bekkali');
    await this.shipEmail.fill('lavie@paris.com');
    await this.shipPhone.fill('+334566789');
    await this.shipAddress.fill('1 rue ghty');
    await this.shipCity.fill('paris');
    await this.shipPostalCode.fill('75000');
  }

  async choisirLivraisonEtContinuer() {
    await this.btnContinue.click();
    await this.page.getByText(/Livraison Standard/i).click();
    await this.btnContinue.click();
  }

  async payerParCarte() {
    await this.paymentCard.click();
    await this.cardHolderName.fill('gtfrhyy');
    await this.cardNumber.fill('123456765489');
    await this.cardExpiry.fill('12/01');
    await this.cardCvv.fill('123');
  }

  async validerCommande() {
    await this.btnPlaceOrder.click();
    await expect(this.orderSuccessTitle).toBeVisible();
  }

  async retourShopping() {
    await this.btnContinueShopping.click();
    await expect(this.titreOurProducts).toBeVisible();
  }
}