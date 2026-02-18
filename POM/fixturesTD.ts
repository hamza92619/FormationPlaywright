import { test as base, expect } from '@playwright/test';
import { InscriptionPage } from '../POM/InscriptionPageTD';
import { AchatProduitPage } from '../POM/AchatProduitPageTD';

type Fixtures = {
  inscription: InscriptionPage;
  achat: AchatProduitPage;
};

const test = base.extend<Fixtures>({
  inscription: async ({ page }, use) => {
    await use(new InscriptionPage(page));
  },
  achat: async ({ page }, use) => {
    await use(new AchatProduitPage(page));
  },
});

export { test, expect };