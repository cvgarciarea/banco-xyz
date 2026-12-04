import type { ErrorResponse } from "@/typedefs/http";
import { HttpResponse, type DefaultBodyType, type StrictRequest } from "msw";
import { getUserByDocument } from "./getUserByDocument";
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

  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.toLowerCase();

  const userTransfers: GetTransfersSuccessResponse = transfers
    .filter(
      transfer =>
        transfer.payeer.document === user.profile.document || transfer.recipientDocument === user.profile.document,
    )
    .filter(transfer => (!search ? transfer : transfer.payeer.name.toLowerCase().includes(search)))
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(transfer => {
      const forMe = transfer.recipientDocument === user.profile.document;
      const otherUser = getUserByDocument(transfer.recipientDocument);

      return {
        id: transfer.id,
        value: forMe ? transfer.value : -transfer.value,
        date: transfer.date,
        currency: transfer.currency,
        payeer: {
          document: forMe ? transfer.recipientDocument : user.profile.document,
          name: forMe ? transfer.payeer.name : (otherUser?.profile.name ?? "Usuario desconocido"),
        },
      };
    });

  return HttpResponse.json(userTransfers, { status: 200 });
}
