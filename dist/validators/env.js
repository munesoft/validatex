"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateEnv = validateEnv;
const base_1 = require("../core/base");
const number_1 = require("./number");
const boolean_1 = require("./boolean");
/**
 * Validate and coerce environment variables from process.env (or any string map).
 *
 * Strings are automatically coerced to numbers / booleans when using
 * NumberValidator / BooleanValidator.
 *
 * @throws ValidatexError if any required env var fails validation.
 */
function validateEnv(shape, source = typeof process !== "undefined" ? process.env : {}) {
    const errors = [];
    const result = {};
    for (const key of Object.keys(shape)) {
        const rawValue = source[key];
        const validator = shape[key];
        // Coerce: env vars are always strings; auto-coerce for number/boolean
        let coerced = rawValue;
        if (rawValue !== undefined) {
            if (validator instanceof number_1.NumberValidator) {
                coerced = Number(rawValue);
            }
            else if (validator instanceof boolean_1.BooleanValidator) {
                if (rawValue === "true" || rawValue === "1")
                    coerced = true;
                else if (rawValue === "false" || rawValue === "0")
                    coerced = false;
                else
                    coerced = rawValue; // will fail validation with clear error
            }
        }
        const ctx = { path: key, errors };
        const validated = validator._run(coerced, ctx);
        if (validated !== undefined) {
            result[key] = validated;
        }
    }
    if (errors.length > 0) {
        const err = new base_1.ValidatexError(errors);
        throw err;
    }
    return result;
}
//# sourceMappingURL=env.js.map