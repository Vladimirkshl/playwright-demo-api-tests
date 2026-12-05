import { expect } from '@playwright/test';
import { Report } from '@utils/report';

export class ServicBase {  
  async expectToEqual<T extends number | boolean | string | string[]>(actual: T, expected: T) {
    await Report.subStep(`Expect [${actual}] toEqual [${expected}]`, async () => {
      Report.logStep(`Actual: [${actual}]`);
      Report.logStep(`Expected: [${expected}]`);
      expect.soft(actual).toEqual(expected);
    });
  }

}
