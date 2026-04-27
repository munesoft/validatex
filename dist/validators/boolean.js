"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BooleanValidator = void 0;
const base_1 = require("../core/base");
class BooleanValidator extends base_1.BaseValidator {
    constructor() {
        super(...arguments);
        this._coerce = false;
    }
    _validate(value, ctx) {
        if (this._coerce) {
            if (value === "true" || value === 1 || value === "1")
                return true;
            if (value === "false" || value === 0 || value === "0")
                return false;
        }
        if (typeof value !== "boolean") {
            this._addError(ctx, `Expected boolean, got ${typeof value}`);
            return undefined;
        }
        return value;
    }
    /** Coerce "true"/"false"/"1"/"0"/1/0 to boolean */
    coerce() {
        const c = this._clone();
        c._coerce = true;
        return c;
    }
}
exports.BooleanValidator = BooleanValidator;
//# sourceMappingURL=boolean.js.map