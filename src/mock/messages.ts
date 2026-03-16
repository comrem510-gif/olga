export interface Message {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  avatar: string;
  text: string;
  timestamp: string;
  isCurator: boolean;
}

export const messages: Message[] = [
  {
    id: "msg-1",
    courseId: "machine-knitting-101",
    userId: "user-1",
    userName: "Мария С.",
    avatar: "https://picsum.photos/seed/maria/100/100",
    text: "Всем привет! Очень рада начать этот курс. Давно мечтала освоить машинное вязание.",
    timestamp: "10:00",
    isCurator: false,
  },
  {
    id: "msg-2",
    courseId: "machine-knitting-101",
    userId: "curator-1",
    userName: "Анна Иванова",
    avatar: "https://picsum.photos/seed/anna/100/100",
    text: "Добро пожаловать, Мария! Если будут вопросы по первому уроку - пишите сюда.",
    timestamp: "10:15",
    isCurator: true,
  },
  {
    id: "msg-3",
    courseId: "machine-knitting-101",
    userId: "user-2",
    userName: "Елена В.",
    avatar: "https://picsum.photos/seed/elena/100/100",
    text: "Подскажите, а какую пряжу лучше использовать для первых образцов?",
    timestamp: "11:30",
    isCurator: false,
  }
];
