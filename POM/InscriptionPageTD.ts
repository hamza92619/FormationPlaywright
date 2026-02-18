import { Page, Locator, expect } from '@playwright/test';

export class InscriptionPage {
  readonly btnConnexion: Locator;
  readonly btnInscription: Locator;

  readonly inputPrenom: Locator;
  readonly inputNom: Locator;
  readonly inputEmail: Locator;
  readonly inputPassword: Locator;
  readonly inputConfirmPassword: Locator;

  readonly checkboxCgu: Locator;
  readonly checkboxNewsletter: Locator;

  readonly btnSubmit: Locator;
  readonly msgSucces: Locator;
  readonly heroTitle: Locator;

  constructor(private page: Page) {
    this.btnConnexion = page.getByRole('button', { name: 'Connexion' });
    this.btnInscription = page.getByRole('button', { name: 'Inscription' });

    this.inputPrenom = page.getByRole('textbox', { name: 'Jean' });
    this.inputNom = page.getByRole('textbox', { name: 'Dupont' });
    this.inputEmail = page.getByRole('textbox', { name: 'votre@email.com' });
    this.inputPassword = page.getByRole('textbox', { name: 'Au moins 6 caractères' });
    this.inputConfirmPassword = page.getByRole('textbox', { name: 'Confirmer votre mot de passe' });

    this.checkboxCgu = page.getByRole('checkbox', { name: /j'accepte/i });
    this.checkboxNewsletter = page.getByRole('checkbox', { name: /je souhaite recevoir/i });

    this.btnSubmit = page.getByTestId('register-submit-btn');

    this.msgSucces = page.getByText('Compte créé avec succès !');
    this.heroTitle = page.locator('#hero-title');
  }

  async goto() {
    await this.page.goto('https://stirring-wisp-e293f2.netlify.app/');
  }

  async ouvrirInscription() {
    await this.btnConnexion.click();
    await this.btnInscription.click();
  }

  async remplirFormulaire() {
    await this.inputPrenom.fill('ladoovicc');
    await this.inputNom.fill('ludovicc');
    await this.inputEmail.fill('lidoviacc@gmail.com');
    await this.inputPassword.fill('ludovicx');
    await this.inputConfirmPassword.fill('ludovicx');
  }

  async cocherCheckbox() {
    await this.checkboxCgu.check();
    await this.checkboxNewsletter.check();
  }

  async soumettre() {
    await this.btnSubmit.click();
  }

  async verifierSucces() {
    await expect(this.msgSucces).toBeVisible();
    await expect(this.heroTitle).toBeVisible();
  }
}