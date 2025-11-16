import React from 'react';
import Card from './Card';
import ChecklistItem from './ChecklistItem';

interface ChecklistSectionProps {
  title: string;
  items: { id: string; label: string; type: string }[];
  checklistData: Record<string, string>;
  onChecklistChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

const ChecklistSection: React.FC<ChecklistSectionProps> = ({
  title,
  items,
  checklistData,
  onChecklistChange,
}) => {
  return (
    <Card title={title}>
      <div className="space-y-1">
        {items.map((item) => (
          <ChecklistItem
            key={item.id}
            id={item.id}
            label={item.label}
            type={item.type}
            value={checklistData[item.id] || ''}
            onChange={onChecklistChange}
          />
        ))}
      </div>
    </Card>
  );
};

export default ChecklistSection;
