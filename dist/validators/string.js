"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JsonStringValidator = exports.DateStringValidator = exports.UuidValidator = exports.UrlValidator = exports.EmailValidator = exports.StringValidator = void 0;
const base_1 = require("../core/base");
class StringValidator extends base_1.BaseValidator {
    constructor() {
        super(...arguments);
        this._trim = false;
        this._lowercase = false;
        this._uppercase = false;
        this._nonempty = false;
    }
    _validate(value, ctx) {
        var _a;
        if (typeof value !== "string") {
            this._addError(ctx, `Expected string, got ${typeof value}`);
            return undefined;
        }
        let str = value;
        // Pre-process
        if (this._trim)
            str = str.trim();
        if (this._lowercase)
            str = str.toLowerCase();
        if (this._uppercase)
            str = str.toUpperCase();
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
            this._addError(ctx, (_a = this._patternMsg) !== null && _a !== void 0 ? _a : `Must match pattern ${this._pattern}`);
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
    regex(pattern, message) {
        const c = this._clone();
        c._pattern = pattern;
        c._patternMsg = message;
        return c;
    }
    trim() {
        const c = this._clone();
        c._trim = true;
        return c;
    }
    lowercase() {
        const c = this._clone();
        c._lowercase = true;
        return c;
    }
    uppercase() {
        const c = this._clone();
        c._uppercase = true;
        return c;
    }
    nonempty() {
        const c = this._clone();
        c._nonempty = true;
        return c;
    }
    startsWith(prefix) {
        const c = this._clone();
        c._startsWith = prefix;
        return c;
    }
    endsWith(suffix) {
        const c = this._clone();
        c._endsWith = suffix;
        return c;
    }
    includes(substr) {
        const c = this._clone();
        c._includes = substr;
        return c;
    }
    required() {
        const c = this._clone();
        c._optional = false;
        c._hasDefault = false;
        return c;
    }
}
exports.StringValidator = StringValidator;
// ─── Email ────────────────────────────────────────────────────────────────────
const EMAIL_RE = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
class EmailValidator extends StringValidator {
    _validate(value, ctx) {
        const str = super._validate(value, ctx);
        if (str === undefined)
            return undefined;
        if (!EMAIL_RE.test(str)) {
            this._addError(ctx, "Invalid email address");
            return undefined;
        }
        return str;
    }
}
exports.EmailValidator = EmailValidator;
// ─── URL ──────────────────────────────────────────────────────────────────────
class UrlValidator extends StringValidator {
    _validate(value, ctx) {
        const str = super._validate(value, ctx);
        if (str === undefined)
            return undefined;
        try {
            new URL(str);
            return str;
        }
        catch {
            this._addError(ctx, "Invalid URL");
            return undefined;
        }
    }
}
exports.UrlValidator = UrlValidator;
// ─── UUID ─────────────────────────────────────────────────────────────────────
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
class UuidValidator extends StringValidator {
    _validate(value, ctx) {
        const str = super._validate(value, ctx);
        if (str === undefined)
            return undefined;
        if (!UUID_RE.test(str)) {
            this._addError(ctx, "Invalid UUID");
            return undefined;
        }
        return str;
    }
}
exports.UuidValidator = UuidValidator;
// ─── Date string ──────────────────────────────────────────────────────────────
class DateStringValidator extends StringValidator {
    _validate(value, ctx) {
        const str = super._validate(value, ctx);
        if (str === undefined)
            return undefined;
        const d = Date.parse(str);
        if (isNaN(d)) {
            this._addError(ctx, "Invalid date string");
            return undefined;
        }
        return str;
    }
}
exports.DateStringValidator = DateStringValidator;
// ─── JSON string ──────────────────────────────────────────────────────────────
class JsonStringValidator extends StringValidator {
    _validate(value, ctx) {
        const str = super._validate(value, ctx);
        if (str === undefined)
            return undefined;
        try {
            JSON.parse(str);
            return str;
        }
        catch {
            this._addError(ctx, "Invalid JSON string");
            return undefined;
        }
    }
}
exports.JsonStringValidator = JsonStringValidator;
//# sourceMappingURL=string.js.map