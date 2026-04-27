import { BaseValidator, ValidatexError, ValidationError } from "../core/base";
import { NumberValidator } from "./number";
import { BooleanValidator } from "./boolean";

export type EnvShape = Record<string, BaseValidator<unknown>>;

export interface EnvResult<T> {
  data: T;
  errors: ValidationError[];
}

/**
 * Validate and coerce environment variables from process.env (or any string map).
 *
 * Strings are automatically coerced to numbers / booleans when using
 * NumberValidator / BooleanValidator.
 *
 * @throws ValidatexError if any required env var fails validation.
 */
export function validateEnv<S extends EnvShape>(
  shape: S,
  source: Record<string, string | undefined> = typeof process !== "undefined" ? process.env : {}
): { [K in keyof S]: S[K] extends BaseValidator<infer U> ? Exclude<U, undefined> : never } {
  const errors: ValidationError[] = [];
  const result: Record<string, unknown> = {};

  for (const key of Object.keys(shape)) {
    const rawValue = source[key];
    const validator = shape[key];

    // Coerce: env vars are always strings; auto-coerce for number/boolean
    let coerced: unknown = rawValue;
    if (rawValue !== undefined) {
      if (validator instanceof NumberValidator) {
        coerced = Number(rawValue);
      } else if (validator instanceof BooleanValidator) {
        if (rawValue === "true" || rawValue === "1") coerced = true;
        else if (rawValue === "false" || rawValue === "0") coerced = false;
        else coerced = rawValue; // will fail validation with clear error
      }
    }

    const ctx = { path: key, errors };
    const validated = validator._run(coerced, ctx);
    if (validated !== undefined) {
      result[key] = validated;
    }
  }

  if (errors.length > 0) {
    const err = new ValidatexError(errors);
    throw err;
  }

  return result as { [K in keyof S]: S[K] extends BaseValidator<infer U> ? Exclude<U, undefined> : never };
}
