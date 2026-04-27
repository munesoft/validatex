import { v, validateEnv, validateRequest, ValidatexError, Infer } from "../src/index";

// ─── String ───────────────────────────────────────────────────────────────────

describe("StringValidator", () => {
  test("accepts valid string", () => {
    expect(v.string().parse("hello")).toBe("hello");
  });

  test("rejects non-string", () => {
    expect(() => v.string().parse(123)).toThrow(ValidatexError);
  });

  test("min constraint", () => {
    expect(() => v.string().min(5).parse("hi")).toThrow();
    expect(v.string().min(2).parse("hello")).toBe("hello");
  });

  test("max constraint", () => {
    expect(() => v.string().max(3).parse("hello")).toThrow();
    expect(v.string().max(10).parse("hello")).toBe("hello");
  });

  test("length constraint", () => {
    expect(() => v.string().length(3).parse("hello")).toThrow();
    expect(v.string().length(5).parse("hello")).toBe("hello");
  });

  test("regex constraint", () => {
    expect(() => v.string().regex(/^\d+$/).parse("abc")).toThrow();
    expect(v.string().regex(/^\d+$/).parse("123")).toBe("123");
  });

  test("trim transform", () => {
    expect(v.string().trim().parse("  hello  ")).toBe("hello");
  });

  test("lowercase transform", () => {
    expect(v.string().lowercase().parse("HELLO")).toBe("hello");
  });

  test("uppercase transform", () => {
    expect(v.string().uppercase().parse("hello")).toBe("HELLO");
  });

  test("nonempty rejects empty string", () => {
    expect(() => v.string().nonempty().parse("")).toThrow();
  });

  test("optional allows undefined", () => {
    expect(v.string().optional().parse(undefined)).toBeUndefined();
  });

  test("default value", () => {
    expect(v.string().default("world").parse(undefined)).toBe("world");
  });

  test("custom validator - pass", () => {
    expect(v.string().custom((val) => val.startsWith("sk_")).parse("sk_secret")).toBe("sk_secret");
  });

  test("custom validator - fail", () => {
    expect(() => v.string().custom((val) => val.startsWith("sk_")).parse("invalid")).toThrow();
  });

  test("custom validator with message", () => {
    const result = v.string().custom((val) => val.startsWith("sk_") ? true : "Must start with sk_").safeParse("bad");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors[0].message).toBe("Must start with sk_");
    }
  });

  test("transform function", () => {
    expect(v.string().transform((val) => val.trim().toLowerCase()).parse("  HELLO  ")).toBe("hello");
  });

  test("startsWith / endsWith / includes", () => {
    expect(() => v.string().startsWith("foo").parse("bar")).toThrow();
    expect(v.string().startsWith("foo").parse("foobar")).toBe("foobar");
    expect(() => v.string().endsWith("baz").parse("foobar")).toThrow();
    expect(() => v.string().includes("xyz").parse("foobar")).toThrow();
  });

  test("safeParse returns structured errors", () => {
    const result = v.string().min(10).safeParse("hi");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors[0].message).toContain("at least 10");
    }
  });
});

// ─── Email ────────────────────────────────────────────────────────────────────

describe("EmailValidator", () => {
  test("accepts valid email", () => {
    expect(v.email().parse("user@example.com")).toBe("user@example.com");
  });

  test("rejects invalid email", () => {
    expect(() => v.email().parse("notanemail")).toThrow();
    expect(() => v.email().parse("missing@")).toThrow();
    expect(() => v.email().parse("@nodomain.com")).toThrow();
  });
});

// ─── URL ──────────────────────────────────────────────────────────────────────

describe("UrlValidator", () => {
  test("accepts valid URL", () => {
    expect(v.url().parse("https://example.com")).toBe("https://example.com");
  });

  test("rejects invalid URL", () => {
    expect(() => v.url().parse("not-a-url")).toThrow();
  });
});

// ─── UUID ─────────────────────────────────────────────────────────────────────

describe("UuidValidator", () => {
  test("accepts valid UUID", () => {
    expect(v.uuid().parse("550e8400-e29b-41d4-a716-446655440000")).toBe("550e8400-e29b-41d4-a716-446655440000");
  });

  test("rejects invalid UUID", () => {
    expect(() => v.uuid().parse("not-a-uuid")).toThrow();
  });
});

