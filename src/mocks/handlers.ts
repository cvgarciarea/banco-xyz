import { http } from "msw";
import { mockGetBalance } from "./getBalance";
import { mockLogin } from "./login";

export const handlers = [http.post("*/login", mockLogin), http.get("*/balance", mockGetBalance)];
