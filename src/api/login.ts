import type { LoginErrorResponse, LoginSuccessResponse } from "@/typedefs/auth";
import { delay } from "@/utils/delay";

export type LoginParams = {
  email: string;
  password: string;
};

export async function login(params: LoginParams): Promise<LoginErrorResponse | LoginSuccessResponse> {
  try {
    const body = JSON.stringify(params);

    const options = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    };

    const response = await fetch("/login", options);
    const data = await response.json();

    await delay(1000);

    if (response.ok) {
      return data as LoginSuccessResponse;
    } else {
      return { ...data, status: response.status } as LoginErrorResponse;
    }
  } catch (error) {
    return { message: "Network error", status: 0 };
  }
}
