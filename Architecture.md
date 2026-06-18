# Architecture & Domain Model

## Stack Choices

### Frontend
- **React**: Chosen for its robust component model and vast ecosystem, enabling rapid development of the UI interfaces.
- **TypeScript**: Enforces strict typing, significantly reducing runtime errors and improving developer experience, especially when dealing with complex permission structures.
- **Vite**: Used for its extremely fast startup time and Hot Module Replacement (HMR), making the development cycle highly efficient.
- **Tailwind CSS**: A utility-first CSS framework that allows for building a clean SaaS Admin Dashboard directly in markup without context switching.

### Backend
- **Node.js**: Asynchronous, event-driven runtime ideal for scalable API development.
- **Express.js**: Lightweight HTTP framework that provides minimal overhead for defining RESTful routes.
- **TypeScript**: Ensures contracts between layers (Controller -> Service -> Repository) are strictly maintained.
- **Zod**: Declarative schema validation that guarantees data integrity before requests reach the business logic layer.

## Domain Model

### User
A user represents a person accessing the Workbench system. In this implementation, users are read-only and pre-seeded.
- **Attributes**: `id`, `name`, `email`, `roleIds`
- **Relationships**: A user can hold zero or many roles.

### Role
A role is a named collection of permissions.
- **Attributes**: `id`, `name`, `description`, `permissionIds`, `isSystem`
- **Relationships**: A role contains one or many permissions.

### Permission
A permission is a string representing a specific action on a specific resource (e.g., `projects:edit`).
Permissions are statically defined in the Permission Catalog matrix and cannot be created or deleted dynamically.

## Permission Resolution Strategy

The system utilizes a **Union-Based Resolution** strategy to calculate effective permissions.

When a user is assigned multiple roles, their effective permissions are calculated by:
1. Loading all roles assigned to the user.
2. Collecting all `permissionIds` from each role into a single pool.
3. Removing duplicate permissions using a `Set`.
4. Returning the finalized list.

### Example
**Viewer Role**
- `projects:view`
- `tasks:view`

**Contractor Role**
- `tasks:view`
- `tasks:edit`

**Resulting Effective Permissions**
- `projects:view`
- `tasks:view`
- `tasks:edit`

### Reasoning
This strategy was selected because of its:
- **Simplicity**: Union resolution is easy to understand and calculate.
- **Predictability**: There are no complex hierarchical inheritance structures or explicit deny overrides, making it clear to administrators what a user can and cannot do.
- **Industry Familiarity**: This additive permission model is the standard in many modern RBAC implementations (e.g., AWS IAM).
- **Efficient Implementation**: Merging lists of strings in memory is highly performant.
