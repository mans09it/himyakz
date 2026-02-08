export const cations = ['H+', 'NH4+', 'K+', 'Na+', 'Ag+', 'Ba2+', 'Ca2+', 'Mg2+', 'Zn2+', 'Cu2+', 'Hg2+', 'Pb2+', 'Fe2+', 'Fe3+', 'Al3+'];
export const anions = ['OH-', 'NO3-', 'Cl-', 'S2-', 'SO3 2-', 'SO4 2-', 'CO3 2-', 'SiO3 2-', 'PO4 3-', 'CH3COO-'];

// S = Soluble, I = Insoluble, P = Sparingly Soluble (Poorly), D = Decomposes, - = Does not exist/Unstable
export type SolubilityStatus = 'S' | 'I' | 'P' | 'D' | '-';

// Map: Anion -> Cation -> Status
export const solubilityData: Record<string, Record<string, SolubilityStatus>> = {
  'OH-': {
    'H+': 'S', 'NH4+': 'S', 'K+': 'S', 'Na+': 'S', 'Ag+': '-', 'Ba2+': 'S', 'Ca2+': 'P', 'Mg2+': 'I', 'Zn2+': 'I', 'Cu2+': 'I', 'Hg2+': '-', 'Pb2+': 'I', 'Fe2+': 'I', 'Fe3+': 'I', 'Al3+': 'I'
  },
  'NO3-': {
    'H+': 'S', 'NH4+': 'S', 'K+': 'S', 'Na+': 'S', 'Ag+': 'S', 'Ba2+': 'S', 'Ca2+': 'S', 'Mg2+': 'S', 'Zn2+': 'S', 'Cu2+': 'S', 'Hg2+': 'S', 'Pb2+': 'S', 'Fe2+': 'S', 'Fe3+': 'S', 'Al3+': 'S'
  },
  'Cl-': {
    'H+': 'S', 'NH4+': 'S', 'K+': 'S', 'Na+': 'S', 'Ag+': 'I', 'Ba2+': 'S', 'Ca2+': 'S', 'Mg2+': 'S', 'Zn2+': 'S', 'Cu2+': 'S', 'Hg2+': 'S', 'Pb2+': 'P', 'Fe2+': 'S', 'Fe3+': 'S', 'Al3+': 'S'
  },
  'S2-': {
    'H+': 'S', 'NH4+': 'S', 'K+': 'S', 'Na+': 'S', 'Ag+': 'I', 'Ba2+': 'S', 'Ca2+': 'S', 'Mg2+': 'D', 'Zn2+': 'I', 'Cu2+': 'I', 'Hg2+': 'I', 'Pb2+': 'I', 'Fe2+': 'I', 'Fe3+': '-', 'Al3+': '-'
  },
  'SO4 2-': {
    'H+': 'S', 'NH4+': 'S', 'K+': 'S', 'Na+': 'S', 'Ag+': 'P', 'Ba2+': 'I', 'Ca2+': 'P', 'Mg2+': 'S', 'Zn2+': 'S', 'Cu2+': 'S', 'Hg2+': 'P', 'Pb2+': 'I', 'Fe2+': 'S', 'Fe3+': 'S', 'Al3+': 'S'
  },
  // Simplified for demo... assuming S for most unspecified
};

// Helper to get status safely
export const getSolubility = (cation: string, anion: string): SolubilityStatus => {
  return solubilityData[anion]?.[cation] || '-'; // Default to unknown/unstable
};
