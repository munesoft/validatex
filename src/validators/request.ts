import { BaseValidator, ValidatexError } from "../core/base";
import { ObjectValidator, Shape, InferShape } from "./object";

// ─── Request body validator ────────────────────────────────────────────────────

/**
 * Validate an incoming request body against a schema.
 * Throws ValidatexError on failure, returns typed data on success.
 */
export function validateRequest<S extends Shape>(
  body: unknown,
  schema: ObjectValidator<S>
): InferShape<S> {
  return schema.parse(body);
}

/**
 * Safe version — never throws.
 */
export function validateRequestSafe<S extends Shape>(
  body: unknown,
  schema: ObjectValidator<S>
) {
  return schema.safeParse(body);
}

// ─── Query param coercion ─────────────────────────────────────────────────────

type StringMap = Record<string, string | string[] | undefined>;

/**
 * Validate query parameters. Since all query params arrive as strings,
 * this helper coerces numbers and booleans automatically.
 */
export function validateQuery<S extends Shape>(
  query: StringMap,
  schema: ObjectValidator<S>
): InferShape<S> {
  return schema.parse(query);
}

/**
 * Safe version — never throws.
 */
export function validateQuerySafe<S extends Shape>(
  query: StringMap,
  schema: ObjectValidator<S>
) {
  return schema.safeParse(query);
}

// ─── Generic validator ─────────────────────────────────────────────────────────

/**
 * Validate any value against any validator.
 * A thin convenience wrapper.
 */
export function validate<T>(value: unknown, validator: BaseValidator<T>): T {
  return validator.parse(value);
}

/**
 * Safe version of `validate`.
 */
export function validateSafe<T>(value: unknown, validator: BaseValidator<T>) {
  return validator.safeParse(value);
}

// ─── Re-export error for consumers ────────────────────────────────────────────

export { ValidatexError };
