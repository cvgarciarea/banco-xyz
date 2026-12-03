import { LoginErrorResponse, LoginSuccessResponse } from "@/typedefs/auth";
import { http, HttpResponse, type DefaultBodyType, type StrictRequest } from "msw";

const login = async ({
  request,
}: {
  request: StrictRequest<DefaultBodyType>;
}): Promise<HttpResponse<LoginSuccessResponse | Omit<LoginErrorResponse, "status">>> => {
  const body = (await request.json()) as any;

  if (body.username === "test01" && body.password === "123456") {
    const response: LoginSuccessResponse = {
      token: "testing-token-01",
      user: {
        id: 2,
        name: "Testing User 01",
        email: "test01@mail.com",
      },
    };

    return HttpResponse.json(response);
  }

  return HttpResponse.json({ message: "Invalid credentials" }, { status: 401 });
};

export const handlers = [http.post("*/login", login)];
