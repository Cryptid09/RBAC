import { RoleRepository } from './role.repository';
import { PermissionService } from '../permissions/permission.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Role } from './role.types';
import { generateId } from '../../shared/utils/id-generator';
import { DuplicateRoleNameError, InvalidPermissionError, RoleNotFoundError } from '../../shared/errors';

export class RoleService {
  constructor(
    private readonly roleRepository: RoleRepository,
    private readonly permissionService: PermissionService
  ) {}

  getRoles(): Role[] {
    return this.roleRepository.findAll();
  }

  getRole(id: string): Role {
    const role = this.roleRepository.findById(id);
    if (!role) {
      throw new RoleNotFoundError();
    }
    return role;
  }

  createRole(dto: CreateRoleDto): Role {
    if (this.roleRepository.findByName(dto.name)) {
      throw new DuplicateRoleNameError();
    }

    if (!this.permissionService.validatePermissions(dto.permissionIds)) {
      throw new InvalidPermissionError();
    }

    const uniquePermissions = Array.from(new Set(dto.permissionIds));

    const role: Role = {
      id: generateId('role_'),
      name: dto.name,
      description: dto.description,
      permissionIds: uniquePermissions,
      isSystem: false,
    };

    this.roleRepository.save(role);
    return role;
  }

  updateRole(id: string, dto: UpdateRoleDto): Role {
    const existingRole = this.roleRepository.findById(id);
    if (!existingRole) {
      throw new RoleNotFoundError();
    }

    const roleWithSameName = this.roleRepository.findByName(dto.name);
    if (roleWithSameName && roleWithSameName.id !== id) {
      throw new DuplicateRoleNameError();
    }

    if (!this.permissionService.validatePermissions(dto.permissionIds)) {
      throw new InvalidPermissionError();
    }

    const uniquePermissions = Array.from(new Set(dto.permissionIds));

    const updatedRole: Role = {
      ...existingRole,
      name: dto.name,
      description: dto.description,
      permissionIds: uniquePermissions,
    };

    this.roleRepository.save(updatedRole);
    return updatedRole;
  }
}
