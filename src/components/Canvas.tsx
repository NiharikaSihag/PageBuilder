import React from 'react';
import { useDrop } from 'react-dnd';
import { usePageBuilder } from '../context/PageBuilderContext';
import { CanvasComponent } from './CanvasComponent';

export const Canvas: React.FC = () => {
  const { components, addComponent, updateComponent, canvasBackground, isPreviewMode } = usePageBuilder();
  const canvasRef = React.useRef<HTMLDivElement>(null);

  const [{ isOver }, drop] = useDrop({
    accept: ['component', 'canvas-component'],
    drop: (item: { type?: 'text' | 'image' | 'button'; id?: string }, monitor) => {
      if (!monitor.didDrop()) {
        const offset = monitor.getClientOffset();
        const canvasRect = canvasRef.current?.getBoundingClientRect();
        
        if (offset && canvasRect) {
          // Calculate position relative to canvas
          const x = offset.x - canvasRect.left;
          const y = offset.y - canvasRect.top;
          if (item.id) {
            updateComponent(item.id, {
              position: { x, y }
            });
          } 
          else if (item.type) {
            let defaultContent = '';
            switch (item.type) {
              case 'text':
                defaultContent = 'Click to edit text';
                break;
              case 'button':
                defaultContent = 'Button';
                break;
              case 'image':
                defaultContent = 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.istockphoto.com%2Fphotos%2Fbeautiful-scenery&psig=AOvVaw2EuB3HGavCOFVFbxNnm50y&ust=1755232889203000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCJiOhpm-iY8DFQAAAAAdAAAAABAE';
                break;
            }
            
            addComponent({
              type: item.type,
              position: { x, y },
              content: defaultContent,
              styles: {
                fontSize: 16,
                fontWeight: 'normal',
                fontStyle: 'normal',
                textAlign: 'left',
                color: '#000000'
              },
              imageUrl: item.type === 'image' ? defaultContent : undefined
            });
          }
        }
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div className="flex-1 p-6 overflow-auto">
      <div
        ref={(node) => {
          drop(node);
          canvasRef.current = node;
        }}
        className={`drop-zone min-h-full w-full relative rounded-lg p-8 ${
          isOver ? 'drag-over' : ''
        }`}
        style={{ backgroundColor: canvasBackground }}
      >
        {components.length === 0 && !isPreviewMode && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center text-muted-foreground">
              <p className="text-lg mb-2">Drag components here to start building</p>
              <p className="text-sm">Your canvas is ready for creativity</p>
            </div>
          </div>
        )}
        
        {components.map((component) => (
          <CanvasComponent
            key={component.id}
            component={component}
          />
        ))}
      </div>
    </div>
  );
};