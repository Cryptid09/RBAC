import { userStore } from './stores';
import { User } from '../modules/users/user.types';

export const SEED_USERS: User[] = [
  {
    id: 'user_sarah',
    name: 'Sarah',
    email: 'sarah@example.com',
    roleIds: ['role_owner']
  },
  {
    id: 'user_alex',
    name: 'Alex',
    email: 'alex@example.com',
    roleIds: ['role_project_manager']
  },
  {
    id: 'user_john',
    name: 'John',
    email: 'john@example.com',
    roleIds: ['role_viewer']
  },
  {
    id: 'user_emma',
    name: 'Emma',
    email: 'emma@example.com',
    roleIds: ['role_viewer', 'role_contractor']
  }
];

export function seedUsers() {
  for (const user of SEED_USERS) {
    userStore.set(user.id, user);
  }
}
