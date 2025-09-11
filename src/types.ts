export interface ShapeObject {
    type: 'shape';
    id: string;
    tool: string;
    x: number;
    y: number;
    width: number;
    height: number;
    fill: string;
    opacity: number;
    texture?: string;
}

export interface TextObject {
    type: 'text';
    id: string;
    x: number;
    y: number;
    text: string;
    fontSize: number;
    fill: string;
    opacity: number;
}

export interface LineObject {
    type: 'line';
    id: string;
    tool: string;
    points: number[];
    color?: string;
    size?: number;
    opacity?: number;
}

export interface ImageObject {
    type: 'image';
    id: string;
    src: string;
    x: number;
    y: number;
    width: number;
    height: number;
}

export interface StitchObject {
    type: 'stitch';
    id:string;
    points: number[];
    color: string;
    width: number;
    style: string;
}

export interface ComponentObject {
    type: 'component';
    id: string;
    componentId: string;
    x: number;
    y: number;
    width: number;
    height: number;
}

export type CanvasObject = ShapeObject | TextObject | LineObject | ImageObject | StitchObject | ComponentObject;

export interface Layer {
    id: string;
    name: string;
    visible: boolean;
    objects: CanvasObject[];
    zIndex: number;
}

export interface Design {
  id: string;
  name: string;
  layers: Layer[];
  backgroundImage?: string;
}
