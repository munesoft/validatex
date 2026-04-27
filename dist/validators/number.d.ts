import { BaseValidator, ValidationContext } from "../core/base";
export declare class NumberValidator extends BaseValidator<number> {
    private _min;
    private _max;
    private _int;
    private _positive;
    private _negative;
    private _multipleOf;
    private _finite;
    private _coerce;
    _validate(value: unknown, ctx: ValidationContext): number | undefined;
    min(n: number): this;
    max(n: number): this;
    int(): this;
    positive(): this;
    negative(): this;
    multipleOf(n: number): this;
    finite(): this;
    /** Coerce strings / booleans to numbers before validation */
    coerce(): this;
    required(): this;
}
//# sourceMappingURL=number.d.ts.map