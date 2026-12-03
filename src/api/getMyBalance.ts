import type { LoginErrorResponse } from "@/typedefs/auth";
import type { GetBalanceSuccessResponse } from "@/typedefs/balance";
import { ErrorResponse } from "@/typedefs/http";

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

    await new Promise(resolve => setTimeout(resolve, 3000));

    if (response.ok) {
      return data as GetBalanceSuccessResponse;
    } else {
      return { ...data, status: response.status } as LoginErrorResponse;
    }
  } catch (error) {
    return { message: "Network error" };
  }
}
