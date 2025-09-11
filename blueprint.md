# Clothing Design App Blueprint (Version 2.0)

## 1. Overview

This document outlines the development plan for the Clothing Design App, a powerful and intuitive tool for creating custom apparel. This major update, Version 2.0, completely overhauls the user interface and architecture to deliver a professional-grade design experience inspired by industry-standard software like Adobe Illustrator. The system provides a comprehensive set of drawing, customization, and layout tools, all seamlessly integrated with a Firebase backend for data persistence and future collaboration.

## 2. Architecture

The app is built on a modern, robust technology stack:

*   **Frontend:** React, Vite, TypeScript, Material-UI, Notistack, use-image
*   **Canvas:** Konva.js and React-Konva for a high-performance, object-oriented canvas.
*   **Backend:**
    *   **Firebase Firestore:** Storing design metadata, including object properties, layers, and project information as JSON.
    *   **Firebase Storage:** Hosting user-uploaded images, logos, and fabric textures.

## 3. UI/UX Paradigm: Illustrator-Style Interface

The UI is redesigned to maximize productivity and creativity, organized into three main components:

*   **Main Toolbar (Left):** A vertical toolbar providing quick access to all creation and modification tools.
*   **Properties Panel (Right):** A context-aware panel that displays and allows editing of the properties of the currently selected object(s) (e.g., color, stroke, font, transformations).
*   **Layer Manager (Right, Tabbed):** A panel for managing the layer hierarchy, including creating, deleting, reordering, and toggling visibility of layers.

## 4. Implemented & Planned Features (Version 2.0)

### Core Drawing & Design Tools

*   **Selection Tool:** For selecting, moving, rotating, and scaling objects.
*   **Pen Tool:** For creating freehand, editable vector paths with a thin, precise line.
*   **Brush & Pencil Tool:** For free-form drawing with adjustable thickness, color, and opacity.
*   **Shape Tools:** For creating parametric shapes (rectangles, ellipses, polygons) and pre-defined garment templates (t-shirts, hoodies, pants).
*   **Text Tool:** For adding and editing text with full control over typography (font, size, weight, color).
*   **Gradient & Fill Tool:** For applying solid colors and complex gradients to shapes and text.
*   **Eraser Tool:** For removing parts of drawings or shapes by making them transparent.
*   **Color Picker:** For selecting custom colors for the brush tool.
*   **Dynamic Background Image:** Users can upload a custom background image for their design. This image is saved as part of the design and can be loaded back for further editing.
*   **Brush Size and Opacity Sliders:** For fine-grained control over the drawing tools.

### Clothing-Specific Tools

*   **Fabric & Texture Overlays:** A library of textures (denim, cotton, leather, corduroy, wool, silk, linen, flannel, lace) can be applied to shapes. The properties panel displays a grid of texture thumbnails for easy selection.
*   **Stitching Simulation:** A tool to draw stitch lines with various styles (single, double, zig-zag) on top of garment pieces. The `PropertiesPanel` provides options to control the stitch style, color, and width.
*   **Component Placements:** Draggable UI components for pockets, zippers, buttons, and other apparel hardware.
*   **Print & Logo Uploader:** Allows users to upload images (prints, logos) from their computer, which are then added to the canvas as draggable and resizable objects.

### Advanced Functionality

*   **Multi-Layer Editing:** A complete layering system, allowing for complex compositions and fine-tuned control over the design.
*   **Advanced Transform Tools:** In addition to basic transformations, tools for skewing and flipping objects.
*   **Boolean/Pathfinder Operations:** For combining multiple shapes using union, subtract, and intersect operations.
*   **Color Palette & Swatches:** A dedicated panel for managing color palettes and brand themes.
*   **Set Creator:** A feature for designing and visualizing a full outfit by combining multiple garment designs.
*   **Welcome Snackbar:** A welcome message to greet users and provide a brief introduction to the app.

### Backend & Data

*   **Save to Firebase:** Designs are saved to Firestore, storing all object data, layer information, and transformations in a structured JSON format.
*   **Image Previews:** Generate and save image previews of designs to Firebase Storage for quick reference.
*   **Export Options:** Functionality to export the final design as PNG, JPEG, or SVG files.

## 5. Current Changes (As of last interaction)

*   **Print & Logo Uploader Implementation:**
    *   Confirmed that the existing "Upload" button and `handleImageUpload` function in `Design.tsx` correctly add uploaded images to the canvas as new, draggable objects.
    *   Verified that these images are included in the design's state, making them part of the undo/redo history and ensuring they are saved and loaded correctly with the design.

*   **Component Placements Implementation:**
    *   Created a `componentService.ts` to define and manage available clothing components (pockets, zippers, buttons).
    *   Added a "Component" tool to the `Toolbar` with a `ComponentSubMenu` that allows users to select and place components onto the canvas.
    *   Implemented the logic in `Design.tsx` to handle the placement, rendering, and dragging of components.
    *   Created a new `Component` component to render the selected components as images on the Konva canvas.
    *   Updated the `Design` type in `src/types.ts` to include a `components` array, ensuring that placed components are saved and loaded with the design.

*   **Stitching Simulation Implementation:**
    *   Added a new "Stitch" tool to the `Toolbar` for drawing stitch lines.
    *   Updated the `PropertiesPanel` to include controls for stitch style (single, double, zig-zag), color, and width, which appear when the stitch tool is active.
    *   Implemented the drawing logic for stitches in `Design.tsx` and created a `Stitch` component to render the stitch patterns on the canvas.
    *   The undo/redo functionality has been refactored to manage the entire canvas state, including shapes, texts, images, lines, and stitches, ensuring a more robust and reliable history feature.
    *   Updated the `Design` type in `src/types.ts` to include a `stitches` array, allowing stitch data to be saved and loaded with the rest of the design.

*   **Fabric & Texture Overlays Implementation:**
    *   Expanded the texture library in `src/services/textureService.ts` to include a wider variety of fabrics.
    *   Upgraded the `PropertiesPanel` in `src/components/design/properties/PropertiesPanel.tsx` to display a grid of interactive texture thumbnails, improving the user experience for texture selection.
    *   Updated the `Design.tsx` page to manage the `activeTexture` state and pass it down to the `PropertiesPanel`. The `handleTextureChange` function was also updated to allow for deselecting textures.

*   **Previous Changes:**
    *   **Dynamic Background Image Upload:**
        *   Enhanced the `BackgroundImage` component in `src/pages/Design.tsx` to accept a dynamic `imageUrl` prop.
        *   Added a new "Background" button to the main toolbar, allowing users to upload a custom background image.
        *   The uploaded background image is now saved as part of the design in Firebase Firestore.
        *   The `DesignType` interface in `src/types.ts` has been updated to include an optional `backgroundImage` field.

## 6. Future Development

*   **Real-time Collaboration:** Enable multiple users to work on the same design simultaneously.
*   **3D Garment Previews:** Integrate a 3D viewer to preview designs on a virtual model.
*   **Version History:** Allow users to view and revert to previous versions of their designs.
