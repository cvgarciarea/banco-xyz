import { users, type MockUser } from "./users";

export function getUserByDocument(document?: string): MockUser | null {
  if (typeof document !== "string") return null;

  return users.find(user => user.profile.document === document) ?? null;
}
