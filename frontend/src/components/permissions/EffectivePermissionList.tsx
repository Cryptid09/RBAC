import React from 'react';
import { PermissionBadge } from './PermissionBadge';

export function EffectivePermissionList({ permissions }: { permissions: string[] }) {
  if (permissions.length === 0) {
    return <p className="text-gray-500 text-sm">No permissions</p>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {permissions.map(p => (
        <PermissionBadge key={p} permission={p} />
      ))}
    </div>
  );
}
