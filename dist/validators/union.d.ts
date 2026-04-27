import { BaseValidator, ValidationContext } from "../core/base";
export declare class UnionValidator<T> extends BaseValidator<T> {
    private readonly _options;
    constructor(_options: Array<BaseValidator<any>>);
    _validate(value: unknown, ctx: ValidationContext): T | undefined;
}
export declare class LiteralValidator<T extends string | number | boolean> extends BaseValidator<T> {
    private readonly _value;
    constructor(_value: T);
    _validate(value: unknown, ctx: ValidationContext): T | undefined;
}
export declare class EnumValidator<T extends string> extends BaseValidator<T> {
    private readonly _values;
    constructor(_values: readonly T[]);
    _validate(value: unknown, ctx: ValidationContext): T | undefined;
}
export declare class AnyValidator extends BaseValidator<unknown> {
    _validate(value: unknown, _ctx: ValidationContext): unknown;
    _run(value: unknown, ctx: ValidationContext): unknown;
}
export declare class UnknownValidator extends BaseValidator<unknown> {
    _validate(value: unknown, _ctx: ValidationContext): unknown;
    _run(value: unknown, ctx: ValidationContext): unknown;
}
export declare class NullValidator extends BaseValidator<null> {
    _validate(value: unknown, ctx: ValidationContext): null | undefined;
    _run(value: unknown, ctx: ValidationContext): null | undefined;
}
export declare class NullableValidator<T> extends BaseValidator<T | null> {
    private readonly _inner;
    constructor(_inner: BaseValidator<T>);
    _validate(value: unknown, ctx: ValidationContext): T | null | undefined;
    _run(value: unknown, ctx: ValidationContext): T | null | undefined;
}
//# sourceMappingURL=union.d.ts.map