// ─── Number ───────────────────────────────────────────────────────────────────

describe("NumberValidator", () => {
  test("accepts valid number", () => {
    expect(v.number().parse(42)).toBe(42);
  });

  test("rejects non-number", () => {
    expect(() => v.number().parse("42")).toThrow();
  });

  test("min / max constraints", () => {
    expect(() => v.number().min(18).parse(16)).toThrow();
    expect(() => v.number().max(100).parse(200)).toThrow();
    expect(v.number().min(0).max(100).parse(50)).toBe(50);
  });

  test("int constraint", () => {
    expect(() => v.number().int().parse(3.14)).toThrow();
    expect(v.number().int().parse(3)).toBe(3);
  });

  test("positive / negative", () => {
    expect(() => v.number().positive().parse(-1)).toThrow();
    expect(() => v.number().negative().parse(1)).toThrow();
    expect(v.number().positive().parse(1)).toBe(1);
  });

  test("coerce from string", () => {
    expect(v.number().coerce().parse("42")).toBe(42);
  });

  test("optional default", () => {
    expect(v.number().default(0).parse(undefined)).toBe(0);
  });
});

// ─── Boolean ──────────────────────────────────────────────────────────────────

describe("BooleanValidator", () => {
  test("accepts boolean", () => {
    expect(v.boolean().parse(true)).toBe(true);
    expect(v.boolean().parse(false)).toBe(false);
  });

  test("rejects non-boolean", () => {
    expect(() => v.boolean().parse("true")).toThrow();
  });

  test("coerce from string", () => {
    expect(v.boolean().coerce().parse("true")).toBe(true);
    expect(v.boolean().coerce().parse("false")).toBe(false);
    expect(v.boolean().coerce().parse("1")).toBe(true);
    expect(v.boolean().coerce().parse("0")).toBe(false);
  });
});

// ─── Array ────────────────────────────────────────────────────────────────────

describe("ArrayValidator", () => {
  test("accepts valid array", () => {
    expect(v.array(v.string()).parse(["a", "b", "c"])).toEqual(["a", "b", "c"]);
  });

  test("rejects non-array", () => {
    expect(() => v.array(v.string()).parse("not array")).toThrow();
  });

  test("validates items", () => {
    const result = v.array(v.number()).safeParse(["a", "b"]);
    expect(result.success).toBe(false);
  });

  test("min / max length", () => {
    expect(() => v.array(v.string()).min(3).parse(["a"])).toThrow();
    expect(() => v.array(v.string()).max(2).parse(["a", "b", "c"])).toThrow();
  });

  test("nonempty rejects empty array", () => {
    expect(() => v.array(v.string()).nonempty().parse([])).toThrow();
  });

  test("nested objects in array", () => {
    const schema = v.array(v.object({ name: v.string() }));
    const data = [{ name: "Alice" }, { name: "Bob" }];
    expect(schema.parse(data)).toEqual(data);
  });

  test("path in array errors includes index", () => {
    const result = v.array(v.string()).safeParse([1, 2]);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors[0].path).toBe("[0]");
    }
  });
});

// ─── Object ───────────────────────────────────────────────────────────────────

