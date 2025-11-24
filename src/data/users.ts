import { User } from "@/types";

export const users: User[] = [
  {
    id: "user-001",
    email: "analyst@example.com",
    name: "Sarah Chen",
    role: "Analyst"
  },
  {
    id: "user-002",
    email: "admin@example.com",
    name: "James Wilson",
    role: "Admin"
  }
];

// Mock credentials for login (password is "password" for demo)
export const mockCredentials = [
  { email: "analyst@example.com", password: "password", userId: "user-001" },
  { email: "admin@example.com", password: "password", userId: "user-002" }
];
