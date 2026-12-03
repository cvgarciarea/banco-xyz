import { LoginSuccessResponse } from "@/typedefs/auth";
import type { ErrorResponse } from "@/typedefs/http";
import { HttpResponse, type DefaultBodyType, type StrictRequest } from "msw";
import { users } from "./users";

type LoginBody = {
  username: string;
  password: string;
};

export async function mockLogin({
  request,
}: {
  request: StrictRequest<DefaultBodyType>;
}): Promise<HttpResponse<LoginSuccessResponse | ErrorResponse>> {
  const body = (await request.json()) as LoginBody;

  const user = users.find(user => user.auth.username === body.username && user.auth.password === body.password);

  if (user) {
    const response: LoginSuccessResponse = {
      token: user.auth.token,
      user: {
        id: user.profile.id,
        email: user.profile.email,
        name: user.profile.name,
      },
    };

    return HttpResponse.json(response);
  }

  return HttpResponse.json({ message: "Invalid credentials" }, { status: 401 });
}
