export interface EffectivePermissionsResponse {
  userId: string;
  roles: { id: string; name: string }[];
  permissions: string[];
}
