// UrbanFit - Тестовые данные для платформы

// Тренеры (8 профилей по ТЗ)
export const trainers = [
  {
    id: 1,
    name: "Алексей Петров",
    age: 34,
    specialization: "функционалка",
    secondarySpecialties: ["кроссфит", "воркаут"],
    rating: 4.9,
    reviews: 156,
    photo: "https://i.pravatar.cc/150?img=11",
    photos: [
      "https://i.pravatar.cc/150?img=11",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400"
    ],
    price: 2000,
    price90: 2800,
    price120: 3500,
    location: "Москва",
    districts: ["Хамовники", "Парк Горького", "Лужники"],
    status: "online",
    experience: 7,
    description: "Сертифицированный тренер по функциональному тренингу и кроссфиту. Помогу достичь максимальной формы за минимальное время. Индивидуальный подход к каждому клиенту.",
    certificates: ["FPA (Ассоциация профессионалов фитнеса)", "CrossFit Level 1", "TRX Suspension Training"],
    coordinates: [55.7297, 37.6014],
    availableSlots: [
      { date: "2026-03-18", time: "10:00", available: true },
      { date: "2026-03-18", time: "12:00", available: true },
      { date: "2026-03-18", time: "18:00", available: false },
      { date: "2026-03-19", time: "09:00", available: true },
      { date: "2026-03-19", time: "11:00", available: true },
      { date: "2026-03-20", time: "10:00", available: true },
    ],
    reviewsList: [
      { id: 1, clientName: "Анна К.", rating: 5, date: "2026-03-15", text: "Занимаюсь с Алексеем уже 2 месяца. Результаты потрясающие — минус 8 кг и плюс уверенность в себе! Тренировки проходят в Парке Горького, всегда разная локация, не скучно. Рекомендую!" },
      { id: 2, clientName: "Михаил Д.", rating: 5, date: "2026-03-10", text: "Профессиональный подход. Алексей составляет программу под мой уровень, следит за техникой. Через месяц вижу прогресс в силе и выносливости." },
      { id: 3, clientName: "Екатерина С.", rating: 4, date: "2026-03-05", text: "Хороший тренер, но иногда опаздывает на 5-10 минут. В остальном всё отлично, тренировки эффективные." }
    ]
  },
  {
    id: 2,
    name: "Мария Иванова",
    age: 29,
    specialization: "йога",
    secondarySpecialties: ["стретчинг", "пилатес"],
    rating: 4.8,
    reviews: 98,
    photo: "https://i.pravatar.cc/150?img=5",
    photos: [
      "https://i.pravatar.cc/150?img=5",
      "https://images.unsplash.com/photo-1544367563-12123d8965cd?w=400",
      "https://images.unsplash.com/photo-1599447421405-0c1a11438363?w=400"
    ],
    price: 1800,
    price90: 2500,
    price120: 3200,
    location: "Москва",
    districts: ["Патриаршие", "Пресня", "Краснопресненская"],
    status: "online",
    experience: 5,
    description: "Йога и стретчинг для всех уровней. Помогу обрести гибкость, баланс и внутреннюю гармонию. Занятия на свежем воздухе в живописных местах Москвы.",
    certificates: ["Yoga Alliance RYT-200", "FPA Инструктор йоги", "Pilates Method Alliance"],
    coordinates: [55.7639, 37.6039],
    availableSlots: [
      { date: "2026-03-18", time: "08:00", available: true },
      { date: "2026-03-18", time: "19:00", available: true },
      { date: "2026-03-19", time: "07:00", available: true },
      { date: "2026-03-19", time: "18:00", available: true },
      { date: "2026-03-20", time: "09:00", available: false },
    ],
    reviewsList: [
      { id: 1, clientName: "Ольга П.", rating: 5, date: "2026-03-12", text: "Мария — замечательный тренер! После месяца занятий исчезли боли в спине, улучшилась растяжка." },
      { id: 2, clientName: "Ирина В.", rating: 5, date: "2026-03-08", text: "Атмосфера на тренировках потрясающая. Мария создаёт уютную обстановку, даже на улице." }
    ]
  },
  {
    id: 3,
    name: "Дмитрий Соколов",
    age: 32,
    specialization: "воркаут",
    secondarySpecialties: ["калистеника", "функционалка"],
    rating: 4.9,
    reviews: 184,
    photo: "https://i.pravatar.cc/150?img=3",
    photos: [
      "https://i.pravatar.cc/150?img=3",
      "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=400",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400"
    ],
    price: 2200,
    price90: 3000,
    price120: 3800,
    location: "Москва",
    districts: ["Сокольники", "ВДНХ", "Алексеевский"],
    status: "online",
    experience: 6,
    description: "Воркаут и калистеника — научу владеть своим телом. От новичка до продвинутого уровня. Тренировки в парках Сокольников и ВДНХ.",
    certificates: ["World Calisthenics Federation", "FPA Персональный тренер", "Kettlebell Sport Coach"],
    coordinates: [55.7839, 37.7539],
    availableSlots: [
      { date: "2026-03-18", time: "10:00", available: true },
      { date: "2026-03-18", time: "17:00", available: true },
      { date: "2026-03-19", time: "10:00", available: true },
      { date: "2026-03-19", time: "16:00", available: false },
      { date: "2026-03-20", time: "11:00", available: true },
    ],
    reviewsList: [
      { id: 1, clientName: "Андрей М.", rating: 5, date: "2026-03-14", text: "Научился делать выход силой за 3 недели! Дмитрий отлично объясняет технику." },
      { id: 2, clientName: "Павел К.", rating: 5, date: "2026-03-09", text: "Лучший тренер по воркауту в Москве. Прогресс чувствуется после каждой тренировки." }
    ]
  },
  {
    id: 4,
    name: "Елена Козлова",
    age: 31,
    specialization: "бег",
    secondarySpecialties: ["выносливость", "похудение"],
    rating: 4.7,
    reviews: 112,
    photo: "https://i.pravatar.cc/150?img=9",
    photos: [
      "https://i.pravatar.cc/150?img=9",
      "https://images.unsplash.com/photo-1552674605-469523170d9e?w=400",
      "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=400"
    ],
    price: 1600,
    price90: 2200,
    price120: 2800,
    location: "Москва",
    districts: ["Крылатское", "Фили", "Кунцево"],
    status: "offline",
    experience: 4,
    description: "Беговые тренировки для всех уровней. Подготовка к марафонам, улучшение техники, развитие выносливости. Занятия в Крылатском и Филёвском парке.",
    certificates: ["RRCA Running Coach", "FPA Беговой тренер", "Marathon Training Specialist"],
    coordinates: [55.7239, 37.3839],
    availableSlots: [
      { date: "2026-03-18", time: "07:00", available: true },
      { date: "2026-03-18", time: "18:00", available: true },
      { date: "2026-03-19", time: "06:30", available: true },
      { date: "2026-03-20", time: "07:00", available: true },
    ],
    reviewsList: [
      { id: 1, clientName: "Сергей Л.", rating: 5, date: "2026-03-11", text: "Подготовилась с Еленой к полумарафону за 2 месяца! Пробежала 21 км без проблем." }
    ]
  },
  {
    id: 5,
    name: "Андрей Волков",
    age: 36,
    specialization: "силовые",
    secondarySpecialties: ["набор массы", "пауэрлифтинг"],
    rating: 4.8,
    reviews: 145,
    photo: "https://i.pravatar.cc/150?img=13",
    photos: [
      "https://i.pravatar.cc/150?img=13",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400",
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400"
    ],
    price: 2500,
    price90: 3400,
    price120: 4200,
    location: "Москва",
    districts: ["Центральный", "Арбат", "Пресненский"],
    status: "online",
    experience: 8,
    description: "Силовые тренировки на уличных площадках. Набор мышечной массы, развитие силы. Работа с собственным весом и дополнительным отягощением.",
    certificates: ["NSCA-CPT", "FPA Силовой тренинг", "Powerlifting Coach Level 2"],
    coordinates: [55.7489, 37.5939],
    availableSlots: [
      { date: "2026-03-18", time: "11:00", available: true },
      { date: "2026-03-18", time: "19:00", available: false },
      { date: "2026-03-19", time: "12:00", available: true },
      { date: "2026-03-20", time: "11:00", available: true },
    ],
    reviewsList: [
      { id: 1, clientName: "Максим Р.", rating: 5, date: "2026-03-13", text: "Набрал 5 кг мышц за 2 месяца. Андрей знает своё дело!" }
    ]
  },
  {
    id: 6,
    name: "Ольга Морозова",
    age: 33,
    specialization: "пилатес",
    secondarySpecialties: ["реабилитация", "йога"],
    rating: 4.9,
    reviews: 87,
    photo: "https://i.pravatar.cc/150?img=10",
    photos: [
      "https://i.pravatar.cc/150?img=10",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400",
      "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=400"
    ],
    price: 2300,
    price90: 3100,
    price120: 3900,
    location: "Москва",
    districts: ["Замоскворечье", "Даниловский", "Октябрьская"],
    status: "online",
    experience: 6,
    description: "Пилатес и реабилитационные тренировки. Восстановление после травм, укрепление глубоких мышц, улучшение осанки.",
    certificates: ["Balanced Body Pilates", "FPA Реабилитационный тренинг", "Postural Restoration Institute"],
    coordinates: [55.7409, 37.6239],
    availableSlots: [
      { date: "2026-03-18", time: "09:00", available: true },
      { date: "2026-03-18", time: "15:00", available: true },
      { date: "2026-03-19", time: "10:00", available: true },
      { date: "2026-03-20", time: "09:00", available: true },
    ],
    reviewsList: [
      { id: 1, clientName: "Наталья Б.", rating: 5, date: "2026-03-10", text: "После родов восстановила спину благодаря Ольге. Профессиональный подход!" }
    ]
  },
  {
    id: 7,
    name: "Игорь Новиков",
    age: 28,
    specialization: "кроссфит",
    secondarySpecialties: ["HIIT", "функционалка"],
    rating: 4.6,
    reviews: 76,
    photo: "https://i.pravatar.cc/150?img=14",
    photos: [
      "https://i.pravatar.cc/150?img=14",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400",
      "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=400"
    ],
    price: 1900,
    price90: 2600,
    price120: 3300,
    location: "Москва",
    districts: ["Щукино", "Строгино", "Тушино"],
    status: "online",
    experience: 3,
    description: "Высокоинтенсивные тренировки для тех, кто любит вызовы. Кроссфит на улице — максимум результата за минимальное время.",
    certificates: ["CrossFit Level 1", "FPA Функциональный тренинг"],
    coordinates: [55.7539, 37.4339],
    availableSlots: [
      { date: "2026-03-18", time: "18:00", available: true },
      { date: "2026-03-19", time: "19:00", available: true },
      { date: "2026-03-20", time: "18:00", available: true },
    ],
    reviewsList: [
      { id: 1, clientName: "Артём В.", rating: 5, date: "2026-03-08", text: "Жёсткие тренировки, но результат того стоит. Минус 10 кг за 2 месяца!" }
    ]
  },
  {
    id: 8,
    name: "Наталья Федорова",
    age: 30,
    specialization: "йога",
    secondarySpecialties: ["медитация", "стретчинг"],
    rating: 4.8,
    reviews: 94,
    photo: "https://i.pravatar.cc/150?img=20",
    photos: [
      "https://i.pravatar.cc/150?img=20",
      "https://images.unsplash.com/photo-1544367563-12123d8965cd?w=400",
      "https://images.unsplash.com/photo-1593164842264-85460449a6a6?w=400"
    ],
    price: 2000,
    price90: 2700,
    price120: 3400,
    location: "Москва",
    districts: ["Царицыно", "Бирюлёво", "Чертаново"],
    status: "offline",
    experience: 5,
    description: "Йога и медитация на природе. Обретение внутреннего баланса, развитие гибкости и силы. Групповые и индивидуальные занятия.",
    certificates: ["Yoga Alliance RYT-300", "Mindfulness Meditation Teacher", "FPA Йога-терапевт"],
    coordinates: [55.6139, 37.7339],
    availableSlots: [
      { date: "2026-03-18", time: "08:00", available: true },
      { date: "2026-03-18", time: "17:00", available: true },
      { date: "2026-03-19", time: "08:00", available: true },
      { date: "2026-03-20", time: "09:00", available: true },
    ],
    reviewsList: [
      { id: 1, clientName: "Елена Т.", rating: 5, date: "2026-03-12", text: "После тренировок с Натальей ушла тревожность, улучшился сон. Рекомендую!" }
    ]
  }
];

