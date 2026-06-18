export interface User {
  id: string;
  name: string;
  email: string;
  roleIds: string[];
}

export interface EffectivePermissionsResponse {
  userId: string;
  roles: { id: string; name: string }[];
  permissions: string[];
}
