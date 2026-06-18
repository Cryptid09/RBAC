import { Role } from '../modules/roles/role.types';
import { User } from '../modules/users/user.types';

export const roleStore = new Map<string, Role>();
export const userStore = new Map<string, User>();
