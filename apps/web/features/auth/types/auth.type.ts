export type User = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  isStaff: boolean;
};

export type AuthTokens = {
  access: string;
  refresh: string;
};

export type AuthResponse = {
  user: User;
  tokens: AuthTokens;
};