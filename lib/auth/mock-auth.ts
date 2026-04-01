export type MockAdminUser = {
  email: string;
  password: string;
  name: string;
};

export const MOCK_ADMIN_USERS: MockAdminUser[] = [
  { email: "admin@example.com", password: "admin123", name: "Admin User" },
  { email: "staff@example.com", password: "staff123", name: "Staff User" },
];

export const MOCK_AUTH_TOKEN = "mock-admin-session-v1";
