import { BaseValidator, ValidationContext } from "../core/base";

export class ArrayValidator<T> extends BaseValidator<T[]> {
  private _min: number | undefined;
  private _max: number | undefined;
  private _length: number | undefined;
  private _nonempty = false;
  private _unique = false;

  constructor(private readonly _itemValidator: BaseValidator<T>) {
    super();
  }

  _validate(value: unknown, ctx: ValidationContext): T[] | undefined {
    if (!Array.isArray(value)) {
      this._addError(ctx, `Expected array, got ${typeof value}`);
      return undefined;
    }

    if (this._nonempty && value.length === 0) {
      this._addError(ctx, "Array must not be empty");
      return undefined;
    }
    if (this._length !== undefined && value.length !== this._length) {
      this._addError(ctx, `Array must have exactly ${this._length} items`);
      return undefined;
    }
    if (this._min !== undefined && value.length < this._min) {
      this._addError(ctx, `Array must have at least ${this._min} items`);
      return undefined;
    }
    if (this._max !== undefined && value.length > this._max) {
      this._addError(ctx, `Array must have at most ${this._max} items`);
      return undefined;
    }

    const results: T[] = [];
    const basePath = ctx.path;

    for (let i = 0; i < value.length; i++) {
      const itemCtx: ValidationContext = {
        path: basePath ? `${basePath}[${i}]` : `[${i}]`,
        errors: ctx.errors,
        strict: ctx.strict,
        debug: ctx.debug,
      };
      const validated = this._itemValidator._run(value[i], itemCtx);
      if (validated !== undefined) {
        results.push(validated);
      }
    }

    if (this._unique) {
      const seen = new Set<string>();
      for (const item of results) {
        const key = JSON.stringify(item);
        if (seen.has(key)) {
          this._addError(ctx, "Array items must be unique");
          return undefined;
        }
        seen.add(key);
      }
    }

    return results;
  }

  min(n: number): this {
    const c = this._clone(); c._min = n; return c;
  }
  max(n: number): this {
    const c = this._clone(); c._max = n; return c;
  }
  length(n: number): this {
    const c = this._clone(); c._length = n; return c;
  }
  nonempty(): this {
    const c = this._clone(); c._nonempty = true; return c;
  }
  unique(): this {
    const c = this._clone(); c._unique = true; return c;
  }

  protected _clone(): this {
    const clone = super._clone();
    // _itemValidator is readonly, shared reference is fine
    return clone;
  }
}
