export type Destination = {
  id: "iceland" | "patagonia" | "namibia";
  index: string;
  name: string;
  subtitle: string;
  element: string;
  description: string;
  longRead: string;
  color: string;
  textOnColor: string;
  coordinates: string;
  bestSeason: string;
  image: string;
  imageCredit: string;
};

export const destinations: Destination[] = [
  {
    id: "iceland",
    index: "01",
    name: "Исландия",
    subtitle: "Стихия льда и огня",
    element: "Ice & Fire",
    description:
      "Чёрные пляжи, базальтовые столбы и северное сияние над лавовыми полями. Где тишина громче слов.",
    longRead:
      "Здесь земля ещё помнит своё начало. Гейзеры дышат, ледники шепчут, вулканы держат паузу — и в этой паузе укладывается целая жизнь. Мы покажем вам Исландию, которую не найти в путеводителях: рассветы на Стокснесе, заброшенные фермы Вестфьордов, и тот самый момент, когда облака расходятся над Vatnajökull.",
    color: "#6B8CA8",
    textOnColor: "#FFFFFF",
    coordinates: "64°08′N 21°56′W",
    bestSeason: "Сентябрь — Март",
    image: "/media/destinations/iceland.webp",
    imageCredit: "Raul Kozenevski / Pexels",
  },
  {
    id: "patagonia",
    index: "02",
    name: "Патагония",
    subtitle: "Стихия ветра и скал",
    element: "Wind & Stone",
    description:
      "Гранитные башни Торрес-дель-Пайне, бирюзовые ледники и километры, измеряемые шагами.",
    longRead:
      "Патагония не прощает спешки. Здесь ветер пишет правила, а скалы их хранят. Маршруты, которые мы собираем, — не туристические тропы, а разговор с местом: ночёвки у Серро-Торре, утренний кофе на леднике Перито-Морено, дорога Carretera Austral в одну сторону.",
    color: "#C0735A",
    textOnColor: "#FFFFFF",
    coordinates: "50°56′S 73°24′W",
    bestSeason: "Ноябрь — Март",
    image: "/media/destinations/patagonia.webp",
    imageCredit: "Marek Piwnicki / Pexels",
  },
  {
    id: "namibia",
    index: "03",
    name: "Намибия",
    subtitle: "Стихия песка и времени",
    element: "Sand & Time",
    description:
      "Дюны Соссусфлей, безлюдие Дамараленда и небо, которого нет нигде больше.",
    longRead:
      "Намибия — это про масштаб. Дюна Big Daddy высотой 325 метров, дерево, которому 2000 лет, и ночное небо, признанное самым тёмным на планете. Мы привозим сюда фотографов, антропологов и тех, кто устал от шума. Скелетный берег, Спицкоппе, племя химба — но без этнографического зоопарка.",
    color: "#C79862",
    textOnColor: "#1A1108",
    coordinates: "22°34′S 17°05′E",
    bestSeason: "Май — Октябрь",
    image: "/media/destinations/namibia.webp",
    imageCredit: "Michael Schlierf / Pexels",
  },
];
