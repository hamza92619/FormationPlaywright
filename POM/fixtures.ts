import { test as base, expect } from '@playwright/test';
import { ContactPage } from '../POM/InscrPage';

type Fixtures = {
  form: ContactPage;
};

const test = base.extend<Fixtures>({
  form: async ({ page }, use) => {
    await use(new ContactPage(page));
  },
});

export { test, expect };