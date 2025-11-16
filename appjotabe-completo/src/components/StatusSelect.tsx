import React from 'react';

interface StatusSelectProps {
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  label: string;
}

const StatusSelect: React.FC<StatusSelectProps> = ({ id, value, onChange, label }) => {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}
      </label>
      <select
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        className="border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
      >
        <option value="">Sin verificar</option>
        <option value="ok">✓ OK</option>
        <option value="falla">✗ Falla</option>
      </select>
    </div>
  );
};

export default StatusSelect;
