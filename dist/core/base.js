"use strict";
// ─── Validation Error ────────────────────────────────────────────────────────
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidatexError = exports.BaseValidator = void 0;
// ─── Base Validator Interface ─────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
class BaseValidator {
    constructor() {
        this._optional = false;
        this._defaultValue = undefined;
        this._hasDefault = false;
        // Use `any` to avoid TypeScript's covariance restrictions on private members
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        this._transforms = [];
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        this._customValidators = [];
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        this._asyncValidators = [];
        this._label = undefined;
    }
    /**
     * Mark this field as optional (undefined is allowed).
     */
    optional() {
        const clone = this._clone();
        clone._optional = true;
        return clone;
    }
    /**
     * Provide a default value when the field is missing/undefined.
     */
    default(value) {
        const clone = this._clone();
        clone._defaultValue = value;
        clone._hasDefault = true;
        clone._optional = true;
        return clone;
    }
    /**
     * Add a synchronous custom validator. Return true to pass, or a string as the error message.
     */
    custom(fn) {
        const clone = this._clone();
        clone._customValidators = [...this._customValidators, fn];
        return clone;
    }
    /**
     * Add an async custom validator. Return true to pass, or a string as the error message.
     */
    async(fn) {
        const clone = this._clone();
        clone._asyncValidators = [...this._asyncValidators, fn];
        return clone;
    }
    /**
     * Apply a transform to the parsed value.
     */
    transform(fn) {
        const clone = this._clone();
        clone._transforms = [...this._transforms, fn];
        return clone;
    }
    /**
     * Set a human-readable label for better error messages.
     */
    label(name) {
        const clone = this._clone();
        clone._label = name;
        return clone;
    }
    /**
     * Safely parse — never throws.
     */
    safeParse(value) {
        const ctx = { path: "", errors: [] };
        const result = this._run(value, ctx);
        if (ctx.errors.length > 0) {
            return { success: false, errors: ctx.errors };
        }
        return { success: true, data: result };
    }
    /**
     * Parse — throws on failure.
     */
    parse(value) {
        const result = this.safeParse(value);
        if (!result.success) {
            throw new ValidatexError(result.errors);
        }
        return result.data;
    }
    /**
     * Async parse — awaits async validators.
     */
    async parseAsync(value) {
        const ctx = { path: "", errors: [] };
        const result = this._run(value, ctx);
        if (ctx.errors.length > 0)
            throw new ValidatexError(ctx.errors);
        if (this._asyncValidators.length > 0 && result !== undefined) {
            await this._runAsyncValidators(result, ctx);
            if (ctx.errors.length > 0)
                throw new ValidatexError(ctx.errors);
        }
        return result;
    }
    // ── Internal runner ────────────────────────────────────────────────────────
    _run(value, ctx) {
        // Handle missing / undefined
        if (value === undefined || value === null) {
            if (this._hasDefault)
                return this._applyTransforms(this._defaultValue, ctx);
            if (this._optional)
                return undefined;
            ctx.errors.push({ path: ctx.path, message: this._label ? `${this._label} is required` : "Required" });
            return undefined;
        }
        const validated = this._validate(value, ctx);
        if (validated === undefined)
            return undefined;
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
    _applyTransforms(val, _ctx) {
        return this._transforms.reduce((acc, fn) => fn(acc), val);
    }
    async _runAsyncValidators(val, ctx) {
        for (const fn of this._asyncValidators) {
            const result = await fn(val);
            if (result !== true) {
                ctx.errors.push({ path: ctx.path, message: typeof result === "string" ? result : "Async validation failed" });
            }
        }
    }
    _clone() {
        const clone = Object.create(Object.getPrototypeOf(this));
        Object.assign(clone, this);
        clone._transforms = [...this._transforms];
        clone._customValidators = [...this._customValidators];
        clone._asyncValidators = [...this._asyncValidators];
        return clone;
    }
    _addError(ctx, message) {
        const label = this._label ? `${this._label}: ` : "";
        ctx.errors.push({ path: ctx.path, message: `${label}${message}` });
    }
}
exports.BaseValidator = BaseValidator;
// ─── Error Class ──────────────────────────────────────────────────────────────
class ValidatexError extends Error {
    constructor(errors) {
        const msg = errors.map((e) => (e.path ? `[${e.path}] ${e.message}` : e.message)).join("; ");
        super(msg);
        this.name = "ValidatexError";
        this.errors = errors;
    }
    format() {
        return this.errors.map((e) => `  • ${e.path || "root"}: ${e.message}`).join("\n");
    }
}
exports.ValidatexError = ValidatexError;
//# sourceMappingURL=base.js.map