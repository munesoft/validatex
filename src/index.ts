/**
 * @munesoft/validatex
 * The simplest and most powerful schema validation library for JavaScript & TypeScript.
 *
 * @example
 * ```ts
 * import { v } from "@munesoft/validatex";
 *
 * const schema = v.object({
 *   name: v.string().min(2),
 *   age: v.number().min(18),
 *   email: v.email(),
 * });
 *
 * schema.parse(data);
 * ```
 */

// ─── Core ─────────────────────────────────────────────────────────────────────

export { BaseValidator, ValidatexError } from "./core/base";
export type { ValidationError, ParseResult, ValidationContext, Infer } from "./core/base";

// ─── Validators ───────────────────────────────────────────────────────────────

export { StringValidator, EmailValidator, UrlValidator, UuidValidator, DateStringValidator, JsonStringValidator } from "./validators/string";
export { NumberValidator } from "./validators/number";
export { BooleanValidator } from "./validators/boolean";
export { ArrayValidator } from "./validators/array";
export { ObjectValidator } from "./validators/object";
export type { Shape, InferShape } from "./validators/object";
export { UnionValidator, LiteralValidator, EnumValidator, AnyValidator, UnknownValidator, NullValidator, NullableValidator } from "./validators/union";

// ─── Utilities ────────────────────────────────────────────────────────────────

export { validateEnv } from "./validators/env";
export { validateRequest, validateRequestSafe, validateQuery, validateQuerySafe, validate, validateSafe } from "./validators/request";

// ─── Imports for builder ──────────────────────────────────────────────────────

import { StringValidator, EmailValidator, UrlValidator, UuidValidator, DateStringValidator, JsonStringValidator } from "./validators/string";
import { NumberValidator } from "./validators/number";
import { BooleanValidator } from "./validators/boolean";
import { ArrayValidator } from "./validators/array";
import { ObjectValidator } from "./validators/object";
import type { Shape } from "./validators/object";
import { BaseValidator } from "./core/base";
import { UnionValidator, LiteralValidator, EnumValidator, AnyValidator, UnknownValidator, NullValidator, NullableValidator } from "./validators/union";

// ─── Builder object ───────────────────────────────────────────────────────────

/**
 * The main entry point. Use `v.xxx()` to create validators.
 *
 * @example
 * ```ts
 * const schema = v.object({ name: v.string().min(2) });
 * schema.parse({ name: "Alice" }); // ✅
 * ```
 */
export const v = {
  // ── Primitives ──────────────────────────────────────────────────────────────

  /** Validate a string value */
  string: () => new StringValidator(),

  /** Validate a number value */
  number: () => new NumberValidator(),

  /** Validate a boolean value */
  boolean: () => new BooleanValidator(),

  // ── Semantic strings ────────────────────────────────────────────────────────

  /** Validate an email address */
  email: () => new EmailValidator(),

  /** Validate a URL */
  url: () => new UrlValidator(),

  /** Validate a UUID (v1–v5) */
  uuid: () => new UuidValidator(),

  /** Validate a date string (any format parseable by Date.parse) */
  date: () => new DateStringValidator(),

  /** Validate a valid JSON string */
  json: () => new JsonStringValidator(),

  // ── Complex types ────────────────────────────────────────────────────────────

  /** Validate an object with the given shape */
  object: <S extends Shape>(shape: S) => new ObjectValidator(shape),

  /** Validate an array of items matching the given validator */
  array: <T>(itemValidator: BaseValidator<T>) => new ArrayValidator<T>(itemValidator),

  // ── Unions & literals ────────────────────────────────────────────────────────

  /** Value must match one of the provided validators */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  union: <T = any>(options: Array<BaseValidator<any>>) => new UnionValidator<T>(options as Array<BaseValidator<T>>),

  /** Value must equal the exact literal provided */
  literal: <T extends string | number | boolean>(value: T) => new LiteralValidator<T>(value),

  /** Value must be one of the provided string values (TypeScript enum equivalent) */
  enum: <T extends string>(values: readonly T[]) => new EnumValidator<T>(values),

  // ── Special types ─────────────────────────────────────────────────────────────

  /** Accept any value (no validation) */
  any: () => new AnyValidator(),

  /** Accept any value but typed as unknown */
  unknown: () => new UnknownValidator(),

  /** Accept only null */
  null: () => new NullValidator(),

  /** Wrap a validator to also accept null */
  nullable: <T>(inner: BaseValidator<T>) => new NullableValidator<T>(inner),
} as const;
