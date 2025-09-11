
import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, getDocs, doc, setDoc, deleteDoc } from 'firebase/firestore';
import type { Design } from '../types';

export const useDesigns = () => {
  const [designs, setDesigns] = useState<Design[]>([]);

  useEffect(() => {
    const fetchDesigns = async () => {
      const designsCollection = await getDocs(collection(db, 'designs'));
      setDesigns(designsCollection.docs.map(doc => ({ id: doc.id, ...doc.data() } as Design)));
    };

    fetchDesigns();
  }, []);

  const saveDesign = async (design: Omit<Design, 'id'>) => {
    const docRef = await addDoc(collection(db, 'designs'), design);
    setDesigns([...designs, { id: docRef.id, ...design }]);
  };

  const updateDesign = async (id: string, design: Partial<Design>) => {
    const designRef = doc(db, 'designs', id);
    await setDoc(designRef, design, { merge: true });
    setDesigns(designs.map(d => (d.id === id ? { ...d, ...design } : d)));
  };

  const deleteDesign = async (id: string) => {
    await deleteDoc(doc(db, 'designs', id));
    setDesigns(designs.filter(d => d.id !== id));
  };

  return { designs, saveDesign, updateDesign, deleteDesign };
};
