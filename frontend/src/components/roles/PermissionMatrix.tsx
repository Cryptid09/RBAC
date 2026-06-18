import React from 'react';
import type { PermissionMatrix as IPermissionMatrix } from '../../types/permission.types';

interface MatrixProps {
  matrix: IPermissionMatrix;
  selected: string[];
  onChange: (selected: string[]) => void;
}

export function PermissionMatrix({ matrix, selected, onChange }: MatrixProps) {
  const togglePermission = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter(p => p !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  return (
    <div className="border rounded-md divide-y">
      {Object.entries(matrix).map(([resource, actions]) => (
        <div key={resource} className="p-4 grid grid-cols-4 gap-4 items-center">
          <div className="font-medium text-gray-700 capitalize">{resource}</div>
          <div className="col-span-3 flex flex-wrap gap-4">
            {actions.map(action => {
              const id = `${resource}:${action}`;
              return (
                <label key={id} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selected.includes(id)}
                    onChange={() => togglePermission(id)}
                    className="rounded accent-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm text-gray-600 capitalize">{action.replace('_', ' ')}</span>
                </label>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
