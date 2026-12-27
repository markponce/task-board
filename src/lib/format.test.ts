import { describe, expect, it } from "vitest";
import { slugify } from "./format";

describe("slugify", () => {
  it("should format Buy Milk! to buy-milk", () => {
    const slug = slugify("Buy Milk!");
    expect(slug).toBe("buy-milk");
  });

  it('should format "!@$%#%^&*()_+_)(*&^%Buy Писать !@#$%$^%$&$#@ Milk!@#!@#@!+_)(*&^%$#@" to buy-milk', () => {
    const slug = slugify(
      "!@$%#%^&*()_+_)(*&^%Buy Писать !@#$%$^%$&$#@ Milk!@#!@#@!+_)(*&^%$#@",
    );
    expect(slug).toBe("buy-milk");
  });

  it("empty string should return empty string", () => {
    const slug = slugify("");
    expect(slug).toBe("");
  });

  it(`"Buy milk !" should return "buy-milk"`, () => {
    const slug = slugify("Buy milk !");
    expect(slug).toBe("buy-milk");
  });

  it(`"! Buy milk" should return "buy-milk"`, () => {
    const slug = slugify("! Buy milk");
    expect(slug).toBe("buy-milk");
  });

  it(`"Buy@ -- -milk" should return "buy-milk"`, () => {
    const slug = slugify("Buy@ -- -milk");
    expect(slug).toBe("buy-milk");
  });

  it(`"Crème Brûlée" should return "creme-brulee"`, () => {
    const slug = slugify("Crème Brûlée");
    expect(slug).toBe("creme-brulee");
  });
});