// Площадки (10 локаций Москвы по ТЗ)
export const locations = [
  {
    id: 1,
    name: "Парк Горького — Воркаут-зона",
    address: "ул. Крымский Вал, 9",
    coordinates: [55.7297, 37.6014],
    district: "Хамовники",
    rating: 4.8,
    safetyRating: 9,
    lightRating: 8,
    crowdLevel: "высокий",
    crowdByTime: { morning: "средний", day: "высокий", evening: "высокий", night: "низкий" },
    equipment: ["турники", "брусья", "скамьи", "шведская стенка", "канат"],
    surface: "резиновая крошка",
    facilities: ["раздевалка", "туалет", "вода", "навес"],
    photo: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400",
    photos: [
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400",
      "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=400"
    ],
    aiComment: "Идеальное место для функциональных тренировок. Хорошее освещение, много оборудования. Вечером бывает людно."
  },
  {
    id: 2,
    name: "Воробьёвы горы — Смотровая площадка",
    address: "Университетская наб., 1",
    coordinates: [55.7039, 37.5339],
    district: "Гагаринский",
    rating: 4.7,
    safetyRating: 8,
    lightRating: 7,
    crowdLevel: "средний",
    crowdByTime: { morning: "низкий", day: "высокий", evening: "средний", night: "низкий" },
    equipment: ["открытая площадка", "вид на город", "скамьи"],
    surface: "плитка",
    facilities: ["туалет", "вода", "парковка"],
    photo: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400",
    photos: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400",
      "https://images.unsplash.com/photo-1544367563-12123d8965cd?w=400"
    ],
    aiComment: "Живописное место с панорамным видом. Днём много туристов, утром — идеально для йоги и растяжки."
  },
  {
    id: 3,
    name: "Сокольники — Беговая дорожка",
    address: "Сокольнический вал, 1",
    coordinates: [55.7839, 37.7539],
    district: "Сокольники",
    rating: 4.8,
    safetyRating: 9,
    lightRating: 9,
    crowdLevel: "низкий",
    crowdByTime: { morning: "низкий", day: "средний", evening: "средний", night: "низкий" },
    equipment: ["беговая дорожка", "велодорожка", "освещение", "разметка"],
    surface: "асфальт",
    facilities: ["туалет", "вода", "раздевалка", "прокат инвентаря"],
    photo: "https://images.unsplash.com/photo-1552674605-469523170d9e?w=400",
    photos: [
      "https://images.unsplash.com/photo-1552674605-469523170d9e?w=400",
      "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=400"
    ],
    aiComment: "Отличное место для беговых тренировок. Ровная дорожка, хорошее освещение, мало людей по утрам."
  },
  {
    id: 4,
    name: "Патриаршие пруды",
    address: "Малая Бронная ул.",
    coordinates: [55.7639, 37.6039],
    district: "Пресненский",
    rating: 4.6,
    safetyRating: 9,
    lightRating: 8,
    crowdLevel: "средний",
    crowdByTime: { morning: "низкий", day: "средний", evening: "высокий", night: "средний" },
    equipment: ["скамьи", "ровные дорожки", "открытые площадки"],
    surface: "плитка",
    facilities: ["туалет", "кафе рядом"],
    photo: "https://images.unsplash.com/photo-1574680096141-1cddd32e04ca?w=400",
    photos: [
      "https://images.unsplash.com/photo-1574680096141-1cddd32e04ca?w=400",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400"
    ],
    aiComment: "Атмосферное место в центре. Подходит для йоги и лёгких тренировок. Вечером много гуляющих."
  },
  {
    id: 5,
    name: "ВДНХ — Спортивная площадка",
    address: "просп. Мира, 119",
    coordinates: [55.8239, 37.6339],
    district: "Останкинский",
    rating: 4.8,
    safetyRating: 8,
    lightRating: 9,
    crowdLevel: "высокий",
    crowdByTime: { morning: "средний", day: "высокий", evening: "высокий", night: "низкий" },
    equipment: ["турники", "брусья", "пресс", "растяжка", "воркаут-комплекс"],
    surface: "резиновая крошка",
    facilities: ["туалет", "вода", "раздевалка", "парковка"],
    photo: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400",
    photos: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400",
      "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=400"
    ],
    aiComment: "Современная оборудованная площадка. В выходные очень людно, лучше приходить утром."
  },
  {
    id: 6,
    name: "Нескучный сад",
    address: "ул. Академика Петровского",
    coordinates: [55.7189, 37.5739],
    district: "Гагаринский",
    rating: 4.7,
    safetyRating: 9,
    lightRating: 7,
    crowdLevel: "низкий",
    crowdByTime: { morning: "низкий", day: "низкий", evening: "средний", night: "низкий" },
    equipment: ["разноуровневые площадки", "скамьи", "тропы"],
    surface: "грунт, плитка",
    facilities: ["туалет", "вода", "кафе"],
    photo: "https://images.unsplash.com/photo-1544367563-12123d8965cd?w=400",
    photos: [
      "https://images.unsplash.com/photo-1544367563-12123d8965cd?w=400",
      "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=400"
    ],
    aiComment: "Тихое зелёное место в центре. Мало людей, хорошая безопасность. Подходит для всех типов тренировок."
  },
  {
    id: 7,
    name: "Филёвский парк — Калистеника",
    address: "ул. Большая Филевская, 22",
    coordinates: [55.7539, 37.4339],
    district: "Филёвский парк",
    rating: 4.7,
    safetyRating: 8,
    lightRating: 8,
    crowdLevel: "низкий",
    crowdByTime: { morning: "низкий", day: "низкий", evening: "средний", night: "низкий" },
    equipment: ["турники", "брусья", "канат", "кольца", "скамьи"],
    surface: "резиновая крошка",
    facilities: ["туалет", "вода"],
    photo: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=400",
    photos: [
      "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=400",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400"
    ],
    aiComment: "Специализированная площадка для калистеники. Тихо, спокойно, хорошее оборудование."
  },
  {
    id: 8,
    name: "Крылатские холмы — Велотрек",
    address: "ул. Крылатские Холмы, 1",
    coordinates: [55.7239, 37.3839],
    district: "Крылатское",
    rating: 4.9,
    safetyRating: 9,
    lightRating: 9,
    crowdLevel: "низкий",
    crowdByTime: { morning: "низкий", day: "средний", evening: "низкий", night: "низкий" },
    equipment: ["велотрек", "беговая дорожка", "воркаут", "турники"],
    surface: "асфальт, резиновая крошка",
    facilities: ["туалет", "вода", "раздевалка", "парковка", "кафе"],
    photo: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400",
    photos: [
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400",
      "https://images.unsplash.com/photo-1552674605-469523170d9e?w=400"
    ],
    aiComment: "Одна из лучших площадок Москвы. Идеально для бега и воркаута. Всегда чисто и безопасно."
  },
  {
    id: 9,
    name: "Хамовники — Йога-площадка",
    address: "ул. Льва Толстого, 8",
    coordinates: [55.7339, 37.5873],
    district: "Хамовники",
    rating: 4.6,
    safetyRating: 9,
    lightRating: 8,
    crowdLevel: "низкий",
    crowdByTime: { morning: "низкий", day: "низкий", evening: "средний", night: "низкий" },
    equipment: ["деревянный настил", "навес", "коврики", "скамьи"],
    surface: "дерево",
    facilities: ["туалет", "вода", "раздевалка"],
    photo: "https://images.unsplash.com/photo-1593164842264-85460449a6a6?w=400",
    photos: [
      "https://images.unsplash.com/photo-1593164842264-85460449a6a6?w=400",
      "https://images.unsplash.com/photo-1544367563-12123d8965cd?w=400"
    ],
    aiComment: "Специализированная площадка для йоги. Деревянный настил, навес от дождя. Тихое уютное место."
  },
  {
    id: 10,
    name: "Покровское-Стрешнево — Главная поляна",
    address: "ул. Вилиса Лациса, 42",
    coordinates: [55.7889, 37.4539],
    district: "Тушино",
    rating: 4.7,
    safetyRating: 8,
    lightRating: 7,
    crowdLevel: "низкий",
    crowdByTime: { morning: "низкий", day: "низкий", evening: "низкий", night: "низкий" },
    equipment: ["открытая поляна", "скамьи", "тропы"],
    surface: "трава, грунт",
    facilities: ["туалет", "вода", "парковка"],
    photo: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=400",
    photos: [
      "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=400",
      "https://images.unsplash.com/photo-1544367563-12123d8965cd?w=400"
    ],
    aiComment: "Большая открытая поляна в лесопарке. Идеально для функциональных тренировок на природе. Всегда мало людей."
  }
];

