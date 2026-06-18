export interface Role {
  id: string;
  name: string;
  description?: string;
  permissionIds: string[];
  isSystem: boolean;
}

export interface CreateRoleDto {
  name: string;
  description?: string;
  permissionIds: string[];
}

export interface UpdateRoleDto {
  name: string;
  description?: string;
  permissionIds: string[];
}
