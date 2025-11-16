import React from 'react';
import StatusSelect from './StatusSelect';
import ConditionSelect from './ConditionSelect';

interface ChecklistItemProps {
  id: string;
  label: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => void;
}

const ChecklistItem: React.FC<ChecklistItemProps> = ({
  id,
  label,
  type,
  value,
  onChange,
}) => {
  switch (type) {
    case 'status':
      return (
        <StatusSelect
          id={id}
          value={value}
          onChange={onChange}
          label={label}
        />
      );
    case 'condition':
      return (
        <ConditionSelect
          id={id}
          value={value}
          onChange={onChange}
          label={label}
        />
      );
    case 'checkbox':
      return (
        <div className="flex items-center py-3 border-b border-gray-200 last:border-b-0">
          <input
            type="checkbox"
            id={id}
            name={id}
            checked={value === 'true'}
            onChange={(e) => {
              const syntheticEvent = {
                ...e,
                target: {
                  ...e.target,
                  value: e.target.checked ? 'true' : 'false',
                },
              } as React.ChangeEvent<HTMLInputElement>;
              onChange(syntheticEvent);
            }}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
          />
          <label htmlFor={id} className="ml-3 text-sm font-medium text-gray-700">
            {label}
          </label>
        </div>
      );
    default:
      return (
        <StatusSelect
          id={id}
          value={value}
          onChange={onChange}
          label={label}
        />
      );
  }
};

export default ChecklistItem;
