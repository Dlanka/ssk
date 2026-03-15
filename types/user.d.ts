// types/user.d.ts
/**
 * User type definition
 * Represents a user in the system
 */
export interface User {
  userId: number;
  firstName: string;
  lastName: string;
  username: string;
  profileImagePath: string;
  userType: number;
  countryId: number;
  phoneNumber: string | null;
  twitterId: string | null;
  facebookId: string | null;
  gplusId: string | null;
  website: string | null;
  userSummary: string | null;
}

export interface AuthUser {
  tenantId: number;
  tenantName: string;
  tenantUrl: string;
  userId: number;
  username: string;
  password: string | null;
  lastLoginDate: string | null;
  loginDate: string | null;
  userToken: string | null;
  userType: number;
  userTypeInDB: number;
  profileImagePath: string;
  fullname: string;
  ip: string | null;
  state: number;
  redirectUrl: string | null;
  loginUrl: string | null;
  applicationId: string | null;
  sessionId: string | null;
  accessTokenHCM: string | null;
  accessUrlHCM: string | null;
  accessToken: string | null;
  refreshToken: string | null;
  expiresAt: string | null;
  isOnboardingCompleted: boolean;
  /** Role IDs from SRS (e.g. 1=Super Admin, 2=Org Admin, 3=Instructor, 4=Learner). User can have multiple. */
  roles?: number[];
  /** Flattened permissions (e.g. setup.view, users.edit). From role permission matrix. */
  permissions?: string[];
}

/** Raw API response shape for GET /api/auth/me */
export interface AuthMeResponse {
  success: boolean;
  data: AuthUser;
}
