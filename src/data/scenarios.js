// База данных сценариев мероприятий о культуре и традициях народов России

export const topics = [
  { id: 'legends', name: 'Легенды и мифы' },
  { id: 'costumes', name: 'Национальные костюмы' },
  { id: 'holidays', name: 'Праздники и обряды' },
  { id: 'cuisine', name: 'Национальная кухня' },
  { id: 'music', name: 'Музыка и танцы' },
  { id: 'crafts', name: 'Народные промыслы' },
  { id: 'architecture', name: 'Архитектура и жилище' },
  { id: 'folklore', name: 'Фольклор и сказки' },
];

export const peoples = [
  { id: 'russian', name: 'Русские' },
  { id: 'tatar', name: 'Татары' },
  { id: 'bashkir', name: 'Башкиры' },
  { id: 'chechen', name: 'Чеченцы' },
  { id: 'ingush', name: 'Ингуши' },
  { id: 'dagestan', name: 'Народы Дагестана' },
  { id: 'ossetian', name: 'Осетины' },
  { id: 'kabardino', name: 'Кабардинцы и балкарцы' },
  { id: 'adygea', name: 'Адыгейцы' },
  { id: 'chuvash', name: 'Чуваши' },
  { id: 'mari', name: 'Марийцы' },
  { id: 'udmurt', name: 'Удмурты' },
  { id: 'mordovia', name: 'Мордва' },
  { id: 'karelian', name: 'Карелы' },
  { id: 'yakut', name: 'Якуты' },
  { id: 'buryat', name: 'Буряты' },
  { id: 'kalmyk', name: 'Калмыки' },
  { id: 'tuva', name: 'Тувинцы' },
  { id: 'altai', name: 'Алтайцы' },
  { id: 'khakass', name: 'Хакасы' },
];

export const ageGroups = [
  { id: 'elementary', name: 'Начальная школа (1-4 класс)', age: '6-10 лет' },
  { id: 'middle', name: 'Средние классы (5-9 класс)', age: '11-15 лет' },
  { id: 'senior', name: 'Старшеклассники (10-11 класс)', age: '16-18 лет' },
];

export const durations = [
  { id: '15', name: '15 минут', minutes: 15 },
  { id: '30', name: '30 минут', minutes: 30 },
  { id: '45', name: '45 минут (урок)', minutes: 45 },
  { id: '60', name: '60 минут', minutes: 60 },
  { id: '90', name: '90 минут (пара)', minutes: 90 },
];

export const tools = [
  { id: 'phones', name: 'Телефоны учеников', icon: '📱' },
  { id: 'computer', name: 'Компьютер учителя', icon: '💻' },
  { id: 'board', name: 'Интерактивная доска', icon: '📊' },
  { id: 'projector', name: 'Проектор', icon: '📽️' },
  { id: 'quiz', name: 'Онлайн-викторины', icon: '🎯' },
  { id: 'video', name: 'Видеоматериалы', icon: '🎬' },
  { id: 'audio', name: 'Аудиоматериалы', icon: '🎵' },
  { id: 'print', name: 'Печатные материалы', icon: '📄' },
];

