import { http } from "msw";
import { mockLogin } from "./login";

export const handlers = [http.post("*/login", mockLogin)];
