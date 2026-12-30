import { describe, expect, it } from "vitest";
import { slugify, formatDueDate } from "./format";

describe("slugify", () => {
  it("should format Buy Milk! to buy-milk", () => {
    const slug = slugify("Buy Milk!");
    expect(slug).toBe("buy-milk");
  });

  it("long symbols and non-Latin should return buy-milk", () => {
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

  it(`"買い物" should return ""`, () => {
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

describe("formatDueDate", () => {
  it(`same date should return "Today"`, () => {
    const dueDateWords = formatDueDate(
      new Date(2026, 11, 28),
      new Date(2026, 11, 28),
    );
    expect(dueDateWords).toBe("Today");
  });

  it(`returns "Today" when the times differ on the same day`, () => {
    const dueDateWords = formatDueDate(
      new Date(2026, 11, 28, 16),
      new Date(2026, 11, 28, 9),
    );
    expect(dueDateWords).toBe("Today");
  });

  it(`returns "Tomorrow"`, () => {
    const dueDateWords = formatDueDate(
      new Date(2026, 11, 29),
      new Date(2026, 11, 28),
    );
    expect(dueDateWords).toBe("Tomorrow");
  });

  it(`returns "Tomorrow" when the due time is just after midnight`, () => {
    const dueDateWords = formatDueDate(
      new Date(2026, 11, 29, 0, 30),
      new Date(2026, 11, 28, 23, 30),
    );
    expect(dueDateWords).toBe("Tomorrow");
  });

  it(`returns "In 3 days"`, () => {
    const dueDateWords = formatDueDate(
      new Date(2026, 11, 31),
      new Date(2026, 11, 28),
    );
    expect(dueDateWords).toBe("In 3 days");
  });

  it(`returns "1 day overdue"`, () => {
    const dueDateWords = formatDueDate(
      new Date(2026, 11, 28),
      new Date(2026, 11, 29),
    );
    expect(dueDateWords).toBe("1 day overdue");
  });

  it(`returns "2 days overdue"`, () => {
    const dueDateWords = formatDueDate(
      new Date(2026, 11, 28),
      new Date(2026, 11, 30),
    );
    expect(dueDateWords).toBe("2 days overdue");
  });
});
