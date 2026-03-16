export const revenueData = [
  { name: 'Сен', total: 120000 },
  { name: 'Окт', total: 180000 },
  { name: 'Ноя', total: 250000 },
  { name: 'Дек', total: 420000 },
  { name: 'Янв', total: 380000 },
  { name: 'Фев', total: 510000 },
  { name: 'Мар', total: 680000 },
];

export const studentsCRM = [
  {
    id: "s1",
    name: "Мария Иванова",
    email: "maria.iv@example.com",
    avatar: "https://picsum.photos/seed/s1/100/100",
    course: "Машинное вязание с нуля",
    plan: "PRO",
    progress: 85,
    status: "active",
    lastActive: "Сегодня, 10:42",
  },
  {
    id: "s2",
    name: "Елена Смирнова",
    email: "elena.sm@example.com",
    avatar: "https://picsum.photos/seed/s2/100/100",
    course: "Идеальный свитер: PRO",
    plan: "PRO",
    progress: 40,
    status: "active",
    lastActive: "Вчера, 18:15",
  },
  {
    id: "s3",
    name: "Анна Петрова",
    email: "anna.p@example.com",
    avatar: "https://picsum.photos/seed/s3/100/100",
    course: "Машинное вязание с нуля",
    plan: "FREE",
    progress: 6,
    status: "sleeping",
    lastActive: "3 дня назад",
  },
  {
    id: "s4",
    name: "Оксана Волкова",
    email: "oksana.v@example.com",
    avatar: "https://picsum.photos/seed/s4/100/100",
    course: "Мастерство Жаккарда",
    plan: "PRO",
    progress: 100,
    status: "completed",
    lastActive: "Неделю назад",
  },
  {
    id: "s5",
    name: "Светлана Козлова",
    email: "sveta.k@example.com",
    avatar: "https://picsum.photos/seed/s5/100/100",
    course: "Детский гардероб",
    plan: "PRO",
    progress: 15,
    status: "active",
    lastActive: "Сегодня, 09:10",
  },
];

export const curatorChats = [
  {
    id: "chat-1",
    studentId: "s1",
    studentName: "Мария Иванова",
    avatar: "https://picsum.photos/seed/s1/100/100",
    course: "Машинное вязание с нуля",
    lastMessage: "Подскажите, какую плотность выставить для кулирной глади?",
    time: "10:42",
    unread: 2,
    messages: [
      { id: "m1", sender: "student", text: "Здравствуйте! Я дошла до 3 урока.", time: "10:40" },
      { id: "m2", sender: "student", text: "Подскажите, какую плотность выставить для кулирной глади на Brother 895?", time: "10:42" },
    ]
  },
  {
    id: "chat-2",
    studentId: "s2",
    studentName: "Елена Смирнова",
    avatar: "https://picsum.photos/seed/s2/100/100",
    course: "Идеальный свитер: PRO",
    lastMessage: "Спасибо, теперь реглан получился идеальным!",
    time: "Вчера",
    unread: 0,
    messages: [
      { id: "m1", sender: "curator", text: "Елена, попробуйте делать убавки не в каждом 2-м, а в каждом 4-м ряду на этом участке.", time: "Вчера, 15:00" },
      { id: "m2", sender: "student", text: "Спасибо, теперь реглан получился идеальным!", time: "Вчера, 18:15" },
    ]
  },
  {
    id: "chat-3",
    studentId: "s5",
    studentName: "Светлана Козлова",
    avatar: "https://picsum.photos/seed/s5/100/100",
    course: "Детский гардероб",
    lastMessage: "Я отправила домашнее задание на проверку.",
    time: "09:10",
    unread: 1,
    messages: [
      { id: "m1", sender: "student", text: "Я отправила домашнее задание на проверку. Посмотрите, пожалуйста, пройму.", time: "09:10" },
    ]
  }
];

export const initialHomeworks = [
  {
    id: "hw-1",
    studentName: "Светлана Козлова",
    course: "Детский гардероб",
    lesson: "Урок 4. Пройма и горловина",
    status: "pending",
    date: "10 мин назад",
    image: "https://picsum.photos/seed/hw1/400/300",
  },
  {
    id: "hw-2",
    studentName: "Мария Иванова",
    course: "Машинное вязание с нуля",
    lesson: "Урок 3. Первое полотно",
    status: "pending",
    date: "1 час назад",
    image: "https://picsum.photos/seed/hw2/400/300",
  },
  {
    id: "hw-3",
    studentName: "Оксана Волкова",
    course: "Мастерство Жаккарда",
    lesson: "Урок 10. Финальный проект",
    status: "approved",
    date: "Вчера",
    image: "https://picsum.photos/seed/hw3/400/300",
  }
];
