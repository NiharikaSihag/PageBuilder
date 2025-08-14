import React from 'react';
import { Type, Image, MousePointer } from 'lucide-react';
import { DraggableComponent } from './DraggableComponent';

export const Sidebar: React.FC = () => {
  const componentTypes = [
    {
      type: 'text' as const,
      label: 'Text',
      icon: Type,
      description: 'Add editable text'
    },
    {
      type: 'image' as const,
      label: 'Image',
      icon: Image,
      description: 'Add an image'
    },
    {
      type: 'button' as const,
      label: 'Button',
      icon: MousePointer,
      description: 'Add a button'
    }
  ];

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border p-4 flex flex-col">
      <h2 className="text-lg font-semibold text-sidebar-foreground mb-4">
        Components
      </h2>
      
      <div className="space-y-3">
        {componentTypes.map((component) => (
          <DraggableComponent
            key={component.type}
            type={component.type}
            label={component.label}
            icon={component.icon}
            description={component.description}
          />
        ))}
      </div>
      
      <div className="mt-8 p-3 bg-primary-muted rounded-lg">
        <h3 className="text-sm font-medium text-foreground mb-2">
          How to use
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Drag components from here to the canvas. Click on components in the canvas to edit them.
        </p>
      </div>
    </div>
  );
};