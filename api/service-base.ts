import { expect } from '@playwright/test';
import { Report } from '@utils/report';
import z from 'zod';

export class ServicBase {  
  protected async expectToEqual<T extends number | boolean | string | string[]>(actual: T, expected: T) {
    await Report.subStep(`Expect [${actual}] toEqual [${expected}]`, async () => {
      Report.logStep(`Actual: [${actual}]`);
      Report.logStep(`Expected: [${expected}]`);
      expect.soft(actual).toEqual(expected);
    });
  }

  protected async assertIsSchemaMatched<T extends z.ZodType>(result: z.ZodSafeParseResult<z.infer<T>>) {
    await Report.subStep('Assert [schema] is matched', async () => {
      Report.logStep(`Result: [${result}]`);
      expect.soft(result.success).toBeTruthy();
    });
  }
}
