import type { Transfer } from "@/mocks/transfers";
import { ErrorResponse } from "@/typedefs/http";
import { delay } from "@/utils/delay";
import { backendDate } from "@/utils/formatDate";

type GetMyTransfersParams = {
  token: string;
  search?: string;
  low?: number | null;
  high?: number | null;
  dateStart?: Date | null;
  dateEnd?: Date | null;
};

function buildQueryString({ search, low, high, dateStart, dateEnd }: Omit<GetMyTransfersParams, "token">) {
  const params = new URLSearchParams();

  if (search) params.set("search", search);
  if (low) params.set("low", low.toString());
  if (high) params.set("high", high.toString());
  if (dateStart) params.set("dateStart", backendDate(dateStart));
  if (dateEnd) params.set("dateEnd", backendDate(dateEnd));

  return params.toString();
}

export async function getMyTransfers({
  token,
  search,
  low,
  high,
  dateStart,
  dateEnd,
}: GetMyTransfersParams): Promise<Transfer[] | ErrorResponse> {
  try {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };

    const queryString = buildQueryString({ search, low, high, dateStart, dateEnd });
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
