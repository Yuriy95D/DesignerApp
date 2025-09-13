import { Image } from 'react-konva';
import useImage from 'use-image';
import { getComponentById } from '../../../services/componentService';

const Component = ({ component, ...props }) => {
    const componentMeta = getComponentById(component.componentId);
    const [image] = useImage(componentMeta?.image || '');
    return <Image image={image} {...props} />;

}

export default Component;