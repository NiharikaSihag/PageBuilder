import React from 'react';
import { useDrag } from 'react-dnd';
import { LucideIcon } from 'lucide-react';

interface DraggableComponentProps {
  type: 'text' | 'image' | 'button';
  label: string;
  icon: LucideIcon;
  description: string;
}

export const DraggableComponent: React.FC<DraggableComponentProps> = ({
  type,
  label,
  icon: Icon,
  description
}) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'component',
    item: { type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={drag}
      className={`component-item p-4 bg-card border border-border rounded-lg cursor-grab hover:border-primary transition-all ${
        isDragging ? 'dragging' : ''
      }`}
    >
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-primary/10 rounded-md">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-medium text-card-foreground">{label}</h3>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  );
};