// Цели тренировок
export const workoutGoals = [
  { id: "похудение", name: "Похудение", icon: "🔥", description: "Снижение веса, сжигание калорий" },
  { id: "набор", name: "Набор массы", icon: "💪", description: "Увеличение мышечной массы" },
  { id: "сила", name: "Развитие силы", icon: "🏋️", description: "Увеличение силовых показателей" },
  { id: "выносливость", name: "Выносливость", icon: "🏃", description: "Улучшение кардио-выносливости" },
  { id: "растяжка", name: "Растяжка", icon: "🧘", description: "Гибкость и мобильность" },
  { id: "поддержание", name: "Поддержание формы", icon: "✨", description: "Тонус и общее состояние" }
];

// Специализации тренеров
export const specializations = [
  { id: "функционалка", name: "Функционалка", icon: "🤸" },
  { id: "йога", name: "Йога", icon: "🧘" },
  { id: "воркаут", name: "Воркаут", icon: "💪" },
  { id: "бег", name: "Бег", icon: "🏃" },
  { id: "силовые", name: "Силовые", icon: "🏋️" },
  { id: "пилатес", name: "Пилатес", icon: "🌿" },
  { id: "кроссфит", name: "Кроссфит", icon: "🔥" },
  { id: "стретчинг", name: "Стретчинг", icon: "🤸‍♀️" }
];

