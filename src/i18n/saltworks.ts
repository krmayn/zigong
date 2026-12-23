import type { Locale } from './ui';

interface FilmCopy {
  title: string;
  watch: string;
  pause: string;
  play: string;
  caption: string;
  photos: string;
}

export const film: Record<Locale, FilmCopy> = {
  zh: {
    title: '自流井盐场',
    watch: '看盐场复原短片',
    pause: '暂停背景动画',
    play: '播放背景动画',
    caption: '卤船驶过河埠，木轮转动，灶工搅动锅里的卤水，盐包吊起过秤。短片依据约 1915 年的六张照片进行三维复原，色彩、动作和环境音均为后期创作。',
    photos: '原始照片',
  },
  en: {
    title: 'The saltworks at Ziliujing (自流井)',
    watch: 'Watch the saltworks film',
    pause: 'Pause background animation',
    play: 'Play background animation',
    caption: 'A brine boat passes the quay. A wooden wheel turns, a worker stirs the pans, and a sack of salt rises on the scales. Six photographs from around 1915 guided this 3D reconstruction. The colours, movements and ambient sounds are imagined.',
    photos: 'Original photographs',
  },
  ja: {
    title: '自流井の製塩場',
    watch: '製塩場の復元映像を見る',
    pause: '背景の動画を一時停止',
    play: '背景の動画を再生',
    caption: 'かん水を運ぶ舟が河岸を過ぎ、木の輪が回る。職人が釜のかん水をかき混ぜ、塩の袋が秤につるされる。1915年頃の写真6枚をもとにした3D復元映像で、色彩や動き、環境音は想像を交えて再現した。',
    photos: 'もとになった写真',
  },
  ko: {
    title: '쯔류징(自流井)의 제염소',
    watch: '제염소 복원 영상 보기',
    pause: '배경 영상 일시 정지',
    play: '배경 영상 재생',
    caption: '소금물을 실은 배가 나루를 지나고 나무 바퀴가 돈다. 일꾼이 가마솥의 소금물을 젓고, 소금 자루가 저울에 매달려 올라간다. 1915년 무렵의 사진 여섯 장을 바탕으로 만든 3D 영상이다. 색과 움직임, 주변 소리는 상상으로 재구성했다.',
    photos: '원본 사진',
  },
  es: {
    title: 'Las salinas de Ziliujing (自流井)',
    watch: 'Ver el corto sobre las salinas',
    pause: 'Pausar la animación de fondo',
    play: 'Reproducir la animación de fondo',
    caption: 'Una barca cargada de salmuera pasa junto al muelle. Gira una rueda de madera, un obrero remueve la salmuera y un saco de sal se alza en la balanza. Seis fotografías de alrededor de 1915 sirvieron de base para esta reconstrucción en 3D. Los colores, los movimientos y los sonidos ambientales son una interpretación.',
    photos: 'Fotografías originales',
  },
  fr: {
    title: 'Les salines de Ziliujing (自流井)',
    watch: 'Voir le film sur les salines',
    pause: 'Mettre en pause l’animation de fond',
    play: 'Lire l’animation de fond',
    caption: 'Une barque chargée de saumure longe le quai. Une roue en bois tourne, un ouvrier remue la saumure et un sac de sel se soulève au bout du fléau de la balance. Six photographies prises vers 1915 ont guidé cette reconstitution en 3D. Les couleurs, les mouvements et les sons ambiants ont été imaginés.',
    photos: 'Photographies originales',
  },
};
