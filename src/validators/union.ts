import { BaseValidator, ValidationContext } from "../core/base";

// ─── Union ────────────────────────────────────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export class UnionValidator<T> extends BaseValidator<T> {
  constructor(private readonly _options: Array<BaseValidator<any>>) {
    super();
  }

  _validate(value: unknown, ctx: ValidationContext): T | undefined {
    for (const option of this._options) {
      const subCtx: ValidationContext = { path: ctx.path, errors: [], strict: ctx.strict, debug: ctx.debug };
      const result = option._run(value, subCtx);
      if (subCtx.errors.length === 0 && result !== undefined) {
        return result as T;
      }
    }
    this._addError(ctx, "Value did not match any of the expected types");
    return undefined;
  }
}

// ─── Literal ──────────────────────────────────────────────────────────────────

export class LiteralValidator<T extends string | number | boolean> extends BaseValidator<T> {
  constructor(private readonly _value: T) {
    super();
  }

  _validate(value: unknown, ctx: ValidationContext): T | undefined {
    if (value !== this._value) {
      this._addError(ctx, `Expected literal value ${JSON.stringify(this._value)}, got ${JSON.stringify(value)}`);
      return undefined;
    }
    return value as T;
  }
}

// ─── Enum ─────────────────────────────────────────────────────────────────────

export class EnumValidator<T extends string> extends BaseValidator<T> {
  constructor(private readonly _values: readonly T[]) {
    super();
  }

  _validate(value: unknown, ctx: ValidationContext): T | undefined {
    if (!this._values.includes(value as T)) {
      this._addError(ctx, `Must be one of: ${this._values.map((v) => JSON.stringify(v)).join(", ")}`);
      return undefined;
    }
    return value as T;
  }
}

// ─── Any ──────────────────────────────────────────────────────────────────────

export class AnyValidator extends BaseValidator<unknown> {
  _validate(value: unknown, _ctx: ValidationContext): unknown {
    return value;
  }

  // Override _run to allow null and undefined through
  override _run(value: unknown, ctx: ValidationContext): unknown {
    if (value === undefined || value === null) {
      return value;
    }
    return super._run(value, ctx);
  }
}

// ─── Unknown ──────────────────────────────────────────────────────────────────

export class UnknownValidator extends BaseValidator<unknown> {
  _validate(value: unknown, _ctx: ValidationContext): unknown {
    return value;
  }

  override _run(value: unknown, ctx: ValidationContext): unknown {
    if (value === undefined || value === null) return value;
    return super._run(value, ctx);
  }
}

// ─── Null ─────────────────────────────────────────────────────────────────────

export class NullValidator extends BaseValidator<null> {
  _validate(value: unknown, ctx: ValidationContext): null | undefined {
    if (value !== null) {
      this._addError(ctx, `Expected null, got ${typeof value}`);
      return undefined;
    }
    return null;
  }

  override _run(value: unknown, ctx: ValidationContext): null | undefined {
    if (value === null) return null;
    return super._run(value, ctx);
  }
}

// ─── Nullable wrapper ─────────────────────────────────────────────────────────

export class NullableValidator<T> extends BaseValidator<T | null> {
  constructor(private readonly _inner: BaseValidator<T>) {
    super();
  }

  _validate(value: unknown, ctx: ValidationContext): T | null | undefined {
    if (value === null) return null;
    return this._inner._run(value, ctx) ?? undefined;
  }

  override _run(value: unknown, ctx: ValidationContext): T | null | undefined {
    if (value === null) return null;
    return super._run(value, ctx);
  }
}
