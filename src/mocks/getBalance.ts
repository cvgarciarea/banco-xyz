import { HttpResponse, type DefaultBodyType, type StrictRequest } from "msw";
import { users } from "./users";

export type GetBalanceSuccessResponse = {
  currency: string;
  accountBalance: number;
};

export type GetBalanceErrorResponse = {
  message: string;
};

export async function mockGetBalance({
  request,
}: {
  request: StrictRequest<DefaultBodyType>;
}): Promise<HttpResponse<GetBalanceSuccessResponse | GetBalanceErrorResponse>> {
  const authHeader = request.headers.get("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer")) {
    return HttpResponse.json({ message: "Unauthorized: Invalid token" }, { status: 401 });
  }

  const headerPreffix = "Bearer ";
  const token = authHeader.slice(headerPreffix.length);

  const user = users.find(user => user.token === token);

  if (!user) {
    return HttpResponse.json({ message: "Unauthorized: Invalid token" }, { status: 401 });
  }

  return HttpResponse.json(
    {
      currency: user.account.currency,
      accountBalance: user.account.balance,
    },
    { status: 200 },
  );
}
