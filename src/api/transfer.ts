import type { TransferSuccessResponse } from "@/mocks/transfer";
import { ErrorResponse } from "@/typedefs/http";
import { delay } from "@/utils/delay";
import { backendDate } from "@/utils/formatDate";

export type TransferParams = {
  token: string;
  value: number;
  currency: string;
  recipientDocument: string;
  transferDate?: string | null;
};

export async function transfer({ token, ...params }: TransferParams): Promise<ErrorResponse | TransferSuccessResponse> {
  try {
    if (!params.transferDate) {
      // transferencia instantánea, guardar fecha actual
      params.transferDate = backendDate(new Date());
    }

    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };

    const body = JSON.stringify(params);

    const options = {
      method: "POST",
      headers,
      body,
    };

    const response = await fetch("/transfer", options);
    const data = await response.json();

    await delay(1000);

    if (response.ok) {
      return data as TransferSuccessResponse;
    } else {
      return { message: data.message } as ErrorResponse;
    }
  } catch (error) {
    return { message: "Network error" };
  }
}
