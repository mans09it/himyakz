export interface LocalizedString {
  kz: string;
  en: string;
}

export interface Element {
  number: number;
  symbol: string;
  name: LocalizedString;
  weight: number;
  category: string;
  row: number;
  col: number;
  summary: LocalizedString;
}

export const elements: Element[] = [
  { 
    number: 1, symbol: 'H', 
    name: { kz: 'Сутек', en: 'Hydrogen' }, 
    weight: 1.008, category: 'nonmetal', row: 1, col: 1, 
    summary: { kz: 'Сутек — ең жеңіл элемент.', en: 'Hydrogen is the lightest element.' } 
  },
  { 
    number: 2, symbol: 'He', 
    name: { kz: 'Гелий', en: 'Helium' }, 
    weight: 4.0026, category: 'noble-gas', row: 1, col: 18, 
    summary: { kz: 'Гелий — түссіз, иіссіз инертті газ.', en: 'Helium is a colorless, odorless, inert gas.' } 
  },
  { 
    number: 3, symbol: 'Li', 
    name: { kz: 'Литий', en: 'Lithium' }, 
    weight: 6.94, category: 'alkali-metal', row: 2, col: 1, 
    summary: { kz: 'Литий — жұмсақ күміс-ақ сілтілік металл.', en: 'Lithium is a soft, silvery-white alkali metal.' } 
  },
  { 
    number: 4, symbol: 'Be', 
    name: { kz: 'Бериллий', en: 'Beryllium' }, 
    weight: 9.0122, category: 'alkaline-earth-metal', row: 2, col: 2, 
    summary: { kz: 'Бериллий — қатты, сұр металл.', en: 'Beryllium is a hard, gray metal.' } 
  },
  { 
    number: 5, symbol: 'B', 
    name: { kz: 'Бор', en: 'Boron' }, 
    weight: 10.81, category: 'metalloid', row: 2, col: 13, 
    summary: { kz: 'Бор — металлоид.', en: 'Boron is a metalloid.' } 
  },
  { 
    number: 6, symbol: 'C', 
    name: { kz: 'Көміртек', en: 'Carbon' }, 
    weight: 12.011, category: 'nonmetal', row: 2, col: 14, 
    summary: { kz: 'Көміртек — барлық органикалық өмірдің негізі.', en: 'Carbon is the basis of all organic life.' } 
  },
  { 
    number: 7, symbol: 'N', 
    name: { kz: 'Азот', en: 'Nitrogen' }, 
    weight: 14.007, category: 'nonmetal', row: 2, col: 15, 
    summary: { kz: 'Азот ауаның 78%-ын құрайды.', en: 'Nitrogen makes up 78% of the air.' } 
  },
  { 
    number: 8, symbol: 'O', 
    name: { kz: 'Оттек', en: 'Oxygen' }, 
    weight: 15.999, category: 'nonmetal', row: 2, col: 16, 
    summary: { kz: 'Оттек тыныс алу үшін қажет.', en: 'Oxygen is essential for respiration.' } 
  },
  { 
    number: 9, symbol: 'F', 
    name: { kz: 'Фтор', en: 'Fluorine' }, 
    weight: 18.998, category: 'halogen', row: 2, col: 17, 
    summary: { kz: 'Фтор — ең белсенді бейметалл.', en: 'Fluorine is the most reactive nonmetal.' } 
  },
  { 
    number: 10, symbol: 'Ne', 
    name: { kz: 'Неон', en: 'Neon' }, 
    weight: 20.180, category: 'noble-gas', row: 2, col: 18, 
    summary: { kz: 'Неон жарнамалық шамдарда қолданылады.', en: 'Neon is used in advertising signs.' } 
  },
  { 
    number: 11, symbol: 'Na', 
    name: { kz: 'Натрий', en: 'Sodium' }, 
    weight: 22.990, category: 'alkali-metal', row: 3, col: 1, 
    summary: { kz: 'Натрий — жұмсақ, белсенді металл.', en: 'Sodium is a soft, reactive metal.' } 
  },
  { 
    number: 12, symbol: 'Mg', 
    name: { kz: 'Магний', en: 'Magnesium' }, 
    weight: 24.305, category: 'alkaline-earth-metal', row: 3, col: 2, 
    summary: { kz: 'Магний жеңіл қорытпаларда қолданылады.', en: 'Magnesium is used in light alloys.' } 
  },
  { 
    number: 13, symbol: 'Al', 
    name: { kz: 'Алюминий', en: 'Aluminium' }, 
    weight: 26.982, category: 'post-transition-metal', row: 3, col: 13, 
    summary: { kz: 'Алюминий — ең көп таралған металл.', en: 'Aluminium is the most common metal in the crust.' } 
  },
  { 
    number: 14, symbol: 'Si', 
    name: { kz: 'Кремний', en: 'Silicon' }, 
    weight: 28.085, category: 'metalloid', row: 3, col: 14, 
    summary: { kz: 'Кремний жартылай өткізгіштерде қолданылады.', en: 'Silicon is used in semiconductors.' } 
  },
  { 
    number: 15, symbol: 'P', 
    name: { kz: 'Фосфор', en: 'Phosphorus' }, 
    weight: 30.974, category: 'nonmetal', row: 3, col: 15, 
    summary: { kz: 'Фосфор ДНҚ құрамына кіреді.', en: 'Phosphorus is a component of DNA.' } 
  },
  { 
    number: 16, symbol: 'S', 
    name: { kz: 'Күкірт', en: 'Sulfur' }, 
    weight: 32.06, category: 'nonmetal', row: 3, col: 16, 
    summary: { kz: 'Күкірт сары түсті қатты зат.', en: 'Sulfur is a yellow solid.' } 
  },
  { 
    number: 17, symbol: 'Cl', 
    name: { kz: 'Хлор', en: 'Chlorine' }, 
    weight: 35.45, category: 'halogen', row: 3, col: 17, 
    summary: { kz: 'Хлор суды тазартуда қолданылады.', en: 'Chlorine is used to purify water.' } 
  },
  { 
    number: 18, symbol: 'Ar', 
    name: { kz: 'Аргон', en: 'Argon' }, 
    weight: 39.948, category: 'noble-gas', row: 3, col: 18, 
    summary: { kz: 'Аргон — инертті газ.', en: 'Argon is an inert gas.' } 
  },
  { 
    number: 19, symbol: 'K', 
    name: { kz: 'Калий', en: 'Potassium' }, 
    weight: 39.098, category: 'alkali-metal', row: 4, col: 1, 
    summary: { kz: 'Калий өсімдіктер үшін маңызды.', en: 'Potassium is important for plants.' } 
  },
  { 
    number: 20, symbol: 'Ca', 
    name: { kz: 'Кальций', en: 'Calcium' }, 
    weight: 40.078, category: 'alkaline-earth-metal', row: 4, col: 2, 
    summary: { kz: 'Кальций сүйектерді қатайтады.', en: 'Calcium strengthens bones.' } 
  },
  { 
    number: 26, symbol: 'Fe', 
    name: { kz: 'Темір', en: 'Iron' }, 
    weight: 55.845, category: 'transition-metal', row: 4, col: 8, 
    summary: { kz: 'Темір қандағы гемоглобин құрамында болады.', en: 'Iron is found in hemoglobin in the blood.' } 
  },
  { 
    number: 29, symbol: 'Cu', 
    name: { kz: 'Мыс', en: 'Copper' }, 
    weight: 63.546, category: 'transition-metal', row: 4, col: 11, 
    summary: { kz: 'Мыс электр тогын жақсы өткізеді.', en: 'Copper is a good conductor of electricity.' } 
  },
  { 
    number: 30, symbol: 'Zn', 
    name: { kz: 'Мырыш', en: 'Zinc' }, 
    weight: 65.38, category: 'transition-metal', row: 4, col: 12, 
    summary: { kz: 'Мырыш коррозиядан қорғауда қолданылады.', en: 'Zinc is used to protect against corrosion.' } 
  },
];
