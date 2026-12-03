import { LoginSuccessResponse } from "@/typedefs/auth";
import type { ErrorResponse } from "@/typedefs/http";
import { HttpResponse, type DefaultBodyType, type StrictRequest } from "msw";
import { users } from "./users";

export async function mockLogin({
  request,
}: {
  request: StrictRequest<DefaultBodyType>;
}): Promise<HttpResponse<LoginSuccessResponse | ErrorResponse>> {
  const body = (await request.json()) as any;

  const user = users.find(user => user.username === body.username && user.password === body.password);

  if (user) {
    const response: LoginSuccessResponse = {
      token: user.token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };

    return HttpResponse.json(response);
  }

  return HttpResponse.json({ message: "Invalid credentials" }, { status: 401 });
}
