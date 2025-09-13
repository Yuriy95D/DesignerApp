import Konva from 'konva';

declare module 'konva/lib/Node' {
    interface Node {
        isDragging(): boolean;
    }
}

declare module 'konva/lib/types' {
    interface KonvaEventObject {
        target: Konva.Node;
        evt: MouseEvent | TouchEvent;
        currentTarget: Konva.Node;
        cancelBubble: boolean;
        removed: boolean;
        pointerId: number;
        type: string;
        name: string;
        transform: Konva.Transform;
        pointerType: string;
    }
}