import type { LoginErrorResponse, LoginSuccessResponse } from "@/typedefs/auth";

export type LoginParams = {
  username: string;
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

    if (response.ok) {
      return data as LoginSuccessResponse;
    } else {
      return { ...data, status: response.status } as LoginErrorResponse;
    }
  } catch (error) {
    return { message: "Network error", status: 0 };
  }
}
