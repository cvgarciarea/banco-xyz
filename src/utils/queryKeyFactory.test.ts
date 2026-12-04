import { balanceKeyFactory, transfersKeyFactory } from "./queryKeyFactory";

describe("balanceKeyFactory", () => {
  test("all", () => {
    expect(balanceKeyFactory.all()).toStrictEqual(["my-balance"]);
  });

  test("with an user id", () => {
    expect(balanceKeyFactory.byUser("123")).toStrictEqual(["my-balance", "123"]);
    expect(balanceKeyFactory.byUser("abc")).toStrictEqual(["my-balance", "abc"]);
  });
});

describe("transfersKeyFactory", () => {
  test("all", () => {
    expect(transfersKeyFactory.all()).toStrictEqual(["my-transfers"]);
  });

  test("with an user id", () => {
    expect(transfersKeyFactory.byUser("123")).toStrictEqual(["my-transfers", "123"]);
    expect(transfersKeyFactory.byUser("abc")).toStrictEqual(["my-transfers", "abc"]);
  });
});
