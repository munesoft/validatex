"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NullableValidator = exports.NullValidator = exports.UnknownValidator = exports.AnyValidator = exports.EnumValidator = exports.LiteralValidator = exports.UnionValidator = void 0;
const base_1 = require("../core/base");
// ─── Union ────────────────────────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
class UnionValidator extends base_1.BaseValidator {
    constructor(_options) {
        super();
        this._options = _options;
    }
    _validate(value, ctx) {
        for (const option of this._options) {
            const subCtx = { path: ctx.path, errors: [], strict: ctx.strict, debug: ctx.debug };
            const result = option._run(value, subCtx);
            if (subCtx.errors.length === 0 && result !== undefined) {
                return result;
            }
        }
        this._addError(ctx, "Value did not match any of the expected types");
        return undefined;
    }
}
exports.UnionValidator = UnionValidator;
// ─── Literal ──────────────────────────────────────────────────────────────────
class LiteralValidator extends base_1.BaseValidator {
    constructor(_value) {
        super();
        this._value = _value;
    }
    _validate(value, ctx) {
        if (value !== this._value) {
            this._addError(ctx, `Expected literal value ${JSON.stringify(this._value)}, got ${JSON.stringify(value)}`);
            return undefined;
        }
        return value;
    }
}
exports.LiteralValidator = LiteralValidator;
// ─── Enum ─────────────────────────────────────────────────────────────────────
class EnumValidator extends base_1.BaseValidator {
    constructor(_values) {
        super();
        this._values = _values;
    }
    _validate(value, ctx) {
        if (!this._values.includes(value)) {
            this._addError(ctx, `Must be one of: ${this._values.map((v) => JSON.stringify(v)).join(", ")}`);
            return undefined;
        }
        return value;
    }
}
exports.EnumValidator = EnumValidator;
// ─── Any ──────────────────────────────────────────────────────────────────────
class AnyValidator extends base_1.BaseValidator {
    _validate(value, _ctx) {
        return value;
    }
    // Override _run to allow null and undefined through
    _run(value, ctx) {
        if (value === undefined || value === null) {
            return value;
        }
        return super._run(value, ctx);
    }
}
exports.AnyValidator = AnyValidator;
// ─── Unknown ──────────────────────────────────────────────────────────────────
class UnknownValidator extends base_1.BaseValidator {
    _validate(value, _ctx) {
        return value;
    }
    _run(value, ctx) {
        if (value === undefined || value === null)
            return value;
        return super._run(value, ctx);
    }
}
exports.UnknownValidator = UnknownValidator;
// ─── Null ─────────────────────────────────────────────────────────────────────
class NullValidator extends base_1.BaseValidator {
    _validate(value, ctx) {
        if (value !== null) {
            this._addError(ctx, `Expected null, got ${typeof value}`);
            return undefined;
        }
        return null;
    }
    _run(value, ctx) {
        if (value === null)
            return null;
        return super._run(value, ctx);
    }
}
exports.NullValidator = NullValidator;
// ─── Nullable wrapper ─────────────────────────────────────────────────────────
class NullableValidator extends base_1.BaseValidator {
    constructor(_inner) {
        super();
        this._inner = _inner;
    }
    _validate(value, ctx) {
        var _a;
        if (value === null)
            return null;
        return (_a = this._inner._run(value, ctx)) !== null && _a !== void 0 ? _a : undefined;
    }
    _run(value, ctx) {
        if (value === null)
            return null;
        return super._run(value, ctx);
    }
}
exports.NullableValidator = NullableValidator;
//# sourceMappingURL=union.js.map