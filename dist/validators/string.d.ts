import { BaseValidator, ValidationContext } from "../core/base";
export declare class StringValidator extends BaseValidator<string> {
    private _min;
    private _max;
    private _pattern;
    private _patternMsg;
    private _trim;
    private _lowercase;
    private _uppercase;
    private _nonempty;
    private _startsWith;
    private _endsWith;
    private _includes;
    private _length;
    _validate(value: unknown, ctx: ValidationContext): string | undefined;
    min(n: number): this;
    max(n: number): this;
    length(n: number): this;
    regex(pattern: RegExp, message?: string): this;
    trim(): this;
    lowercase(): this;
    uppercase(): this;
    nonempty(): this;
    startsWith(prefix: string): this;
    endsWith(suffix: string): this;
    includes(substr: string): this;
    required(): this;
}
export declare class EmailValidator extends StringValidator {
    _validate(value: unknown, ctx: ValidationContext): string | undefined;
}
export declare class UrlValidator extends StringValidator {
    _validate(value: unknown, ctx: ValidationContext): string | undefined;
}
export declare class UuidValidator extends StringValidator {
    _validate(value: unknown, ctx: ValidationContext): string | undefined;
}
export declare class DateStringValidator extends StringValidator {
    _validate(value: unknown, ctx: ValidationContext): string | undefined;
}
export declare class JsonStringValidator extends StringValidator {
    _validate(value: unknown, ctx: ValidationContext): string | undefined;
}
//# sourceMappingURL=string.d.ts.map