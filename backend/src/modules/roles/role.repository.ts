import { roleStore } from '../../data/stores';
import { Role } from './role.types';

export class RoleRepository {
  findAll(): Role[] {
    return Array.from(roleStore.values());
  }

  findById(id: string): Role | undefined {
    return roleStore.get(id);
  }

  findByName(name: string): Role | undefined {
    return Array.from(roleStore.values()).find(r => r.name.toLowerCase() === name.toLowerCase());
  }

  save(role: Role): void {
    roleStore.set(role.id, role);
  }
}
