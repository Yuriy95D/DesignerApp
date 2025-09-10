import { Rnd } from "react-rnd";
import { useState, useRef, useEffect } from "react";
import RotateRightIcon from '@mui/icons-material/RotateRight';
import TextEditor from "./TextEditor";
import { DesignObject } from "../pages/Design";

interface TransformableObjectProps {
    children: React.ReactNode;
    obj: DesignObject;
    onTransform: (transform: Partial<DesignObject>) => void;
    zoom: number;
    pan: { x: number, y: number };
}

function TransformableObject({ children, obj, onTransform, zoom, pan }: TransformableObjectProps) {
    const [isRotating, setIsRotating] = useState(false);
    const objectRef = useRef<HTMLDivElement>(null);
    const [textEditorAnchor, setTextEditorAnchor] = useState<null | HTMLElement>(null);

    const handleTransform = (transform: Partial<DesignObject>) => {
        onTransform(transform);
    };

    const startRotation = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsRotating(true);
    };

    useEffect(() => {
        const handleRotation = (e: MouseEvent) => {
            if (!isRotating || !objectRef.current) return;

            const rect = objectRef.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI);
            handleTransform({ rotation: angle });
        };

        const stopRotation = () => {
            setIsRotating(false);
        };

        if (isRotating) {
            document.addEventListener('mousemove', handleRotation);
            document.addEventListener('mouseup', stopRotation);
        } else {
            document.removeEventListener('mousemove', handleRotation);
            document.removeEventListener('mouseup', stopRotation);
        }

        return () => {
            document.removeEventListener('mousemove', handleRotation);
            document.removeEventListener('mouseup', stopRotation);
        }
    }, [isRotating, obj.x, obj.y, obj.width, obj.height]);

    const handleDoubleClick = (e: React.MouseEvent) => {
        if (obj.type === 'text') {
            setTextEditorAnchor(e.currentTarget as HTMLElement);
        }
    }

    return (
        <>
            <Rnd
                size={{ width: obj.width, height: obj.height }}
                position={{ x: obj.x, y: obj.y }}
                onDragStop={(e, d) => handleTransform({ x: d.x, y: d.y })}
                onResizeStop={(e, direction, ref, delta, position) => {
                    handleTransform({ x: position.x, y: position.y, width: ref.offsetWidth, height: ref.offsetHeight });
                }}
                style={{ zIndex: isRotating ? 1000 : undefined, pointerEvents: 'auto' }}
                onDoubleClick={handleDoubleClick}
                scale={zoom}
            >
                <div ref={objectRef} style={{ width: '100%', height: '100%', transform: `rotate(${obj.rotation}deg)` }}>
                    {children}
                    <div 
                        style={{ 
                            position: 'absolute', 
                            top: -25, 
                            right: -25, 
                            cursor: 'alias',
                            zIndex: 10
                        }}
                        onMouseDown={startRotation}
                    >
                        <RotateRightIcon />
                    </div>
                </div>
            </Rnd>
            {obj.type === 'text' &&
                <TextEditor 
                    open={Boolean(textEditorAnchor)}
                    anchorEl={textEditorAnchor}
                    onClose={() => setTextEditorAnchor(null)}
                    text={obj.text}
                    onTextChange={(text) => handleTransform({ text })}
                    fontSize={obj.fontSize}
                    onFontSizeChange={(fontSize) => handleTransform({ fontSize })}
                    fontFamily={obj.fontFamily}
                    onFontFamilyChange={(fontFamily) => handleTransform({ fontFamily })}
                    color={obj.color}
                    onColorChange={(color) => handleTransform({ color })}
                    fontWeight={obj.fontWeight}
                    onFontWeightChange={(fontWeight) => handleTransform({ fontWeight })}
                />
            }
        </>
    );
}

export default TransformableObject;
