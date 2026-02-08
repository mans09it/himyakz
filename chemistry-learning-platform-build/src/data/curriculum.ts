export interface LocalizedString {
  kz: string;
  en: string;
}

export interface Topic {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  lectures: Lecture[];
  exercises: Exercise[];
  quiz: Quiz;
}

export interface Lecture {
  id: string;
  title: LocalizedString;
  content: LocalizedString; // HTML content
  videoUrl?: string;
}

export interface Exercise {
  id: string;
  question: LocalizedString;
  options?: LocalizedString[]; // For multiple choice
  correctAnswerIndex: number;
  explanation?: LocalizedString;
}

export interface Quiz {
  id: string;
  title: LocalizedString;
  questions: Exercise[];
}

export const curriculum: Topic[] = [
  {
    id: 'atomic-structure',
    title: { kz: 'Атом құрылысы', en: 'Atomic Structure' },
    description: { 
      kz: 'Заттың құрылыс блоктарын түсіну: протондар, нейтрондар және электрондар.', 
      en: 'Understanding the building blocks of matter: protons, neutrons, and electrons.' 
    },
    lectures: [
      {
        id: 'atom-models',
        title: { kz: 'Атом модельдері', en: 'Models of the Atom' },
        content: {
          kz: `
            <h3>Атомдық теорияның эволюциясы</h3>
            <p>Дальтонның қатты шарынан бастап кванттық механикалық модельге дейін біздің атом туралы түсінігіміз айтарлықтай өзгерді.</p>
            <ul>
              <li><strong>Дальтон моделі:</strong> Бөлінбейтін шарлар.</li>
              <li><strong>Томсон моделі:</strong> "Өрік қосылған пудинг" моделі (оң зарядты сұйықтықтағы электрондар).</li>
              <li><strong>Резерфорд моделі:</strong> Ортасында ядросы бар, айналасында электрондар қозғалатын модель.</li>
              <li><strong>Бор моделі:</strong> Энергетикалық деңгейлер/қабаттар.</li>
            </ul>
          `,
          en: `
            <h3>The Evolution of Atomic Theory</h3>
            <p>From Dalton's solid sphere to the quantum mechanical model, our understanding of the atom has evolved significantly.</p>
            <ul>
              <li><strong>Dalton's Model:</strong> Indivisible spheres.</li>
              <li><strong>Thomson's Model:</strong> Plum pudding model (electrons in positive fluid).</li>
              <li><strong>Rutherford's Model:</strong> Nucleus with orbiting electrons.</li>
              <li><strong>Bohr's Model:</strong> Energy levels/shells.</li>
            </ul>
          `
        }
      },
      {
        id: 'electron-config',
        title: { kz: 'Электрондық конфигурация', en: 'Electron Configuration' },
        content: {
          kz: '<h3>Электрондық конфигурация</h3><p>Атомдағы электрондардың орналасуы оның химиялық қасиеттерін анықтайды. Біз s, p, d, f белгілеулерін қолданамыз. Паули принципі, Хунд ережесі және Клечковский ережелерін білу маңызды.</p>',
          en: '<h3>Electron Configuration</h3><p>The arrangement of electrons in an atom determines its chemical properties. We use the s, p, d, f notation. Understanding the Pauli exclusion principle, Hund\'s rule, and the Aufbau principle is crucial.</p>'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1',
        question: { kz: 'p-орбиталіндегі электрондардың максималды саны қанша?', en: 'What is the maximum number of electrons in the p-orbital?' },
        options: [
          { kz: '2', en: '2' },
          { kz: '6', en: '6' },
          { kz: '10', en: '10' },
          { kz: '14', en: '14' }
        ],
        correctAnswerIndex: 1,
        explanation: { kz: 'p-орбиталінде 3 ұяшық бар, әрқайсысына 2 электрон сияды, барлығы 6.', en: 'The p-orbital has 3 sub-orbitals, each holding 2 electrons, for a total of 6.' }
      },
      {
        id: 'ex-2',
        question: { kz: 'Натрий атомының электрондық конфигурациясы қандай?', en: 'What is the electron configuration of a Sodium atom?' },
        options: [
          { kz: '1s2 2s2 2p6 3s1', en: '1s2 2s2 2p6 3s1' },
          { kz: '1s2 2s2 2p6 3s2', en: '1s2 2s2 2p6 3s2' },
          { kz: '1s2 2s2 2p5 3s2', en: '1s2 2s2 2p5 3s2' },
          { kz: '1s2 2s2 2p6', en: '1s2 2s2 2p6' }
        ],
        correctAnswerIndex: 0,
        explanation: { kz: 'Натрий (Na) 11-ші элемент. 2+2+6+1 = 11 электрон.', en: 'Sodium (Na) is the 11th element. 2+2+6+1 = 11 electrons.' }
      },
       {
        id: 'ex-3',
        question: { kz: 'Қай элементтің ядросында 6 протон бар?', en: 'Which element has 6 protons in its nucleus?' },
        options: [
          { kz: 'Бор', en: 'Boron' },
          { kz: 'Көміртек', en: 'Carbon' },
          { kz: 'Азот', en: 'Nitrogen' },
          { kz: 'Оттек', en: 'Oxygen' }
        ],
        correctAnswerIndex: 1
      },
      {
        id: 'ex-4',
        question: { kz: '3d деңгейшесінде ең көп дегенде қанша электрон бола алады?', en: 'What is the maximum number of electrons that can occupy the 3d subshell?' },
        options: [
          { kz: '6', en: '6' },
          { kz: '10', en: '10' },
          { kz: '14', en: '14' },
          { kz: '18', en: '18' }
        ],
        correctAnswerIndex: 1
      }
    ],
    quiz: {
      id: 'quiz-atomic',
      title: { kz: 'Атом құрылысы бойынша тест', en: 'Atomic Structure Quiz' },
      questions: [
        {
          id: 'q1',
          question: { kz: 'Электронды кім ашты?', en: 'Who discovered the electron?' },
          options: [
            { kz: 'Дальтон', en: 'Dalton' },
            { kz: 'Томсон', en: 'Thomson' },
            { kz: 'Резерфорд', en: 'Rutherford' },
            { kz: 'Бор', en: 'Bohr' }
          ],
          correctAnswerIndex: 1
        },
        {
          id: 'q2',
          question: { kz: 'Атомдық нөмір нені білдіреді?', en: 'The atomic number represents the number of...' },
          options: [
            { kz: 'Нейтрондар', en: 'Neutrons' },
            { kz: 'Протондар', en: 'Protons' },
            { kz: 'Электрондар', en: 'Electrons' },
            { kz: 'Нуклондар', en: 'Nucleons' }
          ],
          correctAnswerIndex: 1
        },
        {
          id: 'q3',
          question: { kz: 'Изотоптар дегеніміз не?', en: 'What are isotopes?' },
          options: [
            { kz: 'Протон саны бірдей, нейтрон саны әртүрлі атомдар', en: 'Atoms with same protons but different neutrons' },
            { kz: 'Нейтрон саны бірдей, протон саны әртүрлі атомдар', en: 'Atoms with same neutrons but different protons' },
            { kz: 'Массасы бірдей атомдар', en: 'Atoms with same mass' },
            { kz: 'Электрон саны әртүрлі иондар', en: 'Ions with different electrons' }
          ],
          correctAnswerIndex: 0
        }
      ]
    }
  },
  {
    id: 'chemical-bonding',
    title: { kz: 'Химиялық байланыс', en: 'Chemical Bonding' },
    description: { kz: 'Атомдардың молекулалар мен қосылыстар түзуі: иондық, коваленттік және металдық байланыстар.', en: 'How atoms combine to form molecules and compounds through ionic, covalent, and metallic bonds.' },
    lectures: [
      {
        id: 'ionic-bonding',
        title: { kz: 'Иондық байланыс', en: 'Ionic Bonding' },
        content: { kz: '<p>Иондық байланыс металдар мен бейметалдар арасында электрондардың ауысуы нәтижесінде пайда болады.</p>', en: '<p>Ionic bonding occurs between metals and non-metals involving the transfer of electrons.</p>' }
      }
    ],
    exercises: [
        {
        id: 'ex-b-1',
        question: { kz: 'Тұз қышқылында (HCl) қандай байланыс түрі бар?', en: 'What type of bond is present in Hydrochloric acid (HCl)?' },
        options: [
          { kz: 'Иондық', en: 'Ionic' },
          { kz: 'Коваленттік полюссіз', en: 'Non-polar Covalent' },
          { kz: 'Коваленттік полюсті', en: 'Polar Covalent' },
          { kz: 'Металдық', en: 'Metallic' }
        ],
        correctAnswerIndex: 2
      },
      {
        id: 'ex-b-2',
        question: { kz: 'NaCl қосылысында натрий ионының заряды қандай?', en: 'What is the charge of the Sodium ion in NaCl?' },
        options: [
          { kz: '+1', en: '+1' },
          { kz: '-1', en: '-1' },
          { kz: '+2', en: '+2' },
          { kz: '0', en: '0' }
        ],
        correctAnswerIndex: 0
      }
    ],
    quiz: {
      id: 'quiz-bonding',
      title: { kz: 'Байланыс бойынша тест', en: 'Bonding Quiz' },
      questions: [
          {
          id: 'q-b-1',
          question: { kz: 'Электртеріістілігі ең жоғары элемент:', en: 'The element with the highest electronegativity is:' },
          options: [
            { kz: 'Оттек', en: 'Oxygen' },
            { kz: 'Хлор', en: 'Chlorine' },
            { kz: 'Фтор', en: 'Fluorine' },
            { kz: 'Натрий', en: 'Sodium' }
          ],
          correctAnswerIndex: 2
        }
      ]
    }
  },
  {
    id: 'periodic-trends',
    title: { kz: 'Периодтық заңдылықтар', en: 'Periodic Trends' },
    description: { kz: 'Атом радиусы, иондану энергиясы және электртеріістілік.', en: 'Atomic radius, ionization energy, and electronegativity.' },
    lectures: [],
    exercises: [
        {
            id: 'ex-p-1',
            question: { kz: 'Период бойынша солдан оңға қарай атом радиусы қалай өзгереді?', en: 'How does atomic radius change from left to right across a period?' },
            options: [
                { kz: 'Артады', en: 'Increases' },
                { kz: 'Кемиді', en: 'Decreases' },
                { kz: 'Өзгермейді', en: 'Remains same' },
                { kz: 'Алдымен артады, сосын кемиді', en: 'First increases then decreases' }
            ],
            correctAnswerIndex: 1
        }
    ],
    quiz: {
        id: 'quiz-periodic',
        title: { kz: 'Периодтық жүйе тесті', en: 'Periodic Table Quiz' },
        questions: []
    }
  },
   {
    id: 'solutions',
    title: { kz: 'Ерітінділер', en: 'Solutions' },
    description: { kz: 'Ергіштік, концентрация және электролиттік диссоциация.', en: 'Solubility, concentration, and electrolytic dissociation.' },
    lectures: [],
    exercises: [],
    quiz: {
        id: 'quiz-solutions',
        title: { kz: 'Ерітінділер тесті', en: 'Solutions Quiz' },
        questions: []
    }
  }
];
