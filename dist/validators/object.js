"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ObjectValidator = void 0;
const base_1 = require("../core/base");
// ─── Object Validator ─────────────────────────────────────────────────────────
class ObjectValidator extends base_1.BaseValidator {
    constructor(_shape) {
        super();
        this._shape = _shape;
        this._strict = false;
        this._refinements = [];
    }
    _validate(value, ctx) {
        var _a;
        if (typeof value !== "object" || value === null || Array.isArray(value)) {
            this._addError(ctx, `Expected object, got ${Array.isArray(value) ? "array" : typeof value}`);
            return undefined;
        }
        const obj = value;
        const result = {};
        const basePath = ctx.path;
        // Validate each field in the shape
        for (const key of Object.keys(this._shape)) {
            const validator = this._shape[key];
            const fieldCtx = {
                path: basePath ? `${basePath}.${key}` : key,
                errors: ctx.errors,
                strict: (_a = ctx.strict) !== null && _a !== void 0 ? _a : this._strict,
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
        if (ctx.errors.length > 0)
            return undefined;
        // Refinements (cross-field validation)
        const built = result;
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
    strict() {
        const c = this._clone();
        c._strict = true;
        return c;
    }
    /** Add a cross-field refinement validator */
    refine(fn) {
        const c = this._clone();
        c._refinements = [...this._refinements, fn];
        return c;
    }
    /** Make all fields optional */
    partial() {
        const partialShape = {};
        for (const key of Object.keys(this._shape)) {
            partialShape[key] = this._shape[key].optional();
        }
        return new ObjectValidator(partialShape);
    }
    /** Pick only the specified keys */
    pick(keys) {
        const picked = {};
        for (const key of keys) {
            picked[key] = this._shape[key];
        }
        return new ObjectValidator(picked);
    }
    /** Omit the specified keys */
    omit(keys) {
        const omitted = {};
        const omitSet = new Set(keys);
        for (const key of Object.keys(this._shape)) {
            if (!omitSet.has(key)) {
                omitted[key] = this._shape[key];
            }
        }
        return new ObjectValidator(omitted);
    }
    /** Extend the schema with additional fields */
    extend(extra) {
        return new ObjectValidator({ ...this._shape, ...extra });
    }
    /** Merge with another object schema */
    merge(other) {
        return this.extend(other._shape);
    }
    /** Safe parse with full type output */
    safeParse(value) {
        const ctx = { path: "", errors: [], strict: this._strict };
        const result = this._run(value, ctx);
        if (ctx.errors.length > 0)
            return { success: false, errors: ctx.errors };
        return { success: true, data: result };
    }
    /** Parse — throws ValidatexError on failure */
    parse(value) {
        const res = this.safeParse(value);
        if (!res.success)
            throw new base_1.ValidatexError(res.errors);
        return res.data;
    }
    _clone() {
        const clone = super._clone();
        clone._refinements = [...this._refinements];
        return clone;
    }
}
exports.ObjectValidator = ObjectValidator;
//# sourceMappingURL=object.js.map