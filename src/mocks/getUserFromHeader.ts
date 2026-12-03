import { users, type MockUser } from "./users";

const headerPreffix = "Bearer ";

export function getUserFromHeader(headers: Headers): MockUser | null {
  const authHeader = headers.get("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer")) {
    return null;
  }

  const token = authHeader.slice(headerPreffix.length);

  const user = users.find(user => user.auth.token === token);
  return user ?? null;
}
