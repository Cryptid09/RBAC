import { fetchClient } from './client';
import type { Role, CreateRoleDto, UpdateRoleDto } from '../types/role.types';

export const getRoles = () => fetchClient<Role[]>('/roles');
export const getRole = (id: string) => fetchClient<Role>(`/roles/${id}`);
export const createRole = (data: CreateRoleDto) => fetchClient<Role>('/roles', { method: 'POST', body: JSON.stringify(data) });
export const updateRole = (id: string, data: UpdateRoleDto) => fetchClient<Role>(`/roles/${id}`, { method: 'PUT', body: JSON.stringify(data) });