// Районы Москвы
export const districts = [
  "Хамовники",
  "Парк Горького",
  "Патриаршие",
  "Пресня",
  "Сокольники",
  "ВДНХ",
  "Центральный",
  "Арбат",
  "Замоскворечье",
  "Крылатское",
  "Фили",
  "Щукино",
  "Строгино",
  "Царицыно",
  "Тушино",
  "Гагаринский"
];

// Текущий пользователь (клиент)
export const currentUser = {
  id: 1,
  name: "Анна Соколова",
  email: "anna@example.com",
  phone: "+7 (999) 123-45-67",
  photo: "https://i.pravatar.cc/150?img=24",
  age: 28,
  district: "Сокол",
  goals: ["похудение", "поддержание"],
  preferredTime: "утро",
  balance: 15000,
  stats: {
    totalWorkouts: 24,
    caloriesBurned: 18500,
    activeMinutes: 3240,
    moneySpent: 52000,
    weightLoss: 8
  },
  completedWorkouts: 24,
  upcomingWorkouts: 2
};

// Текущий тренер (для кабинета тренера)
export const currentTrainer = {
  id: 1,
  name: "Алексей Петров",
  email: "alex@example.com",
  phone: "+7 (999) 111-22-33",
  photo: "https://i.pravatar.cc/150?img=11",
  specialization: "функционалка",
  rating: 4.9,
  reviews: 156,
  price: 2000,
  experience: 7,
  balance: 185000,
  stats: {
    totalWorkouts: 342,
    totalEarnings: 684000,
    activeClients: 28,
    completionRate: 98,
    avgRating: 4.9
  }
};

