import React from 'react';

interface ConditionSelectProps {
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  label: string;
}

const ConditionSelect: React.FC<ConditionSelectProps> = ({ id, value, onChange, label }) => {
  const getColorClass = (val: string) => {
    switch (val) {
      case 'bueno':
        return 'bg-green-50 border-green-300';
      case 'regular':
        return 'bg-yellow-50 border-yellow-300';
      case 'malo':
        return 'bg-red-50 border-red-300';
      default:
        return 'bg-white border-gray-300';
    }
  };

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
        className={`border rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm ${getColorClass(value)}`}
      >
        <option value="">Seleccionar</option>
        <option value="bueno">Bueno</option>
        <option value="regular">Regular</option>
        <option value="malo">Malo</option>
      </select>
    </div>
  );
};

export default ConditionSelect;
