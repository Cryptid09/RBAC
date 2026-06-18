import { UserService } from '../users/user.service';
import { RoleService } from '../roles/role.service';
import { UserRepository } from '../users/user.repository';
import { RoleAlreadyAssignedError, RoleNotAssignedError } from '../../shared/errors';

export class AssignmentService {
  constructor(
    private readonly userService: UserService,
    private readonly roleService: RoleService,
    private readonly userRepository: UserRepository
  ) {}

  assignRole(userId: string, roleId: string): void {
    const user = this.userService.getUser(userId);
    this.roleService.getRole(roleId); // throws if not found

    if (user.roleIds.includes(roleId)) {
      throw new RoleAlreadyAssignedError();
    }

    user.roleIds.push(roleId);
    this.userRepository.save(user);
  }

  removeRole(userId: string, roleId: string): void {
    const user = this.userService.getUser(userId);

    const index = user.roleIds.indexOf(roleId);
    if (index === -1) {
      throw new RoleNotAssignedError();
    }

    user.roleIds.splice(index, 1);
    this.userRepository.save(user);
  }
}
