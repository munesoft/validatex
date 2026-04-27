import { BaseValidator, ValidationContext } from "../core/base";

export class BooleanValidator extends BaseValidator<boolean> {
  private _coerce = false;

  _validate(value: unknown, ctx: ValidationContext): boolean | undefined {
    if (this._coerce) {
      if (value === "true" || value === 1 || value === "1") return true;
      if (value === "false" || value === 0 || value === "0") return false;
    }
    if (typeof value !== "boolean") {
      this._addError(ctx, `Expected boolean, got ${typeof value}`);
      return undefined;
    }
    return value;
  }

  /** Coerce "true"/"false"/"1"/"0"/1/0 to boolean */
  coerce(): this {
    const c = this._clone(); c._coerce = true; return c;
  }
}
