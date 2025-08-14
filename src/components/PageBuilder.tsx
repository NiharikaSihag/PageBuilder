import React, { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Sidebar } from './Sidebar';
import { Canvas } from './Canvas';
import { TopToolbar } from './TopToolbar';
import { PageBuilderProvider } from '../context/PageBuilderContext';

export const PageBuilder: React.FC = () => {
  return (
    <PageBuilderProvider>
      <DndProvider backend={HTML5Backend}>
        <div className="h-screen flex flex-col bg-background">
          <TopToolbar />
          <div className="flex-1 flex overflow-hidden">
            <Sidebar />
            <Canvas />
          </div>
        </div>
      </DndProvider>
    </PageBuilderProvider>
  );
};