export interface Texture {
  id: string;
  name: string;
  image: string;
}

export const textures: Texture[] = [
  {
    id: 'denim',
    name: 'Denim',
    image: 'https://www.publicdomainpictures.net/pictures/20000/velka/jeans-texture.jpg',
  },
  {
    id: 'cotton',
    name: 'Cotton',
    image: 'https://www.publicdomainpictures.net/pictures/20000/velka/fabric-texture-3.jpg',
  },
  {
    id: 'leather',
    name: 'Leather',
    image: 'https://www.publicdomainpictures.net/pictures/20000/velka/leather-texture-3.jpg',
  },
  {
    id: 'corduroy',
    name: 'Corduroy',
    image: 'https://www.publicdomainpictures.net/pictures/20000/velka/corduroy-texture.jpg',
  },
  {
    id: 'wool',
    name: 'Wool',
    image: 'https://www.publicdomainpictures.net/pictures/10000/velka/wool-texture-1.jpg',
  },
  {
    id: 'silk',
    name: 'Silk',
    image: 'https://www.publicdomainpictures.net/pictures/20000/velka/silk-texture-2.jpg',
  },
  {
    id: 'linen',
    name: 'Linen',
    image: 'https://www.publicdomainpictures.net/pictures/20000/velka/linen-texture-2.jpg',
  },
  {
    id: 'flannel',
    name: 'Flannel',
    image: 'https://www.publicdomainpictures.net/pictures/20000/velka/flannel-texture.jpg',
  },
  {
    id: 'lace',
    name: 'Lace',
    image: 'https://www.publicdomainpictures.net/pictures/20000/velka/lace-texture.jpg',
  }
];

export const getTextureById = (id: string) => {
  return textures.find(t => t.id === id);
};
