"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidatexError = void 0;
exports.validateRequest = validateRequest;
exports.validateRequestSafe = validateRequestSafe;
exports.validateQuery = validateQuery;
exports.validateQuerySafe = validateQuerySafe;
exports.validate = validate;
exports.validateSafe = validateSafe;
const base_1 = require("../core/base");
Object.defineProperty(exports, "ValidatexError", { enumerable: true, get: function () { return base_1.ValidatexError; } });
// ─── Request body validator ────────────────────────────────────────────────────
/**
 * Validate an incoming request body against a schema.
 * Throws ValidatexError on failure, returns typed data on success.
 */
function validateRequest(body, schema) {
    return schema.parse(body);
}
/**
 * Safe version — never throws.
 */
function validateRequestSafe(body, schema) {
    return schema.safeParse(body);
}
/**
 * Validate query parameters. Since all query params arrive as strings,
 * this helper coerces numbers and booleans automatically.
 */
function validateQuery(query, schema) {
    return schema.parse(query);
}
/**
 * Safe version — never throws.
 */
function validateQuerySafe(query, schema) {
    return schema.safeParse(query);
}
// ─── Generic validator ─────────────────────────────────────────────────────────
/**
 * Validate any value against any validator.
 * A thin convenience wrapper.
 */
function validate(value, validator) {
    return validator.parse(value);
}
/**
 * Safe version of `validate`.
 */
function validateSafe(value, validator) {
    return validator.safeParse(value);
}
//# sourceMappingURL=request.js.map