// Забронированные тренировки
export const bookings = [
  {
    id: 1,
    trainerId: 1,
    trainerName: "Алексей Петров",
    trainerPhoto: "https://i.pravatar.cc/150?img=11",
    locationId: 1,
    locationName: "Парк Горького — Воркаут-зона",
    locationAddress: "ул. Крымский Вал, 9",
    date: new Date(2026, 2, 18, 10, 0),
    duration: 60,
    price: 2000,
    status: "confirmed",
    paymentStatus: "escrow",
    paidAmount: 1000,
    remainingAmount: 1000
  },
  {
    id: 2,
    trainerId: 2,
    trainerName: "Мария Иванова",
    trainerPhoto: "https://i.pravatar.cc/150?img=5",
    locationId: 9,
    locationName: "Хамовники — Йога-площадка",
    locationAddress: "ул. Льва Толстого, 8",
    date: new Date(2026, 2, 20, 8, 0),
    duration: 90,
    price: 2500,
    status: "confirmed",
    paymentStatus: "escrow",
    paidAmount: 1250,
    remainingAmount: 1250
  }
];

// Прогресс клиента (дневник)
export const progressData = [
  { date: "2026-02-15", workouts: 1, calories: 450, minutes: 60, weight: 68 },
  { date: "2026-02-18", workouts: 1, calories: 520, minutes: 75, weight: 67.5 },
  { date: "2026-02-21", workouts: 1, calories: 480, minutes: 60, weight: 67 },
  { date: "2026-02-24", workouts: 1, calories: 600, minutes: 90, weight: 66.5 },
  { date: "2026-02-27", workouts: 1, calories: 550, minutes: 75, weight: 66 },
  { date: "2026-03-02", workouts: 1, calories: 490, minutes: 60, weight: 65.5 },
  { date: "2026-03-05", workouts: 2, calories: 980, minutes: 120, weight: 65 },
  { date: "2026-03-08", workouts: 1, calories: 520, minutes: 60, weight: 64.5 },
  { date: "2026-03-11", workouts: 1, calories: 580, minutes: 75, weight: 64 },
  { date: "2026-03-14", workouts: 1, calories: 500, minutes: 60, weight: 63.5 },
  { date: "2026-03-17", workouts: 2, calories: 1100, minutes: 135, weight: 63 }
];

