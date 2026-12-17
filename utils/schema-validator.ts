import z from 'zod';

export class SchemaValidator {
  static validate<T extends z.ZodType>(data: unknown, schema: T): z.ZodSafeParseResult<z.infer<T>> {
    return schema.safeParse(data);
  }
}
