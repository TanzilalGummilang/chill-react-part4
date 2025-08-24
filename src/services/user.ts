import { apiUrl, storage } from "../utils/constants";
import type { FirestoreDocument, FirestoreDocuments } from "./types";

export interface User {
  username: string;
  password: string;
}

export interface StoredUser extends User {
  id: string;
}

export async function retrieveUsers(): Promise<StoredUser[]> {
  try {
    const response = await fetch(`${apiUrl}/users`);
    if (!response.ok) {
      console.error(`Failed to retrieve users: ${response.status} ${response.statusText}`);
      return [];
    }

    const data = await response.json() as FirestoreDocuments;
    if (!data || !data.documents) return [];

    return data.documents
      .map((doc) => {
        const id = doc.name.split("/").pop();
        const username = doc.fields.username.stringValue;
        const password = doc.fields.password.stringValue;
        if (!id || !username || !password) return null;
        return { id, username, password };
      })
      .filter((u): u is StoredUser => u !== null);
  } catch (error) {
    console.error("Error to retrieve users:", error);
    return [];
  }
}

export async function storeUser(user: User): Promise<void> {
  const body = {
    fields: {
      username: { stringValue: user.username },
      password: { stringValue: user.password },
    },
  };

  try {
    await fetch(`${apiUrl}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch (error) {
    console.error("Failed to save user to Firestore:", error);
    return;
  }
}

export async function retrieveCurrentUser(): Promise<StoredUser | null> {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  try {
    const response = await fetch(`${apiUrl}/users/${currentUser.id}`);
    if (!response.ok) {
      console.error(`Failed to retrieve current user: ${response.status} ${response.statusText}`);
      return null;
    }

    const data = await response.json() as FirestoreDocument;
    if (!data) return null;

    return {
      id: data.name.split("/").pop() ?? "",
      username: data.fields.username.stringValue ?? "",
      password: data.fields.password.stringValue ?? ""
    };
  }
  catch (error) {
    console.error("Error to retrieve current user:", error);
    return null;
  }
}

export async function updateCurrentUser(user: StoredUser): Promise<void> {
  const currentUser = getCurrentUser();
  if (!currentUser) return;
  if (currentUser.id !== user.id) return;
  
  const body = {
    fields: {
      username: { stringValue: user.username },
      password: { stringValue: user.password },
    },
  };

  try {
    await fetch(`${apiUrl}/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    alert("Profile berhasil diupdate.");
  } catch (error) {
    console.error("Failed to update current user in Firestore:", error);
    return;
  }
}

export function getCurrentUser(): StoredUser | null {
  const data = storage.getItem("currentUser");
  return data ? JSON.parse(data) : null;
}

export function setCurrentUser(user: StoredUser) {
  storage.setItem("currentUser", JSON.stringify(user));
}
