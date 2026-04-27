import { BaseValidator, ValidationContext, ParseResult, ValidatexError } from "../core/base";

// ─── Shape helpers ────────────────────────────────────────────────────────────

export type Shape = Record<string, BaseValidator<unknown>>;

export type InferShape<S extends Shape> = {
  [K in keyof S as S[K] extends BaseValidator<infer U>
    ? U extends undefined
      ? never
      : K
    : K]: S[K] extends BaseValidator<infer U> ? Exclude<U, undefined> : never;
} & {
  [K in keyof S as S[K] extends BaseValidator<infer U>
    ? U extends undefined
      ? K
      : never
    : never]?: S[K] extends BaseValidator<infer U> ? Exclude<U, undefined> : never;
};

// ─── Object Validator ─────────────────────────────────────────────────────────

export class ObjectValidator<S extends Shape> extends BaseValidator<InferShape<S>> {
  private _strict = false;
  private _refinements: Array<(data: InferShape<S>) => boolean | string> = [];

  constructor(protected readonly _shape: S) {
    super();
  }

  _validate(value: unknown, ctx: ValidationContext): InferShape<S> | undefined {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      this._addError(ctx, `Expected object, got ${Array.isArray(value) ? "array" : typeof value}`);
      return undefined;
    }

    const obj = value as Record<string, unknown>;
    const result: Record<string, unknown> = {};
    const basePath = ctx.path;

    // Validate each field in the shape
    for (const key of Object.keys(this._shape)) {
      const validator = this._shape[key];
      const fieldCtx: ValidationContext = {
        path: basePath ? `${basePath}.${key}` : key,
        errors: ctx.errors,
        strict: ctx.strict ?? this._strict,
        debug: ctx.debug,
      };
      const validated = validator._run(obj[key], fieldCtx);
      if (validated !== undefined) {
        result[key] = validated;
      }
    }

    // Strict mode: reject unknown keys
    if (this._strict) {
      const knownKeys = new Set(Object.keys(this._shape));
      for (const key of Object.keys(obj)) {
        if (!knownKeys.has(key)) {
          ctx.errors.push({
            path: basePath ? `${basePath}.${key}` : key,
            message: `Unknown field "${key}" is not allowed in strict mode`,
          });
        }
      }
    }

    if (ctx.errors.length > 0) return undefined;

    // Refinements (cross-field validation)
    const built = result as InferShape<S>;
    for (const refine of this._refinements) {
      const res = refine(built);
      if (res !== true) {
        ctx.errors.push({ path: basePath || "root", message: typeof res === "string" ? res : "Refinement failed" });
        return undefined;
      }
    }

    return built;
  }

  /** Disallow unknown keys */
  strict(): this {
    const c = this._clone();
    c._strict = true;
    return c;
  }

  /** Add a cross-field refinement validator */
  refine(fn: (data: InferShape<S>) => boolean | string): this {
    const c = this._clone();
    c._refinements = [...this._refinements, fn];
    return c;
  }

  /** Make all fields optional */
  partial(): ObjectValidator<{ [K in keyof S]: ReturnType<S[K]["optional"]> }> {
    const partialShape: Record<string, BaseValidator<unknown>> = {};
    for (const key of Object.keys(this._shape)) {
      partialShape[key] = this._shape[key].optional();
    }
    return new ObjectValidator(partialShape as { [K in keyof S]: ReturnType<S[K]["optional"]> });
  }

  /** Pick only the specified keys */
  pick<K extends keyof S>(keys: K[]): ObjectValidator<Pick<S, K>> {
    const picked: Record<string, BaseValidator<unknown>> = {};
    for (const key of keys) {
      picked[key as string] = this._shape[key];
    }
    return new ObjectValidator(picked as Pick<S, K>);
  }

  /** Omit the specified keys */
  omit<K extends keyof S>(keys: K[]): ObjectValidator<Omit<S, K>> {
    const omitted: Record<string, BaseValidator<unknown>> = {};
    const omitSet = new Set(keys as string[]);
    for (const key of Object.keys(this._shape)) {
      if (!omitSet.has(key)) {
        omitted[key] = this._shape[key];
      }
    }
    return new ObjectValidator(omitted as Omit<S, K>);
  }

  /** Extend the schema with additional fields */
  extend<E extends Shape>(extra: E): ObjectValidator<S & E> {
    return new ObjectValidator<S & E>({ ...this._shape, ...extra } as S & E);
  }

  /** Merge with another object schema */
  merge<E extends Shape>(other: ObjectValidator<E>): ObjectValidator<S & E> {
    return this.extend(other._shape as E);
  }

  /** Safe parse with full type output */
  safeParse(value: unknown): ParseResult<InferShape<S>> {
    const ctx: ValidationContext = { path: "", errors: [], strict: this._strict };
    const result = this._run(value, ctx);
    if (ctx.errors.length > 0) return { success: false, errors: ctx.errors };
    return { success: true, data: result as InferShape<S> };
  }

  /** Parse — throws ValidatexError on failure */
  parse(value: unknown): InferShape<S> {
    const res = this.safeParse(value);
    if (!res.success) throw new ValidatexError(res.errors);
    return res.data;
  }

  protected _clone(): this {
    const clone = super._clone();
    clone._refinements = [...this._refinements];
    return clone;
  }
}
