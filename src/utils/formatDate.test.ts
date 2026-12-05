import { backendDate, formatDate } from "./formatDate";

describe("formatDate", () => {
  test("formats a YYYY-MM-DD string as DD/MM/YYYY and pads single digits", () => {
    expect(formatDate("2026-3-7")).toBe("07/03/2026");
    expect(formatDate("2026-12-25")).toBe("25/12/2026");
  });

  test("formats a Date using the local calendar day", () => {
    expect(formatDate(new Date(2026, 0, 5))).toBe("05/01/2026");
  });
});

describe("backendDate", () => {
  test("formats a DD/MM/YYYY string and a Date as YYYY-MM-DD", () => {
    expect(backendDate("5/1/2026")).toBe("2026-01-05");
    expect(backendDate(new Date(2026, 10, 9))).toBe("2026-11-09");
  });
});
