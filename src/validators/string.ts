import { BaseValidator, ValidationContext } from "../core/base";

export class StringValidator extends BaseValidator<string> {
  private _min: number | undefined;
  private _max: number | undefined;
  private _pattern: RegExp | undefined;
  private _patternMsg: string | undefined;
  private _trim = false;
  private _lowercase = false;
  private _uppercase = false;
  private _nonempty = false;
  private _startsWith: string | undefined;
  private _endsWith: string | undefined;
  private _includes: string | undefined;
  private _length: number | undefined;

  _validate(value: unknown, ctx: ValidationContext): string | undefined {
    if (typeof value !== "string") {
      this._addError(ctx, `Expected string, got ${typeof value}`);
      return undefined;
    }

    let str = value;

    // Pre-process
    if (this._trim) str = str.trim();
    if (this._lowercase) str = str.toLowerCase();
    if (this._uppercase) str = str.toUpperCase();

    if (this._nonempty && str.length === 0) {
      this._addError(ctx, "Must not be empty");
      return undefined;
    }
    if (this._length !== undefined && str.length !== this._length) {
      this._addError(ctx, `Must be exactly ${this._length} characters`);
      return undefined;
    }
    if (this._min !== undefined && str.length < this._min) {
      this._addError(ctx, `Must be at least ${this._min} characters`);
      return undefined;
    }
    if (this._max !== undefined && str.length > this._max) {
      this._addError(ctx, `Must be at most ${this._max} characters`);
      return undefined;
    }
    if (this._pattern && !this._pattern.test(str)) {
      this._addError(ctx, this._patternMsg ?? `Must match pattern ${this._pattern}`);
      return undefined;
    }
    if (this._startsWith !== undefined && !str.startsWith(this._startsWith)) {
      this._addError(ctx, `Must start with "${this._startsWith}"`);
      return undefined;
    }
    if (this._endsWith !== undefined && !str.endsWith(this._endsWith)) {
      this._addError(ctx, `Must end with "${this._endsWith}"`);
      return undefined;
    }
    if (this._includes !== undefined && !str.includes(this._includes)) {
      this._addError(ctx, `Must include "${this._includes}"`);
      return undefined;
    }

    return str;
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
  regex(pattern: RegExp, message?: string): this {
    const c = this._clone(); c._pattern = pattern; c._patternMsg = message; return c;
  }
  trim(): this {
    const c = this._clone(); c._trim = true; return c;
  }
  lowercase(): this {
    const c = this._clone(); c._lowercase = true; return c;
  }
  uppercase(): this {
    const c = this._clone(); c._uppercase = true; return c;
  }
  nonempty(): this {
    const c = this._clone(); c._nonempty = true; return c;
  }
  startsWith(prefix: string): this {
    const c = this._clone(); c._startsWith = prefix; return c;
  }
  endsWith(suffix: string): this {
    const c = this._clone(); c._endsWith = suffix; return c;
  }
  includes(substr: string): this {
    const c = this._clone(); c._includes = substr; return c;
  }
  required(): this {
    const c = this._clone(); c._optional = false; c._hasDefault = false; return c;
  }
}

// ─── Email ────────────────────────────────────────────────────────────────────

const EMAIL_RE = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

export class EmailValidator extends StringValidator {
  _validate(value: unknown, ctx: ValidationContext): string | undefined {
    const str = super._validate(value, ctx);
    if (str === undefined) return undefined;
    if (!EMAIL_RE.test(str)) {
      this._addError(ctx, "Invalid email address");
      return undefined;
    }
    return str;
  }
}

// ─── URL ──────────────────────────────────────────────────────────────────────

export class UrlValidator extends StringValidator {
  _validate(value: unknown, ctx: ValidationContext): string | undefined {
    const str = super._validate(value, ctx);
    if (str === undefined) return undefined;
    try {
      new URL(str);
      return str;
    } catch {
      this._addError(ctx, "Invalid URL");
      return undefined;
    }
  }
}

// ─── UUID ─────────────────────────────────────────────────────────────────────

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export class UuidValidator extends StringValidator {
  _validate(value: unknown, ctx: ValidationContext): string | undefined {
    const str = super._validate(value, ctx);
    if (str === undefined) return undefined;
    if (!UUID_RE.test(str)) {
      this._addError(ctx, "Invalid UUID");
      return undefined;
    }
    return str;
  }
}

// ─── Date string ──────────────────────────────────────────────────────────────

export class DateStringValidator extends StringValidator {
  _validate(value: unknown, ctx: ValidationContext): string | undefined {
    const str = super._validate(value, ctx);
    if (str === undefined) return undefined;
    const d = Date.parse(str);
    if (isNaN(d)) {
      this._addError(ctx, "Invalid date string");
      return undefined;
    }
    return str;
  }
}

// ─── JSON string ──────────────────────────────────────────────────────────────

export class JsonStringValidator extends StringValidator {
  _validate(value: unknown, ctx: ValidationContext): string | undefined {
    const str = super._validate(value, ctx);
    if (str === undefined) return undefined;
    try {
      JSON.parse(str);
      return str;
    } catch {
      this._addError(ctx, "Invalid JSON string");
      return undefined;
    }
  }
}
