import { http } from "msw";
import { mockGetBalance } from "./getBalance";
import { mockLogin } from "./login";
import { mockTransfer } from "./transfer";

export const handlers = [
  http.post("*/login", mockLogin),
  http.get("*/balance", mockGetBalance),
  http.post("*/transfer", mockTransfer),
];
