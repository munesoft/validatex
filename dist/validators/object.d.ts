import { BaseValidator, ValidationContext, ParseResult } from "../core/base";
export type Shape = Record<string, BaseValidator<unknown>>;
export type InferShape<S extends Shape> = {
    [K in keyof S as S[K] extends BaseValidator<infer U> ? U extends undefined ? never : K : K]: S[K] extends BaseValidator<infer U> ? Exclude<U, undefined> : never;
} & {
    [K in keyof S as S[K] extends BaseValidator<infer U> ? U extends undefined ? K : never : never]?: S[K] extends BaseValidator<infer U> ? Exclude<U, undefined> : never;
};
export declare class ObjectValidator<S extends Shape> extends BaseValidator<InferShape<S>> {
    protected readonly _shape: S;
    private _strict;
    private _refinements;
    constructor(_shape: S);
    _validate(value: unknown, ctx: ValidationContext): InferShape<S> | undefined;
    /** Disallow unknown keys */
    strict(): this;
    /** Add a cross-field refinement validator */
    refine(fn: (data: InferShape<S>) => boolean | string): this;
    /** Make all fields optional */
    partial(): ObjectValidator<{
        [K in keyof S]: ReturnType<S[K]["optional"]>;
    }>;
    /** Pick only the specified keys */
    pick<K extends keyof S>(keys: K[]): ObjectValidator<Pick<S, K>>;
    /** Omit the specified keys */
    omit<K extends keyof S>(keys: K[]): ObjectValidator<Omit<S, K>>;
    /** Extend the schema with additional fields */
    extend<E extends Shape>(extra: E): ObjectValidator<S & E>;
    /** Merge with another object schema */
    merge<E extends Shape>(other: ObjectValidator<E>): ObjectValidator<S & E>;
    /** Safe parse with full type output */
    safeParse(value: unknown): ParseResult<InferShape<S>>;
    /** Parse — throws ValidatexError on failure */
    parse(value: unknown): InferShape<S>;
    protected _clone(): this;
}
//# sourceMappingURL=object.d.ts.map