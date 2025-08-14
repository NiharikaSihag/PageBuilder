import React from 'react';
import { Bold, Italic, Eye, Edit3, Palette } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { usePageBuilder } from '../context/PageBuilderContext';

export const TopToolbar: React.FC = () => {
  const {
    selectedComponent,
    components,
    updateComponent,
    isPreviewMode,
    togglePreviewMode,
    canvasBackground,
    setCanvasBackground
  } = usePageBuilder();

  const selectedComp = components.find(c => c.id === selectedComponent);
  const canEditText = selectedComp?.type === 'text' && !isPreviewMode;

  const handleFontSizeChange = (fontSize: number) => {
    if (selectedComp) {
      updateComponent(selectedComp.id, {
        styles: { ...selectedComp.styles, fontSize }
      });
    }
  };

  const toggleBold = () => {
    if (selectedComp) {
      const newWeight = selectedComp.styles.fontWeight === 'bold' ? 'normal' : 'bold';
      updateComponent(selectedComp.id, {
        styles: { ...selectedComp.styles, fontWeight: newWeight }
      });
    }
  };

  const toggleItalic = () => {
    if (selectedComp) {
      const newStyle = selectedComp.styles.fontStyle === 'italic' ? 'normal' : 'italic';
      updateComponent(selectedComp.id, {
        styles: { ...selectedComp.styles, fontStyle: newStyle }
      });
    }
  };

  const handleBackgroundChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCanvasBackground(event.target.value);
  };

  return (
    <div className="bg-toolbar border-b border-toolbar-border p-3 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <h1 className="text-lg font-semibold text-toolbar-foreground">
          Page Builder
        </h1>
        
        {canEditText && (
          <div className="flex items-center space-x-2 border-l border-toolbar-border pl-4">
            <Button
              variant={selectedComp?.styles.fontWeight === 'bold' ? 'default' : 'outline'}
              size="sm"
              onClick={toggleBold}
            >
              <Bold className="w-4 h-4" />
            </Button>
            
            <Button
              variant={selectedComp?.styles.fontStyle === 'italic' ? 'default' : 'outline'}
              size="sm"
              onClick={toggleItalic}
            >
              <Italic className="w-4 h-4" />
            </Button>
            
            <Input
              type="number"
              value={selectedComp?.styles.fontSize || 16}
              onChange={(e) => handleFontSizeChange(Number(e.target.value))}
              className="w-20"
              min="8"
              max="72"
            />
            <span className="text-sm text-muted-foreground">px</span>
          </div>
        )}
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Palette className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Background:</span>
          <input
            type="color"
            value={canvasBackground}
            onChange={handleBackgroundChange}
            className="w-8 h-8 rounded border border-input cursor-pointer"
          />
        </div>

        <Button
          onClick={togglePreviewMode}
          variant={isPreviewMode ? 'default' : 'outline'}
          className="flex items-center space-x-2"
        >
          {isPreviewMode ? (
            <>
              <Edit3 className="w-4 h-4" />
              <span>Design Mode</span>
            </>
          ) : (
            <>
              <Eye className="w-4 h-4" />
              <span>Preview</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
};