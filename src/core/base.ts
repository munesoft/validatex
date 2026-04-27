// ─── Validation Error ────────────────────────────────────────────────────────

export interface ValidationError {
  path: string;
  message: string;
}

// ─── Parse Result ─────────────────────────────────────────────────────────────

export type ParseResult<T> =
  | { success: true; data: T }
  | { success: false; errors: ValidationError[] };

// ─── Validator Context ────────────────────────────────────────────────────────

export interface ValidationContext {
  path: string;
  errors: ValidationError[];
  strict?: boolean;
  debug?: boolean;
}

// ─── Infer helper ─────────────────────────────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Infer<T extends BaseValidator<any>> = T extends BaseValidator<infer U> ? U : never;

// ─── Base Validator Interface ─────────────────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export abstract class BaseValidator<T = any> {
  protected _optional = false;
  protected _defaultValue: unknown = undefined;
  protected _hasDefault = false;
  // Use `any` to avoid TypeScript's covariance restrictions on private members
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  protected _transforms: Array<(val: any) => any> = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  protected _customValidators: Array<(val: any) => boolean | string> = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  protected _asyncValidators: Array<(val: any) => Promise<boolean | string>> = [];
  protected _label: string | undefined = undefined;

  abstract _validate(value: unknown, ctx: ValidationContext): T | undefined;

  /**
   * Mark this field as optional (undefined is allowed).
   */
  optional(): this {
    const clone = this._clone();
    clone._optional = true;
    return clone;
  }

  /**
   * Provide a default value when the field is missing/undefined.
   */
  default(value: T): this {
    const clone = this._clone();
    clone._defaultValue = value;
    clone._hasDefault = true;
    clone._optional = true;
    return clone;
  }

  /**
   * Add a synchronous custom validator. Return true to pass, or a string as the error message.
   */
  custom(fn: (val: T) => boolean | string): this {
    const clone = this._clone();
    clone._customValidators = [...this._customValidators, fn];
    return clone;
  }

  /**
   * Add an async custom validator. Return true to pass, or a string as the error message.
   */
  async(fn: (val: T) => Promise<boolean | string>): this {
    const clone = this._clone();
    clone._asyncValidators = [...this._asyncValidators, fn];
    return clone;
  }

  /**
   * Apply a transform to the parsed value.
   */
  transform(fn: (val: T) => T): this {
    const clone = this._clone();
    clone._transforms = [...this._transforms, fn];
    return clone;
  }

  /**
   * Set a human-readable label for better error messages.
   */
  label(name: string): this {
    const clone = this._clone();
    clone._label = name;
    return clone;
  }

  /**
   * Safely parse — never throws.
   */
  safeParse(value: unknown): ParseResult<T> {
    const ctx: ValidationContext = { path: "", errors: [] };
    const result = this._run(value, ctx);
    if (ctx.errors.length > 0) {
      return { success: false, errors: ctx.errors };
    }
    return { success: true, data: result as T };
  }

  /**
   * Parse — throws on failure.
   */
  parse(value: unknown): T {
    const result = this.safeParse(value);
    if (!result.success) {
      throw new ValidatexError(result.errors);
    }
    return result.data;
  }

  /**
   * Async parse — awaits async validators.
   */
  async parseAsync(value: unknown): Promise<T> {
    const ctx: ValidationContext = { path: "", errors: [] };
    const result = this._run(value, ctx);
    if (ctx.errors.length > 0) throw new ValidatexError(ctx.errors);

    if (this._asyncValidators.length > 0 && result !== undefined) {
      await this._runAsyncValidators(result as T, ctx);
      if (ctx.errors.length > 0) throw new ValidatexError(ctx.errors);
    }

    return result as T;
  }

  // ── Internal runner ────────────────────────────────────────────────────────

  _run(value: unknown, ctx: ValidationContext): T | undefined {
    // Handle missing / undefined
    if (value === undefined || value === null) {
      if (this._hasDefault) return this._applyTransforms(this._defaultValue as T, ctx);
      if (this._optional) return undefined;
      ctx.errors.push({ path: ctx.path, message: this._label ? `${this._label} is required` : "Required" });
      return undefined;
    }

    const validated = this._validate(value, ctx);
    if (validated === undefined) return undefined;

    // Custom validators
    for (const fn of this._customValidators) {
      const res = fn(validated);
      if (res !== true) {
        ctx.errors.push({ path: ctx.path, message: typeof res === "string" ? res : "Custom validation failed" });
        return undefined;
      }
    }

    return this._applyTransforms(validated, ctx);
  }

  protected _applyTransforms(val: T, _ctx: ValidationContext): T {
    return this._transforms.reduce((acc, fn) => fn(acc) as T, val);
  }

  protected async _runAsyncValidators(val: T, ctx: ValidationContext): Promise<void> {
    for (const fn of this._asyncValidators) {
      const result = await fn(val);
      if (result !== true) {
        ctx.errors.push({ path: ctx.path, message: typeof result === "string" ? result : "Async validation failed" });
      }
    }
  }

  protected _clone(): this {
    const clone = Object.create(Object.getPrototypeOf(this)) as this;
    Object.assign(clone, this);
    clone._transforms = [...this._transforms];
    clone._customValidators = [...this._customValidators];
    clone._asyncValidators = [...this._asyncValidators];
    return clone;
  }

  protected _addError(ctx: ValidationContext, message: string): void {
    const label = this._label ? `${this._label}: ` : "";
    ctx.errors.push({ path: ctx.path, message: `${label}${message}` });
  }
}

// ─── Error Class ──────────────────────────────────────────────────────────────

export class ValidatexError extends Error {
  readonly errors: ValidationError[];

  constructor(errors: ValidationError[]) {
    const msg = errors.map((e) => (e.path ? `[${e.path}] ${e.message}` : e.message)).join("; ");
    super(msg);
    this.name = "ValidatexError";
    this.errors = errors;
  }

  format(): string {
    return this.errors.map((e) => `  • ${e.path || "root"}: ${e.message}`).join("\n");
  }
}
