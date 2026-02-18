import { test } from '../POM/fixturesTD';

test.beforeEach(async ({ inscription }) => {
  await inscription.goto();
});

test('Inscription', async ({ inscription }) => {
  await inscription.ouvrirInscription();
  await inscription.remplirFormulaire();
  await inscription.cocherCheckbox();
  await inscription.soumettre();
  await inscription.verifierSucces();
});

test('Achatproduit', async ({ achat }) => {
  await achat.ouvrirProduits();
  await achat.filtrerEtTrier();
  await achat.ajouterAuPanier(3);

  await achat.allerAuPanierEtCheckout();
  await achat.remplirLivraison();
  await achat.choisirLivraisonEtContinuer();

  await achat.payerParCarte();
  await achat.validerCommande();
  await achat.retourShopping();
});