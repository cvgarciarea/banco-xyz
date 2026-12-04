import type { Transfer } from "@/mocks/transfers";
import { ErrorResponse } from "@/typedefs/http";
import { delay } from "@/utils/delay";

type GetMyTransfersParams = {
  token: string;
  search?: string;
};

function buildQueryString({ search }: Omit<GetMyTransfersParams, "token">) {
  const params = new URLSearchParams();
  if (search) {
    params.set("search", search);
  }

  return params.toString();
}

export async function getMyTransfers({ token, search }: GetMyTransfersParams): Promise<Transfer[] | ErrorResponse> {
  try {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };

    const queryString = buildQueryString({ search });
    const url = `/transferlist${queryString ? `?${queryString}` : ""}`;

    const options = {
      method: "GET",
      headers,
    };

    const response = await fetch(url, options);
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
