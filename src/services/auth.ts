import { storage } from "../utils/constants";
import { retrieveUsers, setCurrentUser, storeUser, type User } from "./user";

interface Register extends User {
  confirmPassword: string;
}

export async function register(user: Register): Promise<boolean> {
  if (!user.username || !user.password || !user.confirmPassword) return false;
  if (user.password !== user.confirmPassword) return false;

  const storedUsers = await retrieveUsers();

  const userExists = storedUsers.find(u => u.username === user.username);
  if (userExists) return false;

  await storeUser({ username: user.username, password: user.password });
  return true;
}

export async function login(user: User): Promise<boolean> {
  if (!user.username || !user.password) return false;

  const users = await retrieveUsers();
  if (users.length === 0) return false;

  const registeredUser = users.find(u => u.username === user.username && u.password === user.password);
  if (registeredUser) {
    setCurrentUser(registeredUser);
    return true;
  }

  return false;
}

export function logout() {
  storage.removeItem("currentUser");
}