// Статистика тренера
export const trainerStats = {
  weeklyBookings: [
    { day: "Пн", bookings: 3, earnings: 6000 },
    { day: "Вт", bookings: 5, earnings: 10000 },
    { day: "Ср", bookings: 4, earnings: 8000 },
    { day: "Чт", bookings: 6, earnings: 12000 },
    { day: "Пт", bookings: 4, earnings: 8000 },
    { day: "Сб", bookings: 2, earnings: 4000 },
    { day: "Вс", bookings: 1, earnings: 2000 }
  ],
  monthlyEarnings: [
    { month: "Янв", earnings: 95000, workouts: 48 },
    { month: "Фев", earnings: 112000, workouts: 56 },
    { month: "Мар", earnings: 85000, workouts: 42 }
  ],
  upcomingSessions: [
    { id: 1, clientName: "Анна Соколова", clientPhoto: "https://i.pravatar.cc/150?img=24", date: new Date(2026, 2, 18, 10, 0), location: "Парк Горького", status: "confirmed" },
    { id: 2, clientName: "Ольга Петрова", clientPhoto: "https://i.pravatar.cc/150?img=5", date: new Date(2026, 2, 18, 15, 0), location: "Воробьёвы горы", status: "confirmed" },
    { id: 3, clientName: "Дмитрий Козлов", clientPhoto: "https://i.pravatar.cc/150?img=3", date: new Date(2026, 2, 19, 10, 0), location: "Сокольники", status: "pending" }
  ]
};

