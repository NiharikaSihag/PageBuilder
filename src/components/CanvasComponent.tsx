import React, { useState, useRef } from 'react';
import { useDrag } from 'react-dnd';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { usePageBuilder } from '../context/PageBuilderContext';
import { ComponentData } from '../context/PageBuilderContext';

interface CanvasComponentProps {
  component: ComponentData;
}

export const CanvasComponent: React.FC<CanvasComponentProps> = ({ component }) => {
  const { updateComponent, selectComponent, selectedComponent, isPreviewMode } = usePageBuilder();
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [{ isDragging }, drag] = useDrag({
    type: 'canvas-component',
    item: { id: component.id },
    canDrag: !isPreviewMode,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const handleClick = () => {
    if (!isPreviewMode) {
      selectComponent(component.id);
      if (component.type === 'text') {
        setIsEditing(true);
      }
    }
  };

  const handleTextChange = (value: string) => {
    updateComponent(component.id, { content: value });
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      updateComponent(component.id, { content: url, imageUrl: url });
    }
  };

  const renderComponent = () => {
    const isSelected = selectedComponent === component.id && !isPreviewMode;
    
    const baseStyles: React.CSSProperties = {
      fontSize: component.styles.fontSize,
      fontWeight: component.styles.fontWeight,
      fontStyle: component.styles.fontStyle,
      textAlign: component.styles.textAlign,
      color: component.styles.color,
    };

    switch (component.type) {
      case 'text':
        if (isEditing && !isPreviewMode) {
          return (
            <div style={baseStyles}>
              <ReactQuill
                value={component.content}
                onChange={handleTextChange}
                onBlur={() => setIsEditing(false)}
                modules={{ toolbar: false }}
                theme="snow"
                placeholder="Type your text here..."
              />
            </div>
          );
        }
        return (
          <div
            style={baseStyles}
            className="min-h-[40px] min-w-[80px] p-2 cursor-text"
            dangerouslySetInnerHTML={{ __html: component.content }}
          />
        );

      case 'image':
        return (
          <div className="relative">
            <img
              src={component.imageUrl || component.content}
              alt="Canvas image"
              className="max-w-full h-auto rounded cursor-pointer"
              onClick={() => !isPreviewMode && fileInputRef.current?.click()}
              style={{ minWidth: '100px', minHeight: '80px' }}
            />
            {!isPreviewMode && (
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            )}
          </div>
        );

      case 'button':
        return (
          <button
            className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
            style={baseStyles}
          >
            {component.content}
          </button>
        );

      default:
        return null;
    }
  };

  return (
    <div
      ref={drag}
      className={`canvas-component absolute ${
        selectedComponent === component.id && !isPreviewMode ? 'selected' : ''
      } ${isPreviewMode ? 'preview-mode' : ''} ${isDragging ? 'opacity-50' : ''}`}
      style={{
        left: component.position.x,
        top: component.position.y,
        cursor: isPreviewMode ? 'default' : 'move',
      }}
      onClick={handleClick}
    >
      {renderComponent()}
    </div>
  );
};