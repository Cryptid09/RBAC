import { fetchClient } from './client';

export const assignRole = (userId: string, roleId: string) => 
  fetchClient<{ message: string }>(`/users/${userId}/roles`, {
    method: 'POST',
    body: JSON.stringify({ roleId })
  });

export const removeRole = (userId: string, roleId: string) => 
  fetchClient<{ message: string }>(`/users/${userId}/roles/${roleId}`, {
    method: 'DELETE'
  });
