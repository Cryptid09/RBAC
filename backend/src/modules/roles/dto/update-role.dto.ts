export interface UpdateRoleDto {
  name: string;
  description?: string;
  permissionIds: string[];
}
