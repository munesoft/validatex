import { BaseValidator, ValidationContext } from "../core/base";

export class NumberValidator extends BaseValidator<number> {
  private _min: number | undefined;
  private _max: number | undefined;
  private _int = false;
  private _positive = false;
  private _negative = false;
  private _multipleOf: number | undefined;
  private _finite = false;
  private _coerce = false;

  _validate(value: unknown, ctx: ValidationContext): number | undefined {
    let num: number;

    if (this._coerce) {
      num = Number(value);
    } else if (typeof value !== "number") {
      this._addError(ctx, `Expected number, got ${typeof value}`);
      return undefined;
    } else {
      num = value;
    }

    if (isNaN(num)) {
      this._addError(ctx, "Expected a valid number, got NaN");
      return undefined;
    }
    if (this._finite && !isFinite(num)) {
      this._addError(ctx, "Must be a finite number");
      return undefined;
    }
    if (this._int && !Number.isInteger(num)) {
      this._addError(ctx, "Must be an integer");
      return undefined;
    }
    if (this._positive && num <= 0) {
      this._addError(ctx, "Must be a positive number");
      return undefined;
    }
    if (this._negative && num >= 0) {
      this._addError(ctx, "Must be a negative number");
      return undefined;
    }
    if (this._min !== undefined && num < this._min) {
      this._addError(ctx, `Must be >= ${this._min}`);
      return undefined;
    }
    if (this._max !== undefined && num > this._max) {
      this._addError(ctx, `Must be <= ${this._max}`);
      return undefined;
    }
    if (this._multipleOf !== undefined && num % this._multipleOf !== 0) {
      this._addError(ctx, `Must be a multiple of ${this._multipleOf}`);
      return undefined;
    }

    return num;
  }

  min(n: number): this {
    const c = this._clone(); c._min = n; return c;
  }
  max(n: number): this {
    const c = this._clone(); c._max = n; return c;
  }
  int(): this {
    const c = this._clone(); c._int = true; return c;
  }
  positive(): this {
    const c = this._clone(); c._positive = true; return c;
  }
  negative(): this {
    const c = this._clone(); c._negative = true; return c;
  }
  multipleOf(n: number): this {
    const c = this._clone(); c._multipleOf = n; return c;
  }
  finite(): this {
    const c = this._clone(); c._finite = true; return c;
  }
  /** Coerce strings / booleans to numbers before validation */
  coerce(): this {
    const c = this._clone(); c._coerce = true; return c;
  }
  required(): this {
    const c = this._clone(); c._optional = false; c._hasDefault = false; return c;
  }
}
