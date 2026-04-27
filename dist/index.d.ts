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
export { BaseValidator, ValidatexError } from "./core/base";
export type { ValidationError, ParseResult, ValidationContext, Infer } from "./core/base";
export { StringValidator, EmailValidator, UrlValidator, UuidValidator, DateStringValidator, JsonStringValidator } from "./validators/string";
export { NumberValidator } from "./validators/number";
export { BooleanValidator } from "./validators/boolean";
export { ArrayValidator } from "./validators/array";
export { ObjectValidator } from "./validators/object";
export type { Shape, InferShape } from "./validators/object";
export { UnionValidator, LiteralValidator, EnumValidator, AnyValidator, UnknownValidator, NullValidator, NullableValidator } from "./validators/union";
export { validateEnv } from "./validators/env";
export { validateRequest, validateRequestSafe, validateQuery, validateQuerySafe, validate, validateSafe } from "./validators/request";
import { StringValidator, EmailValidator, UrlValidator, UuidValidator, DateStringValidator, JsonStringValidator } from "./validators/string";
import { NumberValidator } from "./validators/number";
import { BooleanValidator } from "./validators/boolean";
import { ArrayValidator } from "./validators/array";
import { ObjectValidator } from "./validators/object";
import type { Shape } from "./validators/object";
import { BaseValidator } from "./core/base";
import { UnionValidator, LiteralValidator, EnumValidator, AnyValidator, UnknownValidator, NullValidator, NullableValidator } from "./validators/union";
/**
 * The main entry point. Use `v.xxx()` to create validators.
 *
 * @example
 * ```ts
 * const schema = v.object({ name: v.string().min(2) });
 * schema.parse({ name: "Alice" }); // ✅
 * ```
 */
export declare const v: {
    /** Validate a string value */
    readonly string: () => StringValidator;
    /** Validate a number value */
    readonly number: () => NumberValidator;
    /** Validate a boolean value */
    readonly boolean: () => BooleanValidator;
    /** Validate an email address */
    readonly email: () => EmailValidator;
    /** Validate a URL */
    readonly url: () => UrlValidator;
    /** Validate a UUID (v1–v5) */
    readonly uuid: () => UuidValidator;
    /** Validate a date string (any format parseable by Date.parse) */
    readonly date: () => DateStringValidator;
    /** Validate a valid JSON string */
    readonly json: () => JsonStringValidator;
    /** Validate an object with the given shape */
    readonly object: <S extends Shape>(shape: S) => ObjectValidator<S>;
    /** Validate an array of items matching the given validator */
    readonly array: <T>(itemValidator: BaseValidator<T>) => ArrayValidator<T>;
    /** Value must match one of the provided validators */
    readonly union: <T = any>(options: Array<BaseValidator<any>>) => UnionValidator<T>;
    /** Value must equal the exact literal provided */
    readonly literal: <T extends string | number | boolean>(value: T) => LiteralValidator<T>;
    /** Value must be one of the provided string values (TypeScript enum equivalent) */
    readonly enum: <T extends string>(values: readonly T[]) => EnumValidator<T>;
    /** Accept any value (no validation) */
    readonly any: () => AnyValidator;
    /** Accept any value but typed as unknown */
    readonly unknown: () => UnknownValidator;
    /** Accept only null */
    readonly null: () => NullValidator;
    /** Wrap a validator to also accept null */
    readonly nullable: <T>(inner: BaseValidator<T>) => NullableValidator<T>;
};
//# sourceMappingURL=index.d.ts.map