// Шаблоны сценариев
export const scenarioTemplates = [
  {
    id: 1,
    topicTags: ['legends', 'folklore'],
    peopleTags: ['chechen', 'ingush', 'dagestan', 'ossetian'],
    baseTitle: 'Легенды горцев: мудрость предков',
    goals: {
      elementary: 'Познакомятся с легендами народов Кавказа, узнают о традициях уважения к старшим',
      middle: 'Изучат особенности кавказского фольклора, поймут связь легенд с историей региона',
      senior: 'Проанализируют моральные ценности в легендах народов Кавказа, сравнят с другими культурами',
    },
    intros: {
      elementary: 'Загадка: «Стоит гора, в ней живёт мудрость. Что это?» (Ответ: книга легенд)',
      middle: 'Короткое видео о Кавказских горах (2 мин) + вопрос: «Что вы знаете о народах, живущих здесь?»',
      senior: 'Интерактивная карта Кавказа с отметками народов + обсуждение: «Что объединяет эти культуры?»',
    },
    activities: {
      elementary: [
        { name: 'Сказка-легенда', desc: 'Чтение легенды «О горе Эльбрус» с иллюстрациями', time: 5, tools: ['print', 'projector'] },
        { name: 'Рисуем легенду', desc: 'Дети рисуют сюжет услышанной легенды', time: 7, tools: ['print'] },
        { name: 'Обсуждение', desc: 'Что понравилось? Чему научила легенда?', time: 3, tools: [] },
      ],
      middle: [
        { name: 'Легенда + анализ', desc: 'Чтение и обсуждение легенды «О нартовских богатырях»', time: 10, tools: ['print', 'board'] },
        { name: 'Групповая работа', desc: 'Разделить на группы: найти общие черты с русскими былинами', time: 10, tools: ['phones'] },
        { name: 'Викторина', desc: 'Онлайн-викторина по материалам легенд', time: 10, tools: ['quiz', 'phones'] },
      ],
      senior: [
        { name: 'Исследование', desc: 'Сравнение кавказских легенд с эпосами других народов', time: 15, tools: ['computer', 'board'] },
        { name: 'Дискуссия', desc: '«Вечные ценности в фольклоре»: честь, уважение, гостеприимство', time: 15, tools: [] },
        { name: 'Презентация', desc: 'Группы представляют свои находки', time: 15, tools: ['projector'] },
      ],
    },
    reflections: {
      elementary: 'Облако слов: какое слово лучше всего описывает легенду?',
      middle: 'Мини-опрос: «Что нового я узнал о культуре народов Кавказа?»',
      senior: 'Эссе-размышление: «Актуальны ли ценности из легенд сегодня?»',
    },
    conclusions: {
      elementary: 'Легенды учат нас добру, уважению и мудрости',
      middle: 'Фольклор народов Кавказа — часть культурного наследия России',
      senior: 'Традиции и ценности, отражённые в легендах, формируют национальную идентичность',
    },
  },
  {
    id: 2,
    topicTags: ['costumes'],
    peopleTags: ['tatar', 'bashkir', 'chuvash', 'mari'],
    baseTitle: 'Национальные костюмы народов Поволжья',
    goals: {
      elementary: 'Узнают элементы национальных костюмов, научатся различать орнаменты',
      middle: 'Изучат символику орнаментов и цветов в костюмах народов Поволжья',
      senior: 'Проанализируют влияние географии и традиций на формирование костюмов',
    },
    intros: {
      elementary: 'Видеозагадка: фрагменты костюмов, нужно угадать народ',
      middle: 'Галерея изображений костюмов + вопрос: «Что общего и чем отличаются?»',
      senior: 'Интерактивная карта Поволжья с примерами костюмов каждого народа',
    },
    activities: {
      elementary: [
        { name: 'Рассматриваем костюмы', desc: 'Презентация с элементами татарского и башкирского костюма', time: 7, tools: ['projector', 'board'] },
        { name: 'Собери орнамент', desc: 'Игра: составить узор из предложенных элементов', time: 8, tools: ['phones', 'quiz'] },
      ],
      middle: [
        { name: 'Исследование орнаментов', desc: 'Работа в группах: расшифровать значение узоров', time: 12, tools: ['print', 'phones'] },
        { name: 'Создай эскиз', desc: 'Нарисовать эскиз костюма с использованием изученных символов', time: 13, tools: ['print'] },
        { name: 'Защита проекта', desc: 'Представить свой эскиз классу', time: 5, tools: [] },
      ],
      senior: [
        { name: 'Культурный анализ', desc: 'Сравнение костюмов разных народов Поволжья', time: 15, tools: ['computer', 'board'] },
        { name: 'Дискуссия', desc: '«Костюм как маркер идентичности»: роль в современном мире', time: 15, tools: [] },
        { name: 'Виртуальная выставка', desc: 'Создание цифровой галереи костюмов', time: 15, tools: ['phones', 'quiz'] },
      ],
    },
    reflections: {
      elementary: 'Фотоколлаж: «Мой любимый элемент костюма»',
      middle: 'Мини-опрос: «Какой орнамент запомнился и почему?»',
      senior: 'Рефлексивное письмо: «Что костюм говорит о народе?»',
    },
    conclusions: {
      elementary: 'Каждый народ имеет свой уникальный красивый костюм',
      middle: 'Орнаменты в костюмах несут глубокий смысл и историю',
      senior: 'Национальный костюм — это язык, на котором говорит культура',
    },
  },
  {
    id: 3,
    topicTags: ['holidays'],
    peopleTags: ['russian', 'karelian', 'udmurt', 'mordovia'],
    baseTitle: 'Праздники и обряды народов России',
    goals: {
      elementary: 'Познакомятся с традиционными праздниками, узнают о народных обычаях',
      middle: 'Изучат календарные праздники и их связь с природными циклами',
      senior: 'Проанализируют трансформацию праздников в современном обществе',
    },
    intros: {
      elementary: 'Аудиозагадка: звуки праздника (песни, колокольчики) — угадать праздник',
      middle: 'Видеофрагмент праздника Сабантуй или Масленицы + обсуждение',
      senior: 'Сравнительная таблица праздников разных народов + вопрос о сходствах',
    },
    activities: {
      elementary: [
        { name: 'Праздничный календарь', desc: 'Знакомство с праздниками по временам года', time: 7, tools: ['board', 'projector'] },
        { name: 'Игра-хоровод', desc: 'Разучивание элементов праздничных игр', time: 8, tools: ['audio'] },
      ],
      middle: [
        { name: 'Исследование праздника', desc: 'Группы изучают один праздник (Масленица, Сабантуй, Акатуй)', time: 12, tools: ['phones', 'computer'] },
        { name: 'Презентация', desc: 'Представление результатов исследования', time: 10, tools: ['projector'] },
        { name: 'Сравнительный анализ', desc: 'Найти общее в праздниках разных народов', time: 8, tools: ['board'] },
      ],
      senior: [
        { name: 'Проектная работа', desc: 'Создание сценария современного праздника с элементами традиций', time: 20, tools: ['phones', 'computer'] },
        { name: 'Защита проектов', desc: 'Презентация и обсуждение', time: 20, tools: ['projector'] },
        { name: 'Дискуссия', desc: '«Традиции vs современность»: что сохраняем?', time: 15, tools: [] },
      ],
    },
    reflections: {
      elementary: 'Рисунок: «Мой любимый праздник»',
      middle: 'Облако слов: ассоциации с традиционными праздниками',
      senior: 'Эссе: «Какие праздники достойны возрождения?»',
    },
    conclusions: {
      elementary: 'Праздники объединяют людей и дарят радость',
      middle: 'Праздники сохраняют связь поколений и культурные традиции',
      senior: 'Традиционные праздники — важный элемент национальной идентичности',
    },
  },
  {
    id: 4,
    topicTags: ['cuisine'],
    peopleTags: ['russian', 'tatar', 'bashkir', 'dagestan', 'buryat'],
    baseTitle: 'Вкусная география: кухня народов России',
    goals: {
      elementary: 'Узнают о традиционных блюдах разных народов, расширят кулинарный кругозор',
      middle: 'Изучат связь кухни с географией и традициями народов',
      senior: 'Проанализируют влияние миграции и глобализации на национальную кухню',
    },
    intros: {
      elementary: 'Игра «Угадай блюдо по описанию» с картинками',
      middle: 'Видео о приготовлении национального блюда + обсуждение ингредиентов',
      senior: 'Карта кулинарных регионов России + анализ влияний',
    },
    activities: {
      elementary: [
        { name: 'Кулинарная викторина', desc: 'Угадать блюдо по изображению и описанию', time: 7, tools: ['quiz', 'projector'] },
        { name: 'Рецепт дня', desc: 'Разучивание простого рецепта (например, эчпочмак)', time: 8, tools: ['print'] },
      ],
      middle: [
        { name: 'Кулинарное исследование', desc: 'Группы изучают кухню одного народа', time: 12, tools: ['phones', 'computer'] },
        { name: 'Меню дружбы', desc: 'Составить меню из блюд разных народов', time: 10, tools: ['board'] },
        { name: 'Презентация блюд', desc: 'Защита своего «меню дружбы»', time: 8, tools: ['projector'] },
      ],
      senior: [
        { name: 'Анализ влияний', desc: 'Как история и миграция влияли на кухню', time: 15, tools: ['computer', 'board'] },
        { name: 'Дебаты', desc: '«Фьюжн-кухня: угроза традициям или развитие?»', time: 15, tools: [] },
        { name: 'Кулинарный блог', desc: 'Создание поста о национальном блюде', time: 15, tools: ['phones'] },
      ],
    },
    reflections: {
      elementary: 'Рисунок: «Блюдо, которое хочу попробовать»',
      middle: 'Опрос: «Какое блюдо удивило больше всего?»',
      senior: 'Пост в соцсети: продвижение национальной кухни',
    },
    conclusions: {
      elementary: 'Каждый народ имеет свои вкусные и уникальные блюда',
      middle: 'Кухня отражает историю, географию и традиции народа',
      senior: 'Национальная кухня — живой организм, который развивается и адаптируется',
    },
  },
  {
    id: 5,
    topicTags: ['music', 'dance'],
    peopleTags: ['russian', 'chechen', 'tatar', 'yakut', 'kalmyk', 'tuva'],
    baseTitle: 'Музыка и танцы народов России',
    goals: {
      elementary: 'Познакомятся с музыкальными инструментами и танцами, попробуют элементы',
      middle: 'Изучат особенности музыкальных традиций разных народов',
      senior: 'Проанализируют роль музыки в сохранении культурной идентичности',
    },
    intros: {
      elementary: 'Аудиозагадка: угадать инструмент по звучанию',
      middle: 'Видео выступления ансамбля + обсуждение особенностей',
      senior: 'Сравнение музыкальных традиций: общее и уникальное',
    },
    activities: {
      elementary: [
        { name: 'Инструменты народов', desc: 'Знакомство с домрой, кураем, хомусом, шоором', time: 7, tools: ['audio', 'projector'] },
        { name: 'Танцевальная минутка', desc: 'Разучивание простых танцевальных движений', time: 8, tools: ['video', 'audio'] },
      ],
      middle: [
        { name: 'Музыкальное исследование', desc: 'Группы изучают инструменты одного народа', time: 12, tools: ['phones', 'computer'] },
        { name: 'Создай плейлист', desc: 'Подобрать музыку разных народов', time: 10, tools: ['phones'] },
        { name: 'Презентация плейлиста', desc: 'Представить свой выбор классу', time: 8, tools: ['audio'] },
      ],
      senior: [
        { name: 'Анализ традиций', desc: 'Роль музыки в ритуалах и праздниках', time: 15, tools: ['computer', 'board'] },
        { name: 'Проект', desc: 'Создание цифрового музея музыкальных инструментов', time: 20, tools: ['phones', 'quiz'] },
        { name: 'Дискуссия', desc: '«Этно-музыка в современном мире»: перспективы', time: 15, tools: [] },
      ],
    },
    reflections: {
      elementary: 'Рисунок: «Инструмент, который понравился»',
      middle: 'Опрос: «Какую музыку добавлю в свой плейлист?»',
      senior: 'Рефлексия: «Музыка как язык межкультурной коммуникации»',
    },
    conclusions: {
      elementary: 'Музыка и танцы — это весело и объединяет всех',
      middle: 'Музыкальные традиции уникальны для каждого народа',
      senior: 'Музыка — универсальный язык, сохраняющий культурное наследие',
    },
  },
  {
    id: 6,
    topicTags: ['crafts'],
    peopleTags: ['russian', 'khokhloma', 'gzhel', 'dymkovo', 'mari', 'udmurt'],
    baseTitle: 'Народные промыслы: искусство предков',
    goals: {
      elementary: 'Узнают о известных промыслах, попробуют создать узор',
      middle: 'Изучат технологии и символику промыслов',
      senior: 'Проанализируют экономические аспекты сохранения промыслов',
    },
    intros: {
      elementary: 'Выставка изделий (или фото): хохлома, гжель, дымка',
      middle: 'Видео о процессе создания изделия промысла',
      senior: 'Карта промыслов России + обсуждение географии',
    },
    activities: {
      elementary: [
        { name: 'Знакомство с промыслами', desc: 'Презентация о хохломе, гжели, дымковской игрушке', time: 7, tools: ['projector', 'board'] },
        { name: 'Мастер-класс', desc: 'Рисование узора в стиле выбранного промысла', time: 8, tools: ['print'] },
      ],
      middle: [
        { name: 'Исследование промысла', desc: 'Группы изучают историю и технологию одного промысла', time: 12, tools: ['phones', 'computer'] },
        { name: 'Создай эскиз', desc: 'Разработать свой узор в традициях промысла', time: 13, tools: ['print'] },
        { name: 'Выставка работ', desc: 'Представить эскизы и объяснить выбор элементов', time: 5, tools: [] },
      ],
      senior: [
        { name: 'Аналитический проект', desc: 'Проблемы и перспективы народных промыслов сегодня', time: 20, tools: ['computer', 'board'] },
        { name: 'Бизнес-кейс', desc: 'Разработать стратегию продвижения промысла', time: 20, tools: ['phones'] },
        { name: 'Презентация стратегий', desc: 'Защита проектов', time: 15, tools: ['projector'] },
      ],
    },
    reflections: {
      elementary: 'Голосование: «Какой промысел понравился больше?»',
      middle: 'Опрос: «Что самое сложное в создании узора?»',
      senior: 'Эссе: «Как сохранить промыслы для будущих поколений?»',
    },
    conclusions: {
      elementary: 'Народные мастера создают красивые и уникальные вещи',
      middle: 'Каждый промысел имеет свою технологию и символику',
      senior: 'Народные промыслы нуждаются в поддержке и адаптации к современности',
    },
  },
  {
    id: 7,
    topicTags: ['architecture'],
    peopleTags: ['russian', 'buryat', 'kalmyk', 'yakut', 'dagestan', 'chechen'],
    baseTitle: 'Дома народов России: архитектура и традиции',
    goals: {
      elementary: 'Узнают о разных типах жилищ, поймут связь с климатом',
      middle: 'Изучат особенности архитектуры разных регионов',
      senior: 'Проанализируют влияние культуры и религии на архитектуру',
    },
    intros: {
      elementary: 'Загадки о домах: изба, юрта, чум — угадать по описанию',
      middle: 'Виртуальная экскурсия по музею архитектуры',
      senior: 'Сравнительный анализ архитектурных элементов разных культур',
    },
    activities: {
      elementary: [
        { name: 'Путешествие по России', desc: 'Презентация: изба, юрта, чум, сакля', time: 7, tools: ['projector', 'board'] },
        { name: 'Конструктор', desc: 'Собрать модель жилища из предложенных элементов', time: 8, tools: ['phones', 'quiz'] },
      ],
      middle: [
        { name: 'Архитектурное бюро', desc: 'Группы изучают жилище одного народа', time: 12, tools: ['phones', 'computer'] },
        { name: 'Макетирование', desc: 'Создать эскиз или макет жилища', time: 13, tools: ['print'] },
        { name: 'Защита проекта', desc: 'Объяснить выбор материалов и конструкции', time: 5, tools: [] },
      ],
      senior: [
        { name: 'Исследование', desc: 'Влияние религии и климата на архитектуру', time: 15, tools: ['computer', 'board'] },
        { name: 'Сравнительный анализ', desc: 'Традиционное vs современное жильё', time: 15, tools: ['board'] },
        { name: 'Проект', desc: 'Концепция этно-отеля с элементами традиционной архитектуры', time: 20, tools: ['phones', 'computer'] },
      ],
    },
    reflections: {
      elementary: 'Рисунок: «Дом моей мечты с национальными элементами»',
      middle: 'Опрос: «Какое жилище показалось самым интересным?»',
      senior: 'Рефлексия: «Архитектура как отражение мировоззрения»',
    },
    conclusions: {
      elementary: 'Дома разных народов отличаются, но все созданы для уюта',
      middle: 'Архитектура зависит от климата, материалов и традиций',
      senior: 'Традиционная архитектура хранит мудрость предков о гармонии с природой',
    },
  },
  {
    id: 8,
    topicTags: ['folklore', 'legends'],
    peopleTags: ['russian', 'karelian', 'udmurt', 'mari', 'chuvash'],
    baseTitle: 'Сказки и былины народов России',
    goals: {
      elementary: 'Послушают сказки, узнают героев фольклора',
      middle: 'Изучат особенности фольклора разных народов, найдут общее',
      senior: 'Проанализируют архетипы и сюжеты в фольклоре',
    },
    intros: {
      elementary: 'Аудиосказка: отрывок из русской или карельской сказки',
      middle: 'Галерея героев фольклора: угадать сказку по изображению',
      senior: 'Сравнение сюжетов сказок разных народов',
    },
    activities: {
      elementary: [
        { name: 'Сказочный час', desc: 'Чтение сказки с иллюстрациями', time: 7, tools: ['projector'] },
        { name: 'Герои сказок', desc: 'Игра: сопоставить героя и сказку', time: 8, tools: ['quiz', 'board'] },
      ],
      middle: [
        { name: 'Фольклорная экспедиция', desc: 'Группы изучают сказки одного народа', time: 12, tools: ['phones', 'computer'] },
        { name: 'Сравнительный анализ', desc: 'Найти общие мотивы в сказках разных народов', time: 10, tools: ['board'] },
        { name: 'Создай сказку', desc: 'Написать современную сказку с традиционными элементами', time: 8, tools: ['print'] },
      ],
      senior: [
        { name: 'Исследование архетипов', desc: 'Анализ персонажей по Юнгу в фольклоре', time: 15, tools: ['computer', 'board'] },
        { name: 'Литературная гостиная', desc: 'Чтение и анализ отрывков из эпосов', time: 20, tools: ['audio'] },
        { name: 'Дискуссия', desc: '«Фольклор в эпоху интернета»: где место традиций?', time: 15, tools: [] },
      ],
    },
    reflections: {
      elementary: 'Рисунок: «Любимый сказочный герой»',
      middle: 'Облако слов: «Какие ценности в сказках?»',
      senior: 'Эссе: «Почему сказки актуальны сегодня?»',
    },
    conclusions: {
      elementary: 'Сказки учат добру и справедливости',
      middle: 'Фольклор разных народов имеет много общего',
      senior: 'Сказки и былины — ключ к пониманию национальной души',
    },
  },
];

