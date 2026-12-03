import type { ErrorResponse } from "@/typedefs/http";
import { HttpResponse, type DefaultBodyType, type StrictRequest } from "msw";
import { getUserFromHeader } from "./getUserFromHeader";

export type GetBalanceSuccessResponse = {
  currency: string;
  accountBalance: number;
};

export async function mockGetBalance({
  request,
}: {
  request: StrictRequest<DefaultBodyType>;
}): Promise<HttpResponse<GetBalanceSuccessResponse | ErrorResponse>> {
  const user = getUserFromHeader(request.headers);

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
