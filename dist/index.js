"use strict";
/**
 * @munesoft/validatex
 * The simplest and most powerful schema validation library for JavaScript & TypeScript.
 *
 * @example
 * ```ts
 * import { v } from "@munesoft/validatex";
 *
 * const schema = v.object({
 *   name: v.string().min(2),
 *   age: v.number().min(18),
 *   email: v.email(),
 * });
 *
 * schema.parse(data);
 * ```
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.v = exports.validateSafe = exports.validate = exports.validateQuerySafe = exports.validateQuery = exports.validateRequestSafe = exports.validateRequest = exports.validateEnv = exports.NullableValidator = exports.NullValidator = exports.UnknownValidator = exports.AnyValidator = exports.EnumValidator = exports.LiteralValidator = exports.UnionValidator = exports.ObjectValidator = exports.ArrayValidator = exports.BooleanValidator = exports.NumberValidator = exports.JsonStringValidator = exports.DateStringValidator = exports.UuidValidator = exports.UrlValidator = exports.EmailValidator = exports.StringValidator = exports.ValidatexError = exports.BaseValidator = void 0;
// ─── Core ─────────────────────────────────────────────────────────────────────
var base_1 = require("./core/base");
Object.defineProperty(exports, "BaseValidator", { enumerable: true, get: function () { return base_1.BaseValidator; } });
Object.defineProperty(exports, "ValidatexError", { enumerable: true, get: function () { return base_1.ValidatexError; } });
// ─── Validators ───────────────────────────────────────────────────────────────
var string_1 = require("./validators/string");
Object.defineProperty(exports, "StringValidator", { enumerable: true, get: function () { return string_1.StringValidator; } });
Object.defineProperty(exports, "EmailValidator", { enumerable: true, get: function () { return string_1.EmailValidator; } });
Object.defineProperty(exports, "UrlValidator", { enumerable: true, get: function () { return string_1.UrlValidator; } });
Object.defineProperty(exports, "UuidValidator", { enumerable: true, get: function () { return string_1.UuidValidator; } });
Object.defineProperty(exports, "DateStringValidator", { enumerable: true, get: function () { return string_1.DateStringValidator; } });
Object.defineProperty(exports, "JsonStringValidator", { enumerable: true, get: function () { return string_1.JsonStringValidator; } });
var number_1 = require("./validators/number");
Object.defineProperty(exports, "NumberValidator", { enumerable: true, get: function () { return number_1.NumberValidator; } });
var boolean_1 = require("./validators/boolean");
Object.defineProperty(exports, "BooleanValidator", { enumerable: true, get: function () { return boolean_1.BooleanValidator; } });
var array_1 = require("./validators/array");
Object.defineProperty(exports, "ArrayValidator", { enumerable: true, get: function () { return array_1.ArrayValidator; } });
var object_1 = require("./validators/object");
Object.defineProperty(exports, "ObjectValidator", { enumerable: true, get: function () { return object_1.ObjectValidator; } });
var union_1 = require("./validators/union");
Object.defineProperty(exports, "UnionValidator", { enumerable: true, get: function () { return union_1.UnionValidator; } });
Object.defineProperty(exports, "LiteralValidator", { enumerable: true, get: function () { return union_1.LiteralValidator; } });
Object.defineProperty(exports, "EnumValidator", { enumerable: true, get: function () { return union_1.EnumValidator; } });
Object.defineProperty(exports, "AnyValidator", { enumerable: true, get: function () { return union_1.AnyValidator; } });
Object.defineProperty(exports, "UnknownValidator", { enumerable: true, get: function () { return union_1.UnknownValidator; } });
Object.defineProperty(exports, "NullValidator", { enumerable: true, get: function () { return union_1.NullValidator; } });
Object.defineProperty(exports, "NullableValidator", { enumerable: true, get: function () { return union_1.NullableValidator; } });
// ─── Utilities ────────────────────────────────────────────────────────────────
var env_1 = require("./validators/env");
Object.defineProperty(exports, "validateEnv", { enumerable: true, get: function () { return env_1.validateEnv; } });
var request_1 = require("./validators/request");
Object.defineProperty(exports, "validateRequest", { enumerable: true, get: function () { return request_1.validateRequest; } });
Object.defineProperty(exports, "validateRequestSafe", { enumerable: true, get: function () { return request_1.validateRequestSafe; } });
Object.defineProperty(exports, "validateQuery", { enumerable: true, get: function () { return request_1.validateQuery; } });
Object.defineProperty(exports, "validateQuerySafe", { enumerable: true, get: function () { return request_1.validateQuerySafe; } });
Object.defineProperty(exports, "validate", { enumerable: true, get: function () { return request_1.validate; } });
Object.defineProperty(exports, "validateSafe", { enumerable: true, get: function () { return request_1.validateSafe; } });
// ─── Imports for builder ──────────────────────────────────────────────────────
const string_2 = require("./validators/string");
const number_2 = require("./validators/number");
const boolean_2 = require("./validators/boolean");
const array_2 = require("./validators/array");
const object_2 = require("./validators/object");
const union_2 = require("./validators/union");
// ─── Builder object ───────────────────────────────────────────────────────────
/**
 * The main entry point. Use `v.xxx()` to create validators.
 *
 * @example
 * ```ts
 * const schema = v.object({ name: v.string().min(2) });
 * schema.parse({ name: "Alice" }); // ✅
 * ```
 */
exports.v = {
    // ── Primitives ──────────────────────────────────────────────────────────────
    /** Validate a string value */
    string: () => new string_2.StringValidator(),
    /** Validate a number value */
    number: () => new number_2.NumberValidator(),
    /** Validate a boolean value */
    boolean: () => new boolean_2.BooleanValidator(),
    // ── Semantic strings ────────────────────────────────────────────────────────
    /** Validate an email address */
    email: () => new string_2.EmailValidator(),
    /** Validate a URL */
    url: () => new string_2.UrlValidator(),
    /** Validate a UUID (v1–v5) */
    uuid: () => new string_2.UuidValidator(),
    /** Validate a date string (any format parseable by Date.parse) */
    date: () => new string_2.DateStringValidator(),
    /** Validate a valid JSON string */
    json: () => new string_2.JsonStringValidator(),
    // ── Complex types ────────────────────────────────────────────────────────────
    /** Validate an object with the given shape */
    object: (shape) => new object_2.ObjectValidator(shape),
    /** Validate an array of items matching the given validator */
    array: (itemValidator) => new array_2.ArrayValidator(itemValidator),
    // ── Unions & literals ────────────────────────────────────────────────────────
    /** Value must match one of the provided validators */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    union: (options) => new union_2.UnionValidator(options),
    /** Value must equal the exact literal provided */
    literal: (value) => new union_2.LiteralValidator(value),
    /** Value must be one of the provided string values (TypeScript enum equivalent) */
    enum: (values) => new union_2.EnumValidator(values),
    // ── Special types ─────────────────────────────────────────────────────────────
    /** Accept any value (no validation) */
    any: () => new union_2.AnyValidator(),
    /** Accept any value but typed as unknown */
    unknown: () => new union_2.UnknownValidator(),
    /** Accept only null */
    null: () => new union_2.NullValidator(),
    /** Wrap a validator to also accept null */
    nullable: (inner) => new union_2.NullableValidator(inner),
};
//# sourceMappingURL=index.js.map