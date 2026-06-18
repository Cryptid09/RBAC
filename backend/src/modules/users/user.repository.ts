import { userStore } from '../../data/stores';
import { User } from './user.types';

export class UserRepository {
  findAll(): User[] {
    return Array.from(userStore.values());
  }

  findById(id: string): User | undefined {
    return userStore.get(id);
  }

  save(user: User): void {
    userStore.set(user.id, user);
  }
}
