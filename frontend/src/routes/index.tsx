import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { DashboardPage } from '../pages/DashboardPage';
import { RolesPage } from '../pages/RolesPage';
import { CreateRolePage } from '../pages/CreateRolePage';
import { EditRolePage } from '../pages/EditRolePage';
import { UsersPage } from '../pages/UsersPage';
import { UserPermissionsPage } from '../pages/UserPermissionsPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="roles" element={<RolesPage />} />
        <Route path="roles/new" element={<CreateRolePage />} />
        <Route path="roles/:roleId/edit" element={<EditRolePage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="users/:userId/permissions" element={<UserPermissionsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
