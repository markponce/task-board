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

  it(`"  Buy   milk  " should return "buy-milk"`, () => {
    const slug = slugify("  Buy   milk  ");
    expect(slug).toBe("buy-milk");
  });

  it(`symbols and non-Latin letters should return ""`, () => {
    const slug = slugify("買い物");
    expect(slug).toBe("");
  });

  it(`"Mark's list" should return "marks-list"`, () => {
    const slug = slugify("Mark's list");
    expect(slug).toBe("marks-list");
  });

  it(`"Mark’s list" should return "marks-list"`, () => {
    const slug = slugify("Mark’s list");
    expect(slug).toBe("marks-list");
  });
});