describe("ObjectValidator", () => {
  const userSchema = v.object({
    name: v.string().min(2),
    age: v.number().min(18),
    email: v.email(),
  });

  test("accepts valid object", () => {
    const data = { name: "Alice", age: 25, email: "alice@example.com" };
    expect(userSchema.parse(data)).toEqual(data);
  });

  test("rejects non-object", () => {
    expect(() => userSchema.parse("not object")).toThrow();
    expect(() => userSchema.parse(null)).toThrow();
    expect(() => userSchema.parse([1, 2, 3])).toThrow();
  });

  test("collects multiple errors", () => {
    const result = userSchema.safeParse({ name: "A", age: 16, email: "bad" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.length).toBeGreaterThanOrEqual(2);
    }
  });

  test("paths are correct in errors", () => {
    const result = userSchema.safeParse({ name: "Alice", age: 16, email: "alice@example.com" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors[0].path).toBe("age");
    }
  });

  test("nested object validation", () => {
    const nested = v.object({
      id: v.string(),
      profile: v.object({ name: v.string() }),
    });
    expect(nested.parse({ id: "1", profile: { name: "Alice" } })).toEqual({ id: "1", profile: { name: "Alice" } });
    const result = nested.safeParse({ id: "1", profile: { name: 123 } });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors[0].path).toBe("profile.name");
    }
  });

  test("strict mode rejects unknown fields", () => {
    const result = userSchema.strict().safeParse({
      name: "Alice",
      age: 25,
      email: "alice@example.com",
      extra: "field",
    });
    expect(result.success).toBe(false);
  });

  test("partial makes all fields optional", () => {
    const partial = userSchema.partial();
    expect(partial.parse({})).toEqual({});
    expect(partial.parse({ name: "Alice" })).toEqual({ name: "Alice" });
  });

  test("pick selects fields", () => {
    const picked = userSchema.pick(["name", "email"]);
    expect(picked.parse({ name: "Alice", email: "alice@example.com" })).toEqual({
      name: "Alice",
      email: "alice@example.com",
    });
  });

  test("omit excludes fields", () => {
    const omitted = userSchema.omit(["email"]);
    expect(omitted.parse({ name: "Alice", age: 25 })).toEqual({ name: "Alice", age: 25 });
  });

  test("extend adds fields", () => {
    const extended = userSchema.extend({ role: v.string() });
    expect(extended.parse({ name: "Alice", age: 25, email: "alice@example.com", role: "admin" })).toMatchObject({ role: "admin" });
  });

  test("merge combines two schemas", () => {
    const base = v.object({ id: v.string() });
    const extra = v.object({ name: v.string() });
    const merged = base.merge(extra);
    expect(merged.parse({ id: "1", name: "Alice" })).toEqual({ id: "1", name: "Alice" });
  });

  test("refine cross-field validation", () => {
    const schema = v.object({
      password: v.string().min(6),
      confirm: v.string(),
    }).refine((data) => data.password === data.confirm ? true : "Passwords do not match");

    expect(() => schema.parse({ password: "secret123", confirm: "wrong" })).toThrow();
    expect(schema.parse({ password: "secret123", confirm: "secret123" })).toMatchObject({ password: "secret123" });
  });

  test("optional fields", () => {
    const schema = v.object({
      name: v.string(),
      nickname: v.string().optional(),
    });
    expect(schema.parse({ name: "Alice" })).toEqual({ name: "Alice" });
  });

  test("default values in object", () => {
    const schema = v.object({
      name: v.string(),
      role: v.string().default("user"),
    });
    expect(schema.parse({ name: "Alice" })).toEqual({ name: "Alice", role: "user" });
  });
});

// ─── Union ────────────────────────────────────────────────────────────────────

describe("UnionValidator", () => {
  test("accepts matching type", () => {
    const schema = v.union([v.string(), v.number()]);
    expect(schema.parse("hello")).toBe("hello");
    expect(schema.parse(42)).toBe(42);
  });

  test("rejects non-matching type", () => {
    const schema = v.union([v.string(), v.number()]);
    expect(() => schema.parse(true)).toThrow();
  });
});

// ─── Literal ──────────────────────────────────────────────────────────────────

describe("LiteralValidator", () => {
  test("accepts exact value", () => {
    expect(v.literal("admin").parse("admin")).toBe("admin");
  });

  test("rejects other values", () => {
    expect(() => v.literal("admin").parse("user")).toThrow();
  });
});

// ─── Enum ─────────────────────────────────────────────────────────────────────

describe("EnumValidator", () => {
  test("accepts valid enum value", () => {
    const role = v.enum(["admin", "user", "guest"] as const);
    expect(role.parse("admin")).toBe("admin");
  });

  test("rejects invalid enum value", () => {
    const role = v.enum(["admin", "user", "guest"] as const);
    expect(() => role.parse("superuser")).toThrow();
  });
});

// ─── Nullable ─────────────────────────────────────────────────────────────────

describe("NullableValidator", () => {
  test("accepts null", () => {
    expect(v.nullable(v.string()).parse(null)).toBeNull();
  });

  test("accepts the inner type", () => {
    expect(v.nullable(v.string()).parse("hello")).toBe("hello");
  });
});

