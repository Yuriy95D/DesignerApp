export const components = [
    { id: 'pocket-1', name: 'Patch Pocket', image: 'https://cdn-icons-png.flaticon.com/512/3474/3474163.png' },
    { id: 'zipper-1', name: 'Standard Zipper', image: 'https://cdn-icons-png.flaticon.com/512/139/139191.png' },
    { id: 'button-1', name: 'Round Button', image: 'https://cdn-icons-png.flaticon.com/512/118/118782.png' },
];

export const getComponentById = (id: string) => {
    return components.find(component => component.id === id);
};
