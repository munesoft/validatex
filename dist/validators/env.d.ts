import { BaseValidator, ValidationError } from "../core/base";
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
export declare function validateEnv<S extends EnvShape>(shape: S, source?: Record<string, string | undefined>): {
    [K in keyof S]: S[K] extends BaseValidator<infer U> ? Exclude<U, undefined> : never;
};
//# sourceMappingURL=env.d.ts.map