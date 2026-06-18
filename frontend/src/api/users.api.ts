import { fetchClient } from './client';
import type { User, EffectivePermissionsResponse } from '../types/user.types';

export const getUsers = () => fetchClient<User[]>('/users');
export const getUser = (id: string) => fetchClient<User>(`/users/${id}`);
export const getEffectivePermissions = (id: string) => fetchClient<EffectivePermissionsResponse>(`/users/${id}/effective-permissions`);