// Функция генерации сценариев
export function generateScenarios({ topic, people, ageGroup, duration, selectedTools }) {
  const scenarios = [];
  
  // Фильтруем шаблоны по теме и народу
  const matchedTemplates = scenarioTemplates.filter(template => {
    const topicMatch = template.topicTags.includes(topic);
    const peopleMatch = template.peopleTags.includes(people);
    return topicMatch || peopleMatch;
  });

  // Если найдено мало совпадений, берём любые подходящие по теме
  let templatesToUse = matchedTemplates.length >= 3 
    ? matchedTemplates 
    : scenarioTemplates.filter(t => t.topicTags.includes(topic));

  // Если всё ещё мало, берём первые 5 шаблонов
  if (templatesToUse.length < 3) {
    templatesToUse = scenarioTemplates;
  }

  // Перемешиваем и берём до 5
  const shuffled = templatesToUse.sort(() => Math.random() - 0.5).slice(0, 5);

  const ageData = ageGroups.find(a => a.id === ageGroup);
  const durationData = durations.find(d => d.id === duration);

  shuffled.forEach((template, index) => {
    const activities = template.activities[ageGroup] || template.activities.middle;
    
    // Фильтруем активности по доступным инструментам
    const filteredActivities = activities.filter(act => {
      if (!selectedTools || selectedTools.length === 0) return true;
      if (act.tools.length === 0) return true;
      return act.tools.some(tool => selectedTools.includes(tool));
    });

    // Если после фильтрации ничего не осталось, берём оригинальные
    const finalActivities = filteredActivities.length > 0 ? filteredActivities : activities;

    // Рассчитываем время
    const totalTime = finalActivities.reduce((sum, act) => sum + act.time, 0);
    const timeCoefficient = durationData ? durationData.minutes / Math.max(totalTime, 15) : 1;

    const scenario = {
      id: `${template.id}-${Date.now()}-${index}`,
      title: template.baseTitle,
      subtitle: `${ageData?.name || 'Для всех возрастов'} • ${durationData?.name || '45 минут'}`,
      ageRange: ageData?.age || '6-18 лет',
      goal: template.goals[ageGroup] || template.goals.middle,
      intro: template.intros[ageGroup] || template.intros.middle,
      activities: finalActivities.map(act => ({
        ...act,
        time: Math.round(act.time * timeCoefficient),
        availableTools: act.tools.map(t => tools.find(tool => tool.id === t)).filter(Boolean),
      })),
      reflection: template.reflections[ageGroup] || template.reflections.middle,
      conclusion: template.conclusions[ageGroup] || template.conclusions.senior,
      duration: durationData?.minutes || 45,
      people: peoples.find(p => p.id === people)?.name || 'Народы России',
      topic: topics.find(t => t.id === topic)?.name || 'Культура',
    };

    scenarios.push(scenario);
  });

  return scenarios;
}
