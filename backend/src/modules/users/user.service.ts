import { UserRepository } from './user.repository';
import { User } from './user.types';
import { UserNotFoundError } from '../../shared/errors';

export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  getUsers(): User[] {
    return this.userRepository.findAll();
  }

  getUser(id: string): User {
    const user = this.userRepository.findById(id);
    if (!user) {
      throw new UserNotFoundError();
    }
    return user;
  }
}