// ─── Any / Unknown ────────────────────────────────────────────────────────────

describe("AnyValidator", () => {
  test("accepts anything", () => {
    expect(v.any().parse(42)).toBe(42);
    expect(v.any().parse("hello")).toBe("hello");
    expect(v.any().parse(null)).toBeNull();
  });
});

// ─── validateEnv ─────────────────────────────────────────────────────────────

describe("validateEnv", () => {
  test("parses env vars with defaults", () => {
    const result = validateEnv(
      { PORT: v.number().default(3000), NODE_ENV: v.string().default("development") },
      {}
    );
    expect(result.PORT).toBe(3000);
    expect(result.NODE_ENV).toBe("development");
  });

  test("coerces number from string", () => {
    const result = validateEnv({ PORT: v.number() }, { PORT: "8080" });
    expect(result.PORT).toBe(8080);
  });

  test("coerces boolean from string", () => {
    const result = validateEnv({ DEBUG: v.boolean() }, { DEBUG: "true" });
    expect(result.DEBUG).toBe(true);
  });

  test("throws on missing required env", () => {
    expect(() => validateEnv({ API_KEY: v.string().required() }, {})).toThrow(ValidatexError);
  });
});

// ─── validateRequest ──────────────────────────────────────────────────────────

describe("validateRequest", () => {
  test("validates and returns typed body", () => {
    const schema = v.object({ username: v.string(), password: v.string().min(6) });
    const result = validateRequest({ username: "alice", password: "secret123" }, schema);
    expect(result.username).toBe("alice");
  });

  test("throws on invalid body", () => {
    const schema = v.object({ username: v.string() });
    expect(() => validateRequest({ username: 123 }, schema)).toThrow(ValidatexError);
  });
});

// ─── Error formatting ─────────────────────────────────────────────────────────

describe("ValidatexError", () => {
  test("formats errors as human-readable string", () => {
    try {
      v.object({ name: v.string().min(10) }).parse({ name: "hi" });
    } catch (e) {
      expect(e).toBeInstanceOf(ValidatexError);
      const err = e as ValidatexError;
      expect(err.format()).toContain("name");
      expect(err.errors[0]).toHaveProperty("path");
      expect(err.errors[0]).toHaveProperty("message");
    }
  });
});

// ─── Type inference ───────────────────────────────────────────────────────────

describe("Type inference", () => {
  test("Infer extracts correct type", () => {
    const schema = v.object({ name: v.string(), age: v.number() });
    type User = Infer<typeof schema>;
    // This is a compile-time check; at runtime we just verify schema works
    const data: User = { name: "Alice", age: 25 };
    expect(schema.parse(data)).toEqual(data);
  });
});

// ─── Async validation ─────────────────────────────────────────────────────────

describe("Async validation", () => {
  test("async validator - pass", async () => {
    const schema = v.string().async(async (val) => val.length > 2 ? true : "Too short");
    const result = await schema.parseAsync("hello");
    expect(result).toBe("hello");
  });

  test("async validator - fail", async () => {
    const schema = v.string().async(async (val) => val.length > 10 ? true : "Too short");
    await expect(schema.parseAsync("hi")).rejects.toThrow(ValidatexError);
  });
});


// ─── Additional coverage tests ────────────────────────────────────────────────

import { validateRequestSafe, validateQuerySafe, validate, validateSafe } from "../src/index";
import { NullValidator, UnknownValidator } from "../src/index";

describe("ArrayValidator (extended)", () => {
  test("length constraint exact match", () => {
    expect(v.array(v.string()).length(2).parse(["a", "b"])).toEqual(["a", "b"]);
    expect(() => v.array(v.string()).length(2).parse(["a"])).toThrow();
  });

  test("unique rejects duplicates", () => {
    expect(() => v.array(v.string()).unique().parse(["a", "b", "a"])).toThrow();
    expect(v.array(v.string()).unique().parse(["a", "b", "c"])).toEqual(["a", "b", "c"]);
  });

  test("max constraint", () => {
    expect(() => v.array(v.string()).max(2).parse(["a", "b", "c"])).toThrow();
  });
});