// Сообщения чата
export const initialChats = {
  1: [
    { id: 1, sender: "trainer", text: "Привет! Готов к завтрашней тренировке? 💪", timestamp: new Date(Date.now() - 86400000) },
    { id: 2, sender: "client", text: "Да! Подтверждаю, до встречи завтра в 10:00 в Парке Горького!", timestamp: new Date(Date.now() - 86000000) },
    { id: 3, sender: "system", text: "📅 Запланированная тренировка\nЗавтра, 10:00\nПерсональная тренировка\nПарк Горького, главная площадка", timestamp: new Date(Date.now() - 85900000), isSystem: true },
    { id: 4, sender: "trainer", text: "Отлично! Возьмите с собой воду и полотенце. До завтра! 👋", timestamp: new Date(Date.now() - 85800000) },
  ],
  2: [
    { id: 1, sender: "trainer", text: "Здравствуйте! Вижу, вы интересовались йогой 🧘‍♀️", timestamp: new Date(Date.now() - 172800000) },
    { id: 2, sender: "client", text: "Да, хочу начать заниматься", timestamp: new Date(Date.now() - 172700000) },
    { id: 3, sender: "trainer", text: "Отлично! У меня есть места на этой неделе. Какое время вам подходит?", timestamp: new Date(Date.now() - 172600000) },
  ]
};

// Авто-ответы тренеров
export const trainerAutoResponses = {
  greeting: [
    "Привет! Рад вас видеть! 👋",
    "Здравствуйте! Готов к продуктивной тренировке!",
    "Приветствую! Как ваше настроение?"
  ],
  scheduling: [
    "Отличное время! Забронируем эту тренировку? 📅",
    "Подтверждаю доступность. Оформляем бронь?",
    "Это время свободно. Хотите забронировать?"
  ],
  pricing: [
    "Стоимость тренировки — {price}₽. 50% предоплата через эскроу.",
    "Цена занятия: {price}₽. Безопасная оплата через платформу.",
    "{price}₽ за тренировку. Гарантия возврата при отмене."
  ],
  motivation: [
    "Отлично! Вместе достигнем вашей цели! 💪",
    "Супер! Будет интенсивная тренировка! 🔥",
    "Замечательно! Готовьтесь к результату! ⭐"
  ],
  confirmation: [
    "Бронь подтверждена! До встречи на тренировке! 🎉",
    "Отлично! Жду вас на занятии! 📍",
    "Всё готово! Увидимся! 👍"
  ],
  weather: [
    "По прогнозу возможна плохая погода. Есть крытая площадка nearby.",
    "Если будет дождь, переместимся на запасную локацию.",
    "Следите за уведомлениями — если погода ухудшится, предложу альтернативу."
  ]
};

