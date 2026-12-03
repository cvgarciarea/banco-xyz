import type { ErrorResponse } from "./http";

export type User = {
  id: number;
  name: string;
  email: string;
};

export type LoginSuccessResponse = {
  token: string;
  user: User;
};

export type LoginErrorResponse = ErrorResponse & {
  status: number;
};
