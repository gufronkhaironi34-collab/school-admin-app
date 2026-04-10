export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT'
}

export interface AuthPayload {
  userId: string;
  email: string;
  role: UserRole;
}

export interface JWTToken {
  token: string;
  refreshToken?: string;
}
