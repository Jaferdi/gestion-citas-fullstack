export interface DecodedJwtToken {
  id: string;
  email: string;
  role: string;
  exp: number;
  iat: number;
  sub?: string;
  [key: string]: unknown;
}
