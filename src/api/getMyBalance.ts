import type { GetBalanceSuccessResponse } from "@/typedefs/balance";
import { ErrorResponse } from "@/typedefs/http";
import { delay } from "@/utils/delay";

type GetMyBalanceParams = {
  token: string;
};

export async function getMyBalance({ token }: GetMyBalanceParams): Promise<GetBalanceSuccessResponse | ErrorResponse> {
  try {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };

    const options = {
      method: "GET",
      headers,
    };

    const response = await fetch("/balance", options);
    const data = await response.json();

    await delay(1500);

    if (response.ok) {
      return data as GetBalanceSuccessResponse;
    } else {
      return { message: data.message };
    }
  } catch (error) {
    return { message: "Network error" };
  }
}
