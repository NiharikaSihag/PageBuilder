# WYSIWYG Web Page Builder

A simple and intuitive drag-and-drop web page builder built with React, featuring real-time editing and preview capabilities.

## Features

- **Drag & Drop Interface**: Intuitive component placement with visual feedback
- **Real-time Editing**: Edit text directly on the canvas with rich text capabilities
- **Component Library**: Text boxes, images, and buttons with customization options
- **Styling Controls**: Font formatting (bold, italic, size) for text elements
- **Canvas Customization**: Change background colors to match your design
- **Preview Mode**: Toggle between design and preview modes
- **Responsive Design**: Clean, modern interface that works on all devices

## Components

### Text Box
- Rich text editing with Quill editor
- Font size, weight, and style controls
- Direct inline editing on canvas
- Customizable alignment and colors

### Image
- Drag and drop image placement
- File upload support
- Automatic image optimization
- Responsive sizing

### Button
- Editable text labels
- Styled with modern design system
- Interactive hover states

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm start
   ```

3. **Open your browser** and navigate to `http://localhost:8080`

## Usage

1. **Add Components**: Drag components from the left sidebar to the canvas
2. **Edit Content**: Click on components to select and edit them
3. **Style Text**: Use the top toolbar to format selected text elements
4. **Customize Canvas**: Change the background color using the color picker
5. **Preview**: Toggle preview mode to see your final design without editing controls

## Technology Stack

- **React 18** with functional components and hooks
- **TypeScript** for type safety
- **React DnD** for drag-and-drop functionality
- **Quill** for rich text editing
- **Tailwind CSS** for styling
- **Lucide React** for icons

## Folder Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── PageBuilder.tsx # Main application component
│   ├── Canvas.tsx      # Drop zone for components
│   ├── Sidebar.tsx     # Component library
│   ├── TopToolbar.tsx  # Styling controls
│   ├── CanvasComponent.tsx # Individual canvas elements
│   └── DraggableComponent.tsx # Draggable sidebar items
├── context/            # React context for state management
│   └── PageBuilderContext.tsx
├── hooks/              # Custom React hooks
└── styles/            # CSS and styling files
```

## Development

The application uses React Context for state management, keeping component positions and properties synchronized across mode toggles. All interactions are client-side only - no backend required.

## Key Features Implementation

- **Drag & Drop**: Implemented using react-dnd with HTML5 backend
- **Text Editing**: Quill editor integrated for rich text functionality
- **State Management**: React Context manages component data and application state
- **Responsive Design**: Tailwind CSS with custom design system
- **Type Safety**: Full TypeScript implementation

Built with ❤️ using modern React patterns and best practices.