"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArrayValidator = void 0;
const base_1 = require("../core/base");
class ArrayValidator extends base_1.BaseValidator {
    constructor(_itemValidator) {
        super();
        this._itemValidator = _itemValidator;
        this._nonempty = false;
        this._unique = false;
    }
    _validate(value, ctx) {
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
        const results = [];
        const basePath = ctx.path;
        for (let i = 0; i < value.length; i++) {
            const itemCtx = {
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
            const seen = new Set();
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
    min(n) {
        const c = this._clone();
        c._min = n;
        return c;
    }
    max(n) {
        const c = this._clone();
        c._max = n;
        return c;
    }
    length(n) {
        const c = this._clone();
        c._length = n;
        return c;
    }
    nonempty() {
        const c = this._clone();
        c._nonempty = true;
        return c;
    }
    unique() {
        const c = this._clone();
        c._unique = true;
        return c;
    }
    _clone() {
        const clone = super._clone();
        // _itemValidator is readonly, shared reference is fine
        return clone;
    }
}
exports.ArrayValidator = ArrayValidator;
//# sourceMappingURL=array.js.map