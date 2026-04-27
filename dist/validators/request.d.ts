import { BaseValidator, ValidatexError } from "../core/base";
import { ObjectValidator, Shape, InferShape } from "./object";
/**
 * Validate an incoming request body against a schema.
 * Throws ValidatexError on failure, returns typed data on success.
 */
export declare function validateRequest<S extends Shape>(body: unknown, schema: ObjectValidator<S>): InferShape<S>;
/**
 * Safe version — never throws.
 */
export declare function validateRequestSafe<S extends Shape>(body: unknown, schema: ObjectValidator<S>): import("../core/base").ParseResult<InferShape<S>>;
type StringMap = Record<string, string | string[] | undefined>;
/**
 * Validate query parameters. Since all query params arrive as strings,
 * this helper coerces numbers and booleans automatically.
 */
export declare function validateQuery<S extends Shape>(query: StringMap, schema: ObjectValidator<S>): InferShape<S>;
/**
 * Safe version — never throws.
 */
export declare function validateQuerySafe<S extends Shape>(query: StringMap, schema: ObjectValidator<S>): import("../core/base").ParseResult<InferShape<S>>;
/**
 * Validate any value against any validator.
 * A thin convenience wrapper.
 */
export declare function validate<T>(value: unknown, validator: BaseValidator<T>): T;
/**
 * Safe version of `validate`.
 */
export declare function validateSafe<T>(value: unknown, validator: BaseValidator<T>): import("../core/base").ParseResult<T>;
export { ValidatexError };
//# sourceMappingURL=request.d.ts.map