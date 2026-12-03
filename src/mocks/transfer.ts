import type { ErrorResponse } from "@/typedefs/http";
import { HttpResponse, type DefaultBodyType, type StrictRequest } from "msw";
import { getUserFromHeader } from "./getUserFromHeader";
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

function isKnownCurrency(currency: string): boolean {
  return ["UYU", "USD"].includes(currency.toUpperCase());
}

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
  if (!isKnownCurrency(body.currency)) {
    return HttpResponse.json({ message: "Unknown currency" }, { status: 400 });
  }

  if (body.value <= 0) {
    return HttpResponse.json({ message: "Tranfer values must be a positive number" }, { status: 400 });
  }

  const recipient = getUserByDocument(body.recipientDocument);

  if (!recipient) {
    return HttpResponse.json({ message: "Recipient user not found" }, { status: 400 });
  }

  // TODO: validate body.transferDate
  // TODO: use body.transferDate
  // TODO: apply user.account.balance and recipient.account.balance changes

  return HttpResponse.json({
    status: "success",
  });
}
