import type { Transfer } from "@/mocks/transfers";
import { ErrorResponse } from "@/typedefs/http";
import { delay } from "@/utils/delay";

type GetMyTransfersParams = {
  token: string;
};

export async function getMyTransfers({ token }: GetMyTransfersParams): Promise<Transfer[] | ErrorResponse> {
  try {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };

    const options = {
      method: "GET",
      headers,
    };

    const response = await fetch("/transferlist", options);
    const data = await response.json();

    await delay(3000);

    if (response.ok) {
      return data as Transfer[];
    } else {
      return { message: data.message };
    }
  } catch (error) {
    return { message: "Network error" };
  }
}
