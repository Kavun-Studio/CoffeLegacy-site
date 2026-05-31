export type Lang = 'ru' | 'en' | 'pl';

export const content = {
  ru: {
    hero: {
      title: 'COFFEE LEGACY',
      subtitle: 'Рабочее название',
      logline:
        'Симулятор кофейни от первого лица, в котором вы возрождаете заброшенное наследство бабушки — от заколоченных окон до сети авторских рецептов.',
      quote: '"Ты унаследовал ключ. Всё остальное придётся заработать."',
    },
    summary: {
      title: 'КРАТКОЕ ОПИСАНИЕ',
      text: 'Coffee Legacy — атмосферный симулятор управления кофейней от первого лица с упором на тактильность ручного труда: вы лично обжариваете зёрна, чините поломанную эспрессо-машину, красите стены и моете полы. Со временем кофейня превращается из заброшенного помещения в премиальное заведение с собственным брендом, штатом и постоянными клиентами.',
      table: [
        { label: 'Жанр', value: 'First-Person Sim / Management / Cozy' },
        { label: 'Платформы', value: 'PC (Steam) → Console (TBD)' },
        { label: 'Движок', value: 'Unity' },
        { label: 'Команда', value: '2 программиста' },
        { label: 'Режим', value: 'Single-player' },
        { label: 'Запрос', value: 'Финансирование разработки' },
      ],
    },
    narrative: {
      title: 'ЗАВЯЗКА',
      text: [
        'Спустя 20 лет после смерти бабушки игрок получает её последнее наследство — старую кофейню. Вместе с ней — гора долгов по аренде и коммуналке. Кредиторы забирают у героя всё, оставляя в руках только связку ключей.',
        'Игрок приходит к заколоченному зданию. Амбарный замок, пыльные окна, выцветшая вывеска. Он снимает замок — и переступает порог места, которое предстоит вернуть к жизни.',
      ],
    },
    features: {
      title: 'КЛЮЧЕВЫЕ ОСОБЕННОСТИ',
      items: [
        {
          id: 'ruins',
          title: 'От развалин к бренду',
          desc: 'Вы начинаете буквально с нуля: красите стены, восстанавливаете мебель, покупаете первую пачку зёрен на последние деньги.',
        },
        {
          id: 'chain',
          title: 'Полная цепочка',
          desc: '9 ступеней приготовления — от обжарки сырых зёрен до подачи клиенту. Никакой автоматизации на старте.',
        },
        {
          id: 'equipment',
          title: 'Живой мир оборудования',
          desc: 'Любой аппарат может сломаться в любой момент. Чинить самому (долго, бесплатно) или вызывать мастера (быстро, дорого).',
        },
        {
          id: 'npc',
          title: 'NPC с характером',
          desc: 'Каждый посетитель имеет 3 параметра — достаток, терпение, цель визита. Репутация формирует профиль клиентуры.',
        },
        {
          id: 'brand',
          title: 'Кастомизация бренда',
          desc: 'Название, цвета вывески, кружек, формы персонала — всё настраивается.',
        },
        {
          id: 'world',
          title: 'Динамичный мир',
          desc: 'Смена времени суток и погоды напрямую влияет на поток посетителей.',
        },
      ],
    },
    loop: {
      title: 'ГЕЙМПЛЕЙНЫЙ ЦИКЛ',
      sections: [
        {
          time: 'УТРО',
          tasks: ['Закупка через ПК', 'Уборка и подготовка'],
        },
        {
          time: 'ДЕНЬ',
          tasks: [
            'Открытие кофейни',
            'Приём заказов и приготовление',
            'Ремонт поломок',
          ],
        },
        {
          time: 'ВЕЧЕР',
          tasks: ['Закрытие, подсчёт прибыли', 'Оплата аренды и ЗП'],
        },
        {
          time: 'НОЧЬ',
          tasks: ['Прокачка и улучшения', 'Планирование на завтра'],
        },
      ],
    },
    menu: {
      title: 'МЕНЮ & РОЗНИЦА',
      coffeeInfo: '12 видов × 3 размера = 36 SKU',
      coffee: [
        'Эспрессо',
        'Американо',
        'Капучино',
        'Латте',
        'Флэт Уайт',
        'Раф',
        'Макиато',
        'Мокко',
        'Доппио',
        'Глясе',
        'Айс-латте',
        'Турецкий кофе',
      ],
      desserts: [
        'Тирамису',
        'Наполеон',
        'Медовик',
        'Чизкейк',
        'Брауни',
        'Макарон',
        'Профитроли',
        'Эклер',
        'Канноли',
        'Круассан',
        'Мадлен',
        'Штрудель',
      ],
      retail:
        'Кофейные зёрна (разные сорта), растворимый кофе, капсулы, десерты навынос.',
    },
    economy: {
      title: 'ЭКОНОМИКА',
      expenses: {
        title: 'Ежедневные расходы',
        items: ['Аренда', 'Коммуналка', 'Зарплата персонала'],
      },
      revenue: {
        title: 'Источники дохода',
        items: ['Готовый кофе', 'Десерты', 'Розница'],
      },
      tension: {
        title: 'Финансовое напряжение',
        text: 'Каждое утро — счёт. Пустая касса = выселение. Постоянный выбор: тратить на улучшения или копить «подушку»?',
      },
    },
    progression: {
      title: 'ПРОГРЕССИЯ И ПЕРСОНАЛ',
      branches: [
        { icon: 'palette', name: 'Внешний вид' },
        { icon: 'star', name: 'Репутация' },
        { icon: 'plant', name: 'Качество сырья' },
        { icon: 'settings', name: 'Аппараты' },
        { icon: 'users', name: 'Персонал' },
        { icon: 'truck', name: 'Поставки' },
        { icon: 'cake', name: 'Десерты' },
        { icon: 'coffee', name: 'Рецепты' },
        { icon: 'box', name: 'Склад' },
      ],
      staff: [
        { role: 'Бариста', desc: 'Готовит и обслуживает' },
        { role: 'Уборщик', desc: 'Поддерживает чистоту' },
        { role: 'Кладовщик', desc: 'Принимает поставки' },
        { role: 'Рекламщик', desc: 'Стоит и завлекает клиентов' },
      ],
    },
    market: {
      title: 'АУДИТОРИЯ И РЫНОК',
      audience: [
        { label: 'Возраст', value: '18–40 лет, ядро 22–35' },
        {
          label: 'Психографика',
          value: 'любители cozy-игр, фанаты симуляторов',
        },
        { label: 'Платформы', value: 'PC Steam (приоритет)' },
        {
          label: 'Поведение',
          value: 'сессии 1–3 часа, стримятся в TikTok',
        },
      ],
      comparison: [
        {
          game: 'Coffee Talk',
          take: 'Атмосфера',
          diff: 'First-person, менеджмент',
        },
        {
          game: 'Barista Simulator',
          take: 'Тактильность',
          diff: 'Полный бизнес-цикл',
        },
        {
          game: 'House Flipper',
          take: 'Восстановление',
          diff: 'Долгосрочный менеджмент',
        },
        {
          game: 'TCG Shop / Supermarket',
          take: 'Экономика, цикл',
          diff: 'Глубокий нарратив и ремесло',
        },
      ],
    },
    ask: {
      title: 'ЗАПРОС К ИЗДАТЕЛЮ',
      text: 'Мы ищем финансирование разработки. Команда из двух программистов готова взять на себя полный технический цикл проекта на Unity. Бюджет издателя позволит нам подключить арт, аудио, нарративный дизайн и довести игру до уровня конкурентных first-person sim.',
      uses: [
        'Арт и 3D-ассеты',
        'Звук и музыка',
        'Нарративный дизайн',
        'Локализация',
        'QA и плейтесты',
        'Маркетинг и Steam',
      ],
    },
  },
  en: {
    hero: {
      title: 'COFFEE LEGACY',
      subtitle: 'Working title',
      logline:
        "A first-person coffee shop simulator where you rebuild your grandmother's abandoned café — from boarded-up windows to a thriving boutique brand.",
      quote: '"You inherited a key. Everything else, you\'ll have to earn."',
    },
    summary: {
      title: 'EXECUTIVE SUMMARY',
      text: 'Coffee Legacy is an atmospheric first-person coffee shop management sim built around the tactility of manual craft: you roast beans by hand, fix broken espresso machines, paint walls, and mop floors. Over time, the café evolves from an abandoned shell into a premium boutique brand with its own staff, identity, and loyal regulars.',
      table: [
        { label: 'Genre', value: 'First-Person Sim / Management / Cozy' },
        { label: 'Platforms', value: 'PC (Steam) → Console (TBD)' },
        { label: 'Engine', value: 'Unity' },
        { label: 'Team', value: '2 developers' },
        { label: 'Mode', value: 'Single-player' },
        { label: 'Publisher Ask', value: 'Development funding' },
      ],
    },
    narrative: {
      title: 'NARRATIVE HOOK',
      text: [
        "Twenty years after his grandmother's death, the player inherits her old café — along with two decades of unpaid rent and utility debts. Creditors seize everything he owns. All he's left with is a set of keys.",
        'He arrives to find a boarded-up building with a rusted padlock and a faded sign. He opens the door — and steps into a place he\'ll have to bring back to life, one cup at a time.',
      ],
    },
    features: {
      title: 'KEY FEATURES',
      items: [
        {
          id: 'ruins',
          title: 'From Ruins to Brand',
          desc: 'You start with literally nothing — painting walls, restoring furniture, buying your first bag of beans with your last coins.',
        },
        {
          id: 'chain',
          title: 'Full Bean-to-Cup',
          desc: 'A 9-step preparation chain — from roasting green beans to serving the customer. No shortcuts at the start.',
        },
        {
          id: 'equipment',
          title: 'Equipment That Lives',
          desc: 'Any machine can break at any moment. Fix it yourself (slow, free) or call a technician (fast, expensive).',
        },
        {
          id: 'npc',
          title: 'Customers With Personality',
          desc: 'Every visitor has 3 traits — wealth, patience, intent. Your reputation shapes the clientele profile.',
        },
        {
          id: 'brand',
          title: 'Full Brand Identity',
          desc: 'Café name, signage colors, mug design, staff uniforms — all customizable.',
        },
        {
          id: 'world',
          title: 'Dynamic World',
          desc: 'Day/night cycle and dynamic weather directly affect foot traffic.',
        },
      ],
    },
    loop: {
      title: 'CORE GAMEPLAY LOOP',
      sections: [
        {
          time: 'MORNING',
          tasks: ['Restock via PC', 'Clean & prep'],
        },
        {
          time: 'DAY',
          tasks: ['Open shop', 'Serve orders', 'Handle breakdowns'],
        },
        {
          time: 'EVENING',
          tasks: ['Close, count cash', 'Pay rent & salaries'],
        },
        {
          time: 'NIGHT',
          tasks: ['Upgrade tree', 'Plan next day'],
        },
      ],
    },
    menu: {
      title: 'MENU & RETAIL',
      coffeeInfo: '12 types × 3 sizes = 36 SKU',
      coffee: [
        'Espresso',
        'Americano',
        'Cappuccino',
        'Latte',
        'Flat White',
        'Raf',
        'Macchiato',
        'Mocha',
        'Doppio',
        'Glacé',
        'Iced Latte',
        'Turkish Coffee',
      ],
      desserts: [
        'Tiramisu',
        'Napoleon',
        'Honey Cake',
        'Cheesecake',
        'Brownie',
        'Macaron',
        'Profiteroles',
        'Éclair',
        'Cannoli',
        'Croissant',
        'Madeleine',
        'Strudel',
      ],
      retail:
        'Coffee beans (various blends), instant coffee, capsules, takeout desserts.',
    },
    economy: {
      title: 'ECONOMY',
      expenses: {
        title: 'Daily Expenses',
        items: ['Rent', 'Utilities', 'Staff salaries'],
      },
      revenue: {
        title: 'Revenue Streams',
        items: ['Brewed coffee', 'Desserts', 'Retail'],
      },
      tension: {
        title: 'Financial Tension',
        text: 'Every morning, the bill comes due. Empty register = eviction. Constant tension: invest in upgrades or build a safety cushion?',
      },
    },
    progression: {
      title: 'PROGRESSION & STAFF',
      branches: [
        { icon: 'palette', name: 'Aesthetics' },
        { icon: 'star', name: 'Reputation' },
        { icon: 'plant', name: 'Ingredient Quality' },
        { icon: 'settings', name: 'Equipment' },
        { icon: 'users', name: 'Staff' },
        { icon: 'truck', name: 'Supply Chain' },
        { icon: 'cake', name: 'Desserts' },
        { icon: 'coffee', name: 'Recipes' },
        { icon: 'box', name: 'Storage' },
      ],
      staff: [
        { role: 'Barista', desc: 'Brews & serves' },
        { role: 'Cleaner', desc: 'Maintains cleanliness' },
        { role: 'Stockkeeper', desc: 'Handles deliveries' },
        { role: 'Promoter', desc: 'Stands and attracts customers' },
      ],
    },
    market: {
      title: 'AUDIENCE & MARKET',
      audience: [
        { label: 'Age', value: '18–40, core 22–35' },
        {
          label: 'Psychographics',
          value: 'cozy game fans, tactility enthusiats',
        },
        { label: 'Platforms', value: 'PC Steam (primary)' },
        {
          label: 'Behavior',
          value: '1–3 hour sessions, highly streamable',
        },
      ],
      comparison: [
        {
          game: 'Coffee Talk',
          take: 'Vibe & Culture',
          diff: 'First-person manual labor',
        },
        {
          game: 'Barista Simulator',
          take: 'Tactile brewing',
          diff: 'Full business cycle & narrative',
        },
        {
          game: 'House Flipper',
          take: 'Restoration',
          diff: 'Long term management',
        },
        {
          game: 'TCG Shop / Supermarket',
          take: 'Economy loop',
          diff: 'Deep narrative & craft',
        },
      ],
    },
    ask: {
      title: 'PUBLISHER ASK',
      text: 'We are seeking development funding. Our two-person engineering team is ready to handle the full technical scope on Unity. Publisher investment will allow us to onboard art, audio, and narrative talent, and bring the game to a competitive standard in the first-person sim market.',
      uses: [
        'Art & 3D assets',
        'Sound & music',
        'Narrative design',
        'Localization',
        'QA & playtesting',
        'Marketing & Steam',
      ],
    },
  },
  pl: {
    hero: {
      title: 'COFFEE LEGACY',
      subtitle: 'Tytuł roboczy',
      logline:
        'Symulator kawiarni z perspektywy pierwszej osoby, w którym odbudowujesz opuszczony spadek po babci — od zabitych deskami okien po prosperującą markę butikową.',
      quote: '"Odziedziczyłeś klucz. Na całą resztę będziesz musiał zapracować."',
    },
    summary: {
      title: 'PODSUMOWANIE PROJEKTU',
      text: 'Coffee Legacy to klimatyczny symulator zarządzania kawiarnią, skupiający się na namacalności ręcznej pracy: ręcznie palisz ziarna, naprawiasz zepsuty ekspres do kawy, malujesz ściany i myjesz podłogi. Z czasem kawiarnia ewoluuje z opuszczonego lokalu w prestiżową markę z własnym personelem, tożsamością i stałymi bywalcami.',
      table: [
        { label: 'Gatunek', value: 'First-Person Sim / Management / Cozy' },
        { label: 'Platformy', value: 'PC (Steam) → Konsole (TBD)' },
        { label: 'Silnik', value: 'Unity' },
        { label: 'Zespół', value: '2 programistów' },
        { label: 'Tryb', value: 'Single-player' },
        { label: 'Cel wydawniczy', value: 'Finansowanie rozwoju' },
      ],
    },
    narrative: {
      title: 'ZARYS FABULARNY',
      text: [
        'Dwadzieścia lat po śmierci babci, gracz dziedziczy jej dawną kawiarnię — a wraz z nią dwie dekady niezapłaconego czynszu i rachunków. Wierzyciele zabierają mu wszystko, co posiada. Zostaje mu tylko pęk starych kluczy.',
        'Bohater przybywa do zabitego deskami budynku z zardzewiałą kłódką i wyblakłym szyldem. Otwiera drzwi — i wkracza do miejsca, które musi przywrócić do życia, filiżanka po filiżance.',
      ],
    },
    features: {
      title: 'KLUCZOWE CECHY',
      items: [
        {
          id: 'ruins',
          title: 'Od ruiny do własnej marki',
          desc: 'Zaczynasz dosłownie od zera: malujesz ściany, odnawiasz meble i kupujesz pierwszą paczkę ziaren za ostatnie pieniądze.',
        },
        {
          id: 'chain',
          title: 'Pełen proces parzenia',
          desc: '9-etapowy proces przygotowania kawy — od palenia surowych ziaren po serwowanie klientowi. Brak automatyzacji na starcie.',
        },
        {
          id: 'equipment',
          title: 'Sprzęt, który żyje',
          desc: 'Każda maszyna może ulec awarii. Naprawiaj samodzielnie (długo, za darmo) lub wezwij fachowca (szybko, ale drogo).',
        },
        {
          id: 'npc',
          title: 'Klienci z charakterem',
          desc: 'Każdy gość ma 3 cechy: zamożność, cierpliwość i cel wizyty. Twoja reputacja kształtuje profil klienteli.',
        },
        {
          id: 'brand',
          title: 'Personalizacja marki',
          desc: 'Nazwa kawiarni, kolory szyldu, kubki, uniformy personelu — wszystko do pełnej modyfikacji.',
        },
        {
          id: 'world',
          title: 'Dynamiczny świat',
          desc: 'Zmienna pogoda i cykl dnia/nocy bezpośrednio wpływają na ruch odwiedzających.',
        },
      ],
    },
    loop: {
      title: 'GŁÓWNA PĘTLA ROZGRYWKI',
      sections: [
        {
          time: 'RANO',
          tasks: ['Zatowarowanie przez PC', 'Sprzątanie i przygotowanie'],
        },
        {
          time: 'DZIEŃ',
          tasks: ['Otwarcie kawiarni', 'Obsługa zamówień', 'Naprawa awarii'],
        },
        {
          time: 'WIECZÓR',
          tasks: ['Zamknięcie, liczenie kasy', 'Opłacenie czynszu i pensji'],
        },
        {
          time: 'NOC',
          tasks: ['Drzewko ulepszeń', 'Planowanie na kolejny dzień'],
        },
      ],
    },
    menu: {
      title: 'MENU I RETAIL',
      coffeeInfo: '12 rodzajów × 3 rozmiary = 36 SKU',
      coffee: [
        'Espresso',
        'Americano',
        'Cappuccino',
        'Latte',
        'Flat White',
        'Raf',
        'Macchiato',
        'Mocha',
        'Doppio',
        'Glacé',
        'Iced Latte',
        'Kawa po turecku',
      ],
      desserts: [
        'Tiramisu',
        'Napoleonka',
        'Miodownik',
        'Sernik',
        'Brownie',
        'Makaroniki',
        'Profiterole',
        'Ekler',
        'Cannoli',
        'Croissant',
        'Magdalenki',
        'Strudel',
      ],
      retail:
        'Ziarna kawy (różne odmiany), kawa rozpuszczalna, kapsułki, desery na wynos.',
    },
    economy: {
      title: 'EKONOMIA',
      expenses: {
        title: 'Codzienne wydatki',
        items: ['Czynsz', 'Rachunki (media)', 'Pensje pracowników'],
      },
      revenue: {
        title: 'Źródła przychodów',
        items: ['Kawa', 'Desery', 'Sprzedaż detaliczna'],
      },
      tension: {
        title: 'Presja finansowa',
        text: 'Każdego ranka nadchodzą rachunki. Pusta kasa = eksmisja. Ciągły wybór: inwestować w rozwój czy tworzyć rezerwę?',
      },
    },
    progression: {
      title: 'ROZWÓJ I PERSONEL',
      branches: [
        { icon: 'palette', name: 'Estetyka' },
        { icon: 'star', name: 'Reputacja' },
        { icon: 'plant', name: 'Jakość surowców' },
        { icon: 'settings', name: 'Sprzęt' },
        { icon: 'users', name: 'Personel' },
        { icon: 'truck', name: 'Dostawy' },
        { icon: 'cake', name: 'Desery' },
        { icon: 'coffee', name: 'Przepisy' },
        { icon: 'box', name: 'Magazyn' },
      ],
      staff: [
        { role: 'Barista', desc: 'Parzy i obsługuje' },
        { role: 'Sprzątacz', desc: 'Utrzymuje porządek' },
        { role: 'Magazynier', desc: 'Obsługuje dostawy' },
        { role: 'Promotor', desc: 'Stoi i przyciąga klientów' },
      ],
    },
    market: {
      title: 'ODBIORCY I RYNEK',
      audience: [
        { label: 'Wiek', value: '18–40, rdzenni 22–35' },
        {
          label: 'Psychografia',
          value: 'Fani gier cozy i namacalności pracy',
        },
        { label: 'Platformy', value: 'PC Steam (główna)' },
        {
          label: 'Zachowanie',
          value: 'Sesje 1–3 godz., idealne pod streamy',
        },
      ],
      comparison: [
        {
          game: 'Coffee Talk',
          take: 'Klimat i kultura',
          diff: 'Praca fizyczna i pierwsza osoba',
        },
        {
          game: 'Barista Simulator',
          take: 'Fizyczne parzenie',
          diff: 'Pełen cykl biznesowy i fabuła',
        },
        {
          game: 'House Flipper',
          take: 'Własny remont',
          diff: 'Długofalowe zarządzanie',
        },
        {
          game: 'TCG Shop / Supermarket',
          take: 'Pętla ekonomii',
          diff: 'Głęboka narracja i rzemiosło',
        },
      ],
    },
    ask: {
      title: 'ZAPYTANIE DO WYDAWCY',
      text: 'Poszukujemy dofinansowania, aby rozwinąć projekt. Nasz dwuosobowy zespół programistyczny pokrywa całość techniczną w Unity. Finansowanie pozwoli nam zatrudnić zespół od oprawy wizualnej, udźwiękowienia, oraz fabuły, dostarczając w pełni konkurencyjną pozycję na rynku first-person sim.',
      uses: [
        'Grafika i 3D',
        'Dźwięk i muzyka',
        'Narracja / Story',
        'Lokalizacja',
        'QA i playtesty',
        'Marketing na Steam',
      ],
    },
  },
};
