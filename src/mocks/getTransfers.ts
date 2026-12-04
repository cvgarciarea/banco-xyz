import type { ErrorResponse } from "@/typedefs/http";
import { HttpResponse, type DefaultBodyType, type StrictRequest } from "msw";
import { getUserFromHeader } from "./getUserFromHeader";
import { transfers, type Transfer } from "./transfers";

export type GetTransfersSuccessResponse = Omit<Transfer, "recipientDocument">[];

export async function mockGetTransfers({
  request,
}: {
  request: StrictRequest<DefaultBodyType>;
}): Promise<HttpResponse<GetTransfersSuccessResponse | ErrorResponse>> {
  const user = getUserFromHeader(request.headers);

  if (!user) {
    return HttpResponse.json({ message: "Unauthorized: Invalid token" }, { status: 401 });
  }

  const userTransfers: GetTransfersSuccessResponse = transfers
    .filter(transfer => transfer.payeer.document === user.profile.document)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(transfer => ({
      id: transfer.id,
      value: transfer.value,
      date: transfer.date,
      currency: transfer.currency,
      payeer: {
        document: transfer.payeer.document,
        name: transfer.payeer.name,
      },
    }));

  return HttpResponse.json(userTransfers, { status: 200 });
}
