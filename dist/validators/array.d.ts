import { BaseValidator, ValidationContext } from "../core/base";
export declare class ArrayValidator<T> extends BaseValidator<T[]> {
    private readonly _itemValidator;
    private _min;
    private _max;
    private _length;
    private _nonempty;
    private _unique;
    constructor(_itemValidator: BaseValidator<T>);
    _validate(value: unknown, ctx: ValidationContext): T[] | undefined;
    min(n: number): this;
    max(n: number): this;
    length(n: number): this;
    nonempty(): this;
    unique(): this;
    protected _clone(): this;
}
//# sourceMappingURL=array.d.ts.map