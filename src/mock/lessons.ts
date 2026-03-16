export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  duration: string;
  videoUrl: string;
  poster?: string;
  isCompleted: boolean;
  order: number;
  hasHomework?: boolean;
  isLocked?: boolean;
}

export const lessons: Lesson[] = [
  {
    id: "lesson-1",
    courseId: "machine-knitting-101",
    title: "Знакомство с вязальной машиной",
    description: "В этом уроке мы познакомимся с устройством вязальной машины, ее основными узлами и принципом работы.",
    duration: "15:20",
    videoUrl: "https://vkvideo.ru/video_ext.php?oid=-98884524&id=456239596&hash=ad5ef8bd7921658d&hd=3",
    poster: "https://portfolio.slepovmedia.ru/bg/mash.jpg",
    isCompleted: true,
    order: 1,
    hasHomework: false,
    isLocked: false,
  },
  {
    id: "lesson-2",
    courseId: "machine-knitting-101",
    title: "Набор петель",
    description: "Изучаем различные способы набора петель на вязальной машине: обвитием, косичкой, заработок.",
    duration: "22:45",
    videoUrl: "https://vkvideo.ru/video_ext.php?oid=-98884524&id=456239596&hash=ad5ef8bd7921658d&hd=3",
    poster: "https://portfolio.slepovmedia.ru/bg/mash.jpg",
    isCompleted: false,
    order: 2,
    hasHomework: true,
    isLocked: false,
  },
  {
    id: "lesson-3",
    courseId: "machine-knitting-101",
    title: "Первое полотно",
    description: "Вяжем наше первое кулирное полотно. Учимся контролировать натяжение нити и оттяжку.",
    duration: "30:10",
    videoUrl: "https://vkvideo.ru/video_ext.php?oid=-98884524&id=456239596&hash=ad5ef8bd7921658d&hd=3",
    poster: "https://portfolio.slepovmedia.ru/bg/mash.jpg",
    isCompleted: false,
    order: 3,
    hasHomework: true,
    isLocked: false,
  },
  {
    id: "lesson-4",
    courseId: "machine-knitting-101",
    title: "Убавки и прибавки петель",
    description: "Формирование контура изделия. Декоративные и простые убавки.",
    duration: "25:00",
    videoUrl: "",
    isCompleted: false,
    order: 4,
    hasHomework: true,
    isLocked: true,
  },
  {
    id: "lesson-5",
    courseId: "machine-knitting-101",
    title: "Частичное вязание (вытачки)",
    description: "Основы частичного вязания для создания вытачек и скосов плеча.",
    duration: "40:15",
    videoUrl: "",
    isCompleted: false,
    order: 5,
    hasHomework: true,
    isLocked: true,
  },
  {
    id: "lesson-6",
    courseId: "machine-knitting-101",
    title: "Кеттлевка горловины",
    description: "Профессиональная обработка края изделия. Кеттлевка в карман.",
    duration: "35:50",
    videoUrl: "",
    isCompleted: false,
    order: 6,
    hasHomework: true,
    isLocked: true,
  }
];
