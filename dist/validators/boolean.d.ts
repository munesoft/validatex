import { BaseValidator, ValidationContext } from "../core/base";
export declare class BooleanValidator extends BaseValidator<boolean> {
    private _coerce;
    _validate(value: unknown, ctx: ValidationContext): boolean | undefined;
    /** Coerce "true"/"false"/"1"/"0"/1/0 to boolean */
    coerce(): this;
}
//# sourceMappingURL=boolean.d.ts.map