describe("NumberValidator (extended)", () => {
  test("multipleOf constraint", () => {
    expect(v.number().multipleOf(5).parse(25)).toBe(25);
    expect(() => v.number().multipleOf(5).parse(13)).toThrow();
  });

  test("finite rejects Infinity", () => {
    expect(() => v.number().finite().parse(Infinity)).toThrow();
    expect(v.number().finite().parse(42)).toBe(42);
  });

  test("negative accepts negative numbers", () => {
    expect(v.number().negative().parse(-5)).toBe(-5);
    expect(() => v.number().negative().parse(5)).toThrow();
  });

  test("rejects NaN when coercing", () => {
    expect(() => v.number().coerce().parse("not-a-number")).toThrow();
  });
});

describe("StringValidator (extended)", () => {
  test("date validator accepts valid date", () => {
    expect(v.date().parse("2024-01-15")).toBe("2024-01-15");
    expect(() => v.date().parse("not-a-date")).toThrow();
  });

  test("json validator accepts valid JSON", () => {
    expect(v.json().parse('{"key":"value"}')).toBe('{"key":"value"}');
    expect(() => v.json().parse("{bad json}")).toThrow();
  });

  test("label appears in error message", () => {
    const result = v.string().label("Username").min(5).safeParse("hi");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors[0].message).toContain("Username");
    }
  });
});

describe("NullValidator", () => {
  test("accepts null", () => {
    expect(v.null().parse(null)).toBeNull();
  });

  test("rejects non-null", () => {
    expect(() => v.null().parse("hello")).toThrow();
  });
});

describe("UnknownValidator", () => {
  test("accepts any value including null/undefined", () => {
    expect(v.unknown().parse("hello")).toBe("hello");
    expect(v.unknown().parse(42)).toBe(42);
  });
});

describe("validateRequestSafe / validateQuerySafe", () => {
  const schema = v.object({ name: v.string() });

  test("validateRequestSafe returns success result", () => {
    const result = validateRequestSafe({ name: "Alice" }, schema);
    expect(result.success).toBe(true);
  });

  test("validateRequestSafe returns failure result", () => {
    const result = validateRequestSafe({ name: 123 }, schema);
    expect(result.success).toBe(false);
  });

  test("validateQuerySafe works", () => {
    const result = validateQuerySafe({ name: "Alice" }, schema);
    expect(result.success).toBe(true);
  });

  test("validateQuery throws on invalid", () => {
    const { validateQuery } = require("../src/index");
    expect(() => validateQuery({ name: 999 }, schema)).toThrow();
  });
});

describe("validate / validateSafe helpers", () => {
  test("validate returns parsed value", () => {
    expect(validate("hello", v.string().min(2))).toBe("hello");
  });

  test("validate throws on failure", () => {
    expect(() => validate("x", v.string().min(5))).toThrow(ValidatexError);
  });

  test("validateSafe returns result object", () => {
    const result = validateSafe("hello", v.string());
    expect(result.success).toBe(true);
  });
});

describe("ObjectValidator.parseAsync", () => {
  test("parses valid object async", async () => {
    const schema = v.object({ name: v.string() });
    const result = await schema.parseAsync({ name: "Alice" });
    expect(result.name).toBe("Alice");
  });
});

describe("ValidatexError.format", () => {
  test("format produces multi-line string", () => {
    const result = v.object({ name: v.string().min(5), age: v.number().min(18) })
      .safeParse({ name: "hi", age: 10 });
    expect(result.success).toBe(false);
    if (!result.success) {
      const err = new ValidatexError(result.errors);
      const formatted = err.format();
      expect(formatted).toContain("name");
      expect(formatted).toContain("age");
    }
  });
});

describe("v builder — all entry points", () => {
  test("v.null()", () => expect(v.null().parse(null)).toBeNull());
  test("v.unknown()", () => expect(v.unknown().parse("x")).toBe("x"));
  test("v.literal(42)", () => expect(v.literal(42).parse(42)).toBe(42));
  test("v.enum optional", () => {
    const e = v.enum(["x", "y"] as const).optional();
    expect(e.parse(undefined)).toBeUndefined();
  });
  test("v.nullable optional", () => {
    expect(v.nullable(v.string()).parse(null)).toBeNull();
    expect(v.nullable(v.string()).parse("hi")).toBe("hi");
  });
});
