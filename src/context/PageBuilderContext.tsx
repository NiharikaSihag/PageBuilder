import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface ComponentData {
  id: string;
  type: 'text' | 'image' | 'button';
  position: { x: number; y: number };
  content: string;
  styles: {
    fontSize?: number;
    fontWeight?: 'normal' | 'bold';
    fontStyle?: 'normal' | 'italic';
    textAlign?: 'left' | 'center' | 'right';
    color?: string;
  };
  imageUrl?: string;
}

interface PageBuilderContextType {
  components: ComponentData[];
  selectedComponent: string | null;
  isPreviewMode: boolean;
  canvasBackground: string;
  addComponent: (component: Omit<ComponentData, 'id'>) => void;
  updateComponent: (id: string, updates: Partial<ComponentData>) => void;
  selectComponent: (id: string | null) => void;
  togglePreviewMode: () => void;
  setCanvasBackground: (color: string) => void;
}

const PageBuilderContext = createContext<PageBuilderContextType | undefined>(undefined);

export const usePageBuilder = () => {
  const context = useContext(PageBuilderContext);
  if (!context) {
    throw new Error('usePageBuilder must be used within a PageBuilderProvider');
  }
  return context;
};

interface PageBuilderProviderProps {
  children: ReactNode;
}

export const PageBuilderProvider: React.FC<PageBuilderProviderProps> = ({ children }) => {
  const [components, setComponents] = useState<ComponentData[]>([]);
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [canvasBackground, setCanvasBackground] = useState('#ffffff');

  const addComponent = (component: Omit<ComponentData, 'id'>) => {
    const newComponent: ComponentData = {
      ...component,
      id: Math.random().toString(36).substr(2, 9),
    };
    setComponents(prev => [...prev, newComponent]);
  };

  const updateComponent = (id: string, updates: Partial<ComponentData>) => {
    setComponents(prev =>
      prev.map(comp => (comp.id === id ? { ...comp, ...updates } : comp))
    );
  };

  const selectComponent = (id: string | null) => {
    if (!isPreviewMode) {
      setSelectedComponent(id);
    }
  };

  const togglePreviewMode = () => {
    setIsPreviewMode(prev => !prev);
    setSelectedComponent(null);
  };

  return (
    <PageBuilderContext.Provider
      value={{
        components,
        selectedComponent,
        isPreviewMode,
        canvasBackground,
        addComponent,
        updateComponent,
        selectComponent,
        togglePreviewMode,
        setCanvasBackground,
      }}
    >
      {children}
    </PageBuilderContext.Provider>
  );
};