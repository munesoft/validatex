export interface ValidationError {
    path: string;
    message: string;
}
export type ParseResult<T> = {
    success: true;
    data: T;
} | {
    success: false;
    errors: ValidationError[];
};
export interface ValidationContext {
    path: string;
    errors: ValidationError[];
    strict?: boolean;
    debug?: boolean;
}
export type Infer<T extends BaseValidator<any>> = T extends BaseValidator<infer U> ? U : never;
export declare abstract class BaseValidator<T = any> {
    protected _optional: boolean;
    protected _defaultValue: unknown;
    protected _hasDefault: boolean;
    protected _transforms: Array<(val: any) => any>;
    protected _customValidators: Array<(val: any) => boolean | string>;
    protected _asyncValidators: Array<(val: any) => Promise<boolean | string>>;
    protected _label: string | undefined;
    abstract _validate(value: unknown, ctx: ValidationContext): T | undefined;
    /**
     * Mark this field as optional (undefined is allowed).
     */
    optional(): this;
    /**
     * Provide a default value when the field is missing/undefined.
     */
    default(value: T): this;
    /**
     * Add a synchronous custom validator. Return true to pass, or a string as the error message.
     */
    custom(fn: (val: T) => boolean | string): this;
    /**
     * Add an async custom validator. Return true to pass, or a string as the error message.
     */
    async(fn: (val: T) => Promise<boolean | string>): this;
    /**
     * Apply a transform to the parsed value.
     */
    transform(fn: (val: T) => T): this;
    /**
     * Set a human-readable label for better error messages.
     */
    label(name: string): this;
    /**
     * Safely parse — never throws.
     */
    safeParse(value: unknown): ParseResult<T>;
    /**
     * Parse — throws on failure.
     */
    parse(value: unknown): T;
    /**
     * Async parse — awaits async validators.
     */
    parseAsync(value: unknown): Promise<T>;
    _run(value: unknown, ctx: ValidationContext): T | undefined;
    protected _applyTransforms(val: T, _ctx: ValidationContext): T;
    protected _runAsyncValidators(val: T, ctx: ValidationContext): Promise<void>;
    protected _clone(): this;
    protected _addError(ctx: ValidationContext, message: string): void;
}
export declare class ValidatexError extends Error {
    readonly errors: ValidationError[];
    constructor(errors: ValidationError[]);
    format(): string;
}
//# sourceMappingURL=base.d.ts.map