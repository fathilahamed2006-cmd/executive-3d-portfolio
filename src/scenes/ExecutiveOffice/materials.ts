import { createContext, useContext, useEffect, useMemo } from 'react';
import { DoubleSide, MeshPhysicalMaterial, MeshStandardMaterial, type Material } from 'three';

const std = (color: string, roughness: number, metalness = 0) => new MeshStandardMaterial({ color, roughness, metalness });

export function createMaterials() {
  return {
    floor: std('#17181c', 0.3, 0.15),
    rug: std('#23242a', 1),
    wall: std('#1b1c21', 0.92),
    trim: std('#0e0f12', 0.6, 0.3),
    walnut: std('#4a3426', 0.45, 0.05),
    oak: std('#6b4e37', 0.5, 0.05),
    metal: std('#2a2b30', 0.35, 0.85),
    silver: std('#9a9ca3', 0.3, 0.9),
    gold: std('#C6A56B', 0.28, 1),
    leather: std('#202126', 0.6),
    plastic: std('#0f1013', 0.4),
    pot: std('#d9d4c9', 0.8),
    white: std('#e9e6df', 0.6),
    leaf: std('#ffffff', 0.7),
    book: std('#ffffff', 0.6),
    glass: new MeshPhysicalMaterial({ color: '#bcd0e0', transparent: true, opacity: 0.12, roughness: 0.05, side: DoubleSide, depthWrite: false }),
  };
}
export type Materials = ReturnType<typeof createMaterials>;

export const MaterialsContext = createContext<Materials | null>(null);

export function useMats(): Materials {
  const m = useContext(MaterialsContext);
  if (!m) throw new Error('useMats must be used inside <MaterialsContext.Provider>');
  return m;
}

/** Shared material set, created once and disposed with the scene. */
export function useCreateMaterials(): Materials {
  const mats = useMemo(createMaterials, []);
  useEffect(() => () => (Object.values(mats) as Material[]).forEach((m) => m.dispose()), [mats]);
  return mats;
}
