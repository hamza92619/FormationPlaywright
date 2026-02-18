import { test } from '../POM/fixtures';

test.only('remplir formulaire', async ({ form }) => {
  await form.goto();
  await form.RemplirFormulaire();
  await form.verifierSucces();
});