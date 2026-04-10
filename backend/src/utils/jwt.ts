import jwt from 'jsonwebtoken';
import { AuthPayload, JWTToken } from '../types';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const TOKEN_EXPIRY = '24h';

export const generateTokens = (payload: AuthPayload): JWTToken => {
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
  return { token };
};

export const verifyToken = (token: string): AuthPayload | null => {
  try {
    return jwt.verify(token, JWT_SECRET) as AuthPayload;
  } catch (error) {
    return null;
  }
};
