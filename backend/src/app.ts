import express from 'express';
import cors from 'cors';
import { permissionRoutes } from './modules/permissions/permission.routes';
import { roleRoutes } from './modules/roles/role.routes';
import { userRoutes } from './modules/users/user.routes';
import { assignmentRoutes } from './modules/assignments/assignment.routes';
import { permissionResolverRoutes } from './modules/permission-resolver/permission-resolver.routes';
import { errorHandler } from './shared/middleware/error-handler.middleware';
import { notFoundHandler } from './shared/middleware/not-found.middleware';

export const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1/permissions', permissionRoutes);
app.use('/api/v1/roles', roleRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/users/:userId/roles', assignmentRoutes);
app.use('/api/v1/users/:userId/effective-permissions', permissionResolverRoutes);

// Error Handling
app.use(notFoundHandler);
app.use(errorHandler);
