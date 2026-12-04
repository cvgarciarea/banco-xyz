import type { ErrorResponse } from "@/typedefs/http";
import { KNOWN_CURRENCIES } from "@/utils/currency";
import { HttpResponse, type DefaultBodyType, type StrictRequest } from "msw";
import { getUserFromHeader } from "./getUserFromHeader";
import { transfers } from "./transfers";
import { users, type MockUser } from "./users";

export type TransferSuccessResponse = {
  status: "success" | "error";
};

type TransferBody = {
  value: number;
  currency: string;
  recipientDocument: string;
  transferDate: string;
};

function getUserByDocument(document?: string): MockUser | null {
  if (typeof document !== "string") return null;

  return users.find(user => user.profile.document === document) ?? null;
}

export async function mockTransfer({
  request,
}: {
  request: StrictRequest<DefaultBodyType>;
}): Promise<HttpResponse<TransferSuccessResponse | ErrorResponse>> {
  const user = getUserFromHeader(request.headers);

  if (!user) {
    return HttpResponse.json({ message: "Unauthorized: Invalid token" }, { status: 401 });
  }

  const body = (await request.json()) as TransferBody;
  if (!KNOWN_CURRENCIES.includes(body.currency)) {
    return HttpResponse.json({ message: "Unknown currency" }, { status: 400 });
  }

  if (body.value <= 0) {
    return HttpResponse.json({ message: "Tranfer values must be a positive number" }, { status: 400 });
  }

  const recipient = getUserByDocument(body.recipientDocument);

  if (!recipient) {
    return HttpResponse.json({ message: "Recipient user not found" }, { status: 400 });
  }

  if (user.profile.document === recipient.profile.document) {
    return HttpResponse.json({ message: "Can not transfer to the same user" }, { status: 400 });
  }

  // TODO: validate body.transferDate
  // TODO: use body.transferDate

  transfers.push({
    currency: body.currency,
    recipientDocument: body.recipientDocument,
    value: body.value,
    id: `${new Date().getTime()}`,
    date: body.transferDate,
    payeer: {
      document: user.profile.document,
      name: user.profile.name,
    },
  });

  const payeerUserIndex = users.findIndex(_user => _user.profile.id === user.profile.id);
  const recipientUserIndex = users.findIndex(_user => _user.profile.id === recipient.profile.id);

  // TODO: convert between currencies
  users[payeerUserIndex].account.balance -= body.value;
  users[recipientUserIndex].account.balance += body.value;

  return HttpResponse.json({
    status: "success",
  });
}