// Погодные данные (тестовые)
export const weatherData = {
  current: {
    temp: 18,
    condition: "sunny",
    conditionText: "Солнечно",
    humidity: 45,
    wind: 5,
    uvIndex: 6
  },
  forecast: [
    { date: "2026-03-18", tempMin: 14, tempMax: 20, condition: "sunny", precipitation: 0 },
    { date: "2026-03-19", tempMin: 12, tempMax: 18, condition: "cloudy", precipitation: 10 },
    { date: "2026-03-20", tempMin: 10, tempMax: 15, condition: "rain", precipitation: 80 },
    { date: "2026-03-21", tempMin: 13, tempMax: 19, condition: "partly-cloudy", precipitation: 20 },
    { date: "2026-03-22", tempMin: 15, tempMax: 22, condition: "sunny", precipitation: 0 }
  ]
};

// ИИ-веса для рекомендаций
export const mlWeights = {
  location: 0.30,
  weather: 0.25,
  crowd: 0.20,
  safety: 0.15,
  equipment: 0.10
};

// Уведомления
export const notifications = [
  {
    id: 1,
    type: "weather",
    title: "Изменение погоды",
    message: "В выбранном месте ожидается дождь через 1 час. Предлагаем переместиться на крытую площадку.",
    timestamp: new Date(),
    read: false
  },
  {
    id: 2,
    type: "booking",
    title: "Напоминание о тренировке",
    message: "Завтра в 10:00 тренировка с Алексеем Петровым",
    timestamp: new Date(Date.now() - 3600000),
    read: false
  },
  {
    id: 3,
    type: "promo",
    title: "Специальное предложение",
    message: "Скидка 20% на первую тренировку с новым тренером!",
    timestamp: new Date(Date.now() - 86400000),
    read: true
  }
];

// Функция для расчёта ИИ-рекомендации локации
export function calculateLocationScore(location, userGoal, preferredTime, weather) {
  let score = 0;
  
  // Безопасность (25%)
  score += (location.safetyRating / 10) * mlWeights.safety * 100;
  
  // Освещённость (15%)
  score += (location.lightRating / 10) * mlWeights.weather * 100;
  
  // Загруженность (20%)
  const crowdScores = { "низкий": 100, "средний": 60, "высокий": 30 };
  score += crowdScores[location.crowdLevel] * mlWeights.crowd / 100 * 100;
  
  // Оборудование под цель (10%)
  const goalEquipment = {
    "похудение": ["турники", "брусья", "открытая площадка"],
    "набор": ["турники", "брусья", "скамьи"],
    "растяжка": ["коврики", "настил", "скамьи"],
    "выносливость": ["беговая дорожка", "велодорожка"]
  };
  const matchingEquipment = location.equipment.filter(e => goalEquipment[userGoal]?.includes(e));
  score += (matchingEquipment.length / 3) * mlWeights.equipment * 100;
  
  // Погода (25%)
  if (weather.condition === "sunny") {
    score += 25;
  } else if (weather.condition === "cloudy") {
    score += 15;
  } else if (weather.condition === "rain") {
    score += location.facilities.includes("навес") ? 10 : 0;
  }
  
  return Math.round(score);
}

// Функция для подбора топ-3 рекомендаций
export function getAIRecommendations(user, trainersList, locationsList, weather) {
  const recommendations = [];
  
  // Подбор локации
  const scoredLocations = locationsList.map(loc => ({
    ...loc,
    aiScore: calculateLocationScore(loc, user.goals[0], user.preferredTime, weather)
  }));
  
  const topLocations = scoredLocations.sort((a, b) => b.aiScore - a.aiScore).slice(0, 3);
  
  // Подбор тренера
  const scoredTrainers = trainersList.map(trainer => {
    let score = 0;
    
    // Совпадение специализации с целью
    const goalSpecialtyMap = {
      "похудение": ["функционалка", "кроссфит", "бег"],
      "набор": ["силовые", "воркаут", "функционалка"],
      "растяжка": ["йога", "пилатес", "стретчинг"],
      "выносливость": ["бег", "кроссфит", "функционалка"]
    };
    
    if (goalSpecialtyMap[user.goals[0]]?.includes(trainer.specialization)) {
      score += 40;
    }
    
    // Рейтинг
    score += trainer.rating * 8;
    
    // Локация
    if (trainer.districts.includes(user.district)) {
      score += 20;
    }
    
    // Статус
    if (trainer.status === "online") {
      score += 10;
    }
    
    return { ...trainer, matchScore: Math.round(score) };
  });
  
  const topTrainers = scoredTrainers.sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);
  
  return {
    locations: topLocations,
    trainers: topTrainers,
    bestCombination: {
      location: topLocations[0],
      trainer: topTrainers.find(t => t.districts.includes(topLocations[0].district)) || topTrainers[0]
    }
  };
}
