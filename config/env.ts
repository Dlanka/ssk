function getRequiredEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const env = {
  apiUrl: getRequiredEnv('NEXT_PUBLIC_API_URL'),
  XTenantGuid: getRequiredEnv('NEXT_PUBLIC_X_TENANT_GUID'),
};
