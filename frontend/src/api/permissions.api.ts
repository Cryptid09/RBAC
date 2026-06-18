import { fetchClient } from './client';
import type { PermissionMatrix } from '../types/permission.types';

export const getPermissions = () => fetchClient<PermissionMatrix>('/permissions');
