// Home (Overview) copy per locale: the framing essay + the theme index cards.
import type { Locale } from './ui';

export type ThemeKey = 'heritage' | 'culture' | 'industry' | 'everyday' | 'people';

export interface HomeContent {
  /** Short lead under the title (the hero). */
  lead: string;
  /** Caption for the lead cityscape photo. */
  leadCaption: string;
  /** Place, credit, and year shown as archival metadata on the hero. */
  leadMeta: string;
  /** Label for the time/depth rail. */
  strataLabel: string;
  /** Real chronological layers that define the city. */
  strata: { date: string; label: string; theme: ThemeKey; anchor?: string }[];
  /** The framing overview essay, as paragraphs. */
  overview: string[];
  /** Label above the theme index. */
  themesLabel: string;
  themes: { key: ThemeKey; title: string; blurb: string; place: string; year: string }[];
}

export const home: Record<Locale, HomeContent> = {
  zh: {
    lead: '盐、恐龙与彩灯之外，一座仍在劳作与生活的川南城市。',
    leadCaption: '市街从釜溪河谷向丘陵展开，旧城、厂区与高层住宅叠在同一幅地景中。',
    leadMeta: '自贡市中心 · 作者摄于 2018 年',
    strataLabel: '这座城的时间剖面',
    strata: [
      { date: '1.6 亿年前', label: '中侏罗世骨床', theme: 'heritage', anchor: '#dinosaurs' },
      { date: '1835', label: '燊海井突破千米', theme: 'heritage', anchor: '#salt' },
      { date: '1939', label: '自贡正式设市', theme: 'heritage', anchor: '#salt' },
      { date: '今天', label: '仍在生产与生活', theme: 'everyday' },
    ],
    overview: [
      '自贡常被一句话概括——“盐都”“恐龙之乡”“灯城”。这些标签都对，却都太轻。一座城市从不只是它的名片，而是盐井下沉的深度、车间里的节奏、清晨面馆升起的热气，以及生活在这一切之中的人。',
      '这里真正耐人寻味的，是许多不同的时间尺度叠在同一片土地上：一亿多年前的恐龙骨床，近两千年的井盐开采，十九世纪凿成的千米深井，二十世纪的重工业，以及今天仍在运转的工厂、市场与街巷。它们并未先后退场，而是层层相叠，至今共存。',
      '本站尝试以一个好奇而用心的旁观者的目光去理解这座城——它的过去如何塑造了今天，它的产业与日常又如何让它依旧鲜活。这不是一份旅游指南，而是一次细看。',
    ],
    themesLabel: '从这里走近',
    themes: [
      { key: 'heritage', title: '历史遗产', blurb: '从中侏罗世的恐龙骨床，到千年井盐与十九世纪的千米深井——这座城市深远的时间。', place: '盐业历史博物馆', year: '2015' },
      { key: 'culture', title: '文化', blurb: '自贡彩灯的手艺和节庆，以及说唱歌手GAI写进歌里的威远。', place: '彩灯公园', year: '2016' },
      { key: 'industry', title: '产业', blurb: '从古代凿井工程到今日工业——一座始终动手营生的城市。', place: '自贡城郊', year: '2018' },
      { key: 'everyday', title: '日常生活', blurb: '麻辣鲜香的盐帮菜、孩子的去处、街市的节奏——城市鲜活的一面。', place: '解放路', year: '2018' },
      { key: 'people', title: '店家与街巷', blurb: '构成这座城市的店家、手艺人与去处。', place: '华彩市集', year: '2026' },
    ],
  },
  en: {
    lead: 'Beyond salt, dinosaurs, and lanterns: a southern-Sichuan city still at work and at home.',
    leadCaption: 'The city spreads out from the Fuxi River valley, old streets, industrial ground, and high-rise housing occupying the same landscape.',
    leadMeta: 'Central Zigong · Author’s photo, 2018',
    strataLabel: 'A section through time',
    strata: [
      { date: '160m years ago', label: 'Middle Jurassic bonebed', theme: 'heritage', anchor: '#dinosaurs' },
      { date: '1835', label: 'Shenhai Well (燊海井) passes 1,000 metres', theme: 'heritage', anchor: '#salt' },
      { date: '1939', label: 'Zigong becomes a city', theme: 'heritage', anchor: '#salt' },
      { date: 'Today', label: 'Still working, still lived in', theme: 'everyday' },
    ],
    overview: [
      'Zigong is usually summed up in a phrase — “salt capital,” “home of dinosaurs,” “city of lanterns.” Each label is true, and each is too light. A city is never its slogans; it is the depth of a brine well, the rhythm of a workshop floor, the steam rising from a noodle shop at dawn, and the people who live among all of it.',
      'What makes the place compelling is how many timescales rest on the same ground: a dinosaur bonebed from over a hundred million years ago, nearly two thousand years of well-salt, a kilometre-deep borehole drilled in the 1830s, a century of heavy industry, and the factories, markets, and streets still working today. None of these simply gave way to the next; they lie in layers, still coexisting.',
      'This site tries to understand the city through the eyes of a curious, attentive observer — how its past shaped its present, and how its industry and daily life keep it alive. It is not a travel guide. It is a closer look.',
    ],
    themesLabel: 'Ways in',
    themes: [
      { key: 'heritage', title: 'Heritage', blurb: 'From a Middle-Jurassic bonebed to a thousand years of well-salt and an 1830s kilometre-deep well — the city’s deep time.', place: 'Salt Industry History Museum (自贡市盐业历史博物馆)', year: '2015' },
      { key: 'culture', title: 'Culture', blurb: 'The craft behind Zigong’s lantern festival, and the Weiyuan that rapper GAI put into a song.', place: 'Colored Lantern Park (彩灯公园)', year: '2016' },
      { key: 'industry', title: 'Industry', blurb: 'From ancient drilling engineering to modern industry — a city that has always made its living by hand.', place: 'Outskirts of Zigong (自贡)', year: '2018' },
      { key: 'everyday', title: 'Everyday life', blurb: 'Fiery Salt-Gang cooking (盐帮菜), places for children, the rhythm of the market — the city as it is lived.', place: 'Jiefang Road (解放路)', year: '2018' },
      { key: 'people', title: 'People & places', blurb: 'The shops, makers, and places that make up the living city.', place: 'Colorful Market (华彩市集)', year: '2026' },
    ],
  },
  ja: {
    lead: '塩・恐竜・ランタンの先にある、今も働き、暮らす四川南部の都市。',
    leadCaption: '釜渓河の谷から市街が広がり、旧市街・工場地帯・高層住宅が同じ風景に重なる。',
    leadMeta: '自貢市中心部 · 筆者撮影、2018年',
    strataLabel: '街を貫く時間の断面',
    strata: [
      { date: '1億6000万年前', label: '中期ジュラ紀の化石層', theme: 'heritage', anchor: '#dinosaurs' },
      { date: '1835', label: '燊海井（しんかいせい）が千メートルを突破', theme: 'heritage', anchor: '#salt' },
      { date: '1939', label: '自貢市が成立', theme: 'heritage', anchor: '#salt' },
      { date: '現在', label: '今も働き、暮らす街', theme: 'everyday' },
    ],
    overview: [
      '自貢はたいてい一言で語られる——「塩の都」「恐竜の郷」「ランタンの街」。どれも本当で、どれも軽すぎる。都市はスローガンではない。塩井戸の深さであり、工房の床に流れるリズムであり、明け方の麺屋から立ちのぼる湯気であり、そのすべての中で暮らす人々だ。',
      'この街を惹きつけるものは、同じ大地の上にいくつもの時間尺度が重なっていることだ。一億年以上前の恐竜化石層、二千年近い井戸塩、一八三〇年代に掘られた一キロメートルの井戸、一世紀にわたる重工業、そして今も動く工場・市場・街路。どれも次のものに席を譲って消えたのではなく、層をなして今も共存している。',
      '本サイトは、好奇心を持つ注意深い観察者の目を通してこの街を理解しようとする——過去がいかに現在を形づくり、産業と日常がいかに街を生かし続けているかを。旅行ガイドではない。もっと近くからの一瞥である。',
    ],
    themesLabel: 'ここから',
    themes: [
      { key: 'heritage', title: '遺産', blurb: '中期ジュラ紀の化石層から、千年の井戸塩、一八三〇年代の一キロ井戸まで——街の深い時間。', place: '塩業歴史博物館（えんぎょうれきしはくぶつかん）', year: '2015' },
      { key: 'culture', title: '文化', blurb: '自貢のランタン祭りを支える手仕事と、ラッパーGAIが歌にした威遠。', place: '彩灯公園（さいとうこうえん）', year: '2016' },
      { key: 'industry', title: '産業', blurb: '古代の掘削技術から現代産業まで——つねに手で生計を立ててきた街。', place: '自貢郊外（じこうこうがい）', year: '2018' },
      { key: 'everyday', title: '暮らし', blurb: '辛く香り高い塩帮菜（えんぱんさい）、子どもの居場所、市場のリズム——生きられている街。', place: '解放路（かいほうろ）', year: '2018' },
      { key: 'people', title: '店と街の人', blurb: '生きた街を形づくる店・作り手・場所。', place: '華彩市集（かさいししゅう）', year: '2026' },
    ],
  },
  ko: {
    lead: '소금·공룡·등불 너머, 여전히 일하고 살아가는 쓰촨 남부의 도시.',
    leadCaption: '푸시허 골짜기에서 시가지가 펼쳐지고, 구도심과 공업 지대, 고층 주거지가 한 풍경에 겹친다.',
    leadMeta: '쯔궁 도심 · 저자 촬영, 2018년',
    strataLabel: '도시를 가르는 시간의 단면',
    strata: [
      { date: '1억 6천만 년 전', label: '중기 쥐라기 화석층', theme: 'heritage', anchor: '#dinosaurs' },
      { date: '1835', label: '선하이 우물(燊海井) 1천 미터 돌파', theme: 'heritage', anchor: '#salt' },
      { date: '1939', label: '쯔궁시 설립', theme: 'heritage', anchor: '#salt' },
      { date: '오늘', label: '여전히 일하고 살아가는 도시', theme: 'everyday' },
    ],
    overview: [
      '쯔궁은 흔히 한마디로 요약된다 — “소금의 도시”, “공룡의 고향”, “등불의 도시”. 모두 사실이지만, 모두 너무 가볍다. 도시는 구호가 아니다. 그것은 소금 우물의 깊이이고, 작업장 바닥에 흐르는 리듬이며, 새벽 국숫집에서 피어오르는 김이고, 그 모든 것 속에서 살아가는 사람들이다.',
      '이 도시가 흥미로운 까닭은 같은 땅 위에 여러 시간 척도가 겹쳐 있다는 데 있다. 1억 년도 더 된 공룡 화석층, 거의 이천 년에 이르는 우물 소금, 1830년대에 뚫은 1킬로미터 깊이의 우물, 한 세기의 중공업, 그리고 지금도 돌아가는 공장과 시장과 거리. 어느 것도 다음 것에 자리를 내주고 사라지지 않았다. 층층이 쌓인 채 지금도 공존한다.',
      '이 사이트는 호기심 많고 주의 깊은 관찰자의 눈으로 이 도시를 이해해 보려 한다 — 과거가 어떻게 현재를 빚었고, 산업과 일상이 어떻게 도시를 살아 있게 하는지를. 여행 안내서가 아니다. 조금 더 가까이에서 들여다보는 일이다.',
    ],
    themesLabel: '들어가기',
    themes: [
      { key: 'heritage', title: '유산', blurb: '중기 쥐라기 화석층에서 천 년의 우물 소금, 1830년대의 1킬로미터 우물까지 — 도시의 깊은 시간.', place: '소금업 역사박물관(自贡市盐业历史博物馆)', year: '2015' },
      { key: 'culture', title: '문화', blurb: '쯔궁 등불 축제를 이어 온 손기술과 래퍼 GAI가 노래에 담은 웨이위안.', place: '채등 공원(彩灯公园)', year: '2016' },
      { key: 'industry', title: '산업', blurb: '고대의 굴착 기술부터 현대 산업까지 — 늘 손으로 생계를 꾸려 온 도시.', place: '쯔궁 외곽(自贡)', year: '2018' },
      { key: 'everyday', title: '일상', blurb: '얼얼하고 향 깊은 옌방차이(盐帮菜), 아이들의 공간, 시장의 리듬 — 살아가는 도시.', place: '제팡로(解放路)', year: '2018' },
      { key: 'people', title: '가게와 거리', blurb: '살아 있는 도시를 이루는 가게와 장인, 그리고 장소들.', place: '화차이 시장(华彩市集)', year: '2026' },
    ],
  },
  es: {
    lead: 'Más allá de la sal, los dinosaurios y los faroles, una ciudad del sur de Sichuan donde se sigue trabajando y haciendo vida.',
    leadCaption: 'La ciudad se extiende desde el valle del río Fuxi (釜溪河) hacia las colinas. El casco antiguo, las fábricas y las torres de viviendas comparten el mismo paisaje.',
    leadMeta: 'Centro de Zigong · Foto del autor, 2018',
    strataLabel: 'Un corte a través del tiempo',
    strata: [
      { date: 'Hace 160 millones de años', label: 'Yacimiento de huesos del Jurásico medio', theme: 'heritage', anchor: '#dinosaurs' },
      { date: '1835', label: 'El pozo Shenhai (燊海井) supera los mil metros', theme: 'heritage', anchor: '#salt' },
      { date: '1939', label: 'Zigong se constituye como ciudad', theme: 'heritage', anchor: '#salt' },
      { date: 'Hoy', label: 'Una ciudad que sigue produciendo y viviendo', theme: 'everyday' },
    ],
    overview: [
      'A Zigong (自贡) se la suele despachar con una frase: «capital de la sal», «tierra de dinosaurios», «ciudad de los faroles». Todas son ciertas y todas se quedan cortas. Una ciudad es la profundidad de un pozo de salmuera, el ritmo de un taller, el vapor que sale de un local de fideos al amanecer y la gente que vive entre todo ello.',
      'Lo singular de Zigong es que tiempos muy distintos se superponen en un mismo suelo. Allí están los huesos de dinosaurios de hace más de cien millones de años, casi dos milenios de extracción de salmuera, un pozo de un kilómetro excavado en el siglo XIX, la industria pesada del XX y las fábricas, los mercados y las calles de hoy. Esas capas siguen coexistiendo.',
      'Este sitio mira de cerca cómo el pasado dio forma al presente de Zigong y cómo el trabajo y la vida cotidiana mantienen viva la ciudad.',
    ],
    themesLabel: 'Por dónde empezar',
    themes: [
      { key: 'heritage', title: 'Patrimonio', blurb: 'Del yacimiento del Jurásico medio a la sal de pozo y las perforaciones de un kilómetro del siglo XIX.', place: 'Museo de Historia de la Industria Salinera (自贡市盐业历史博物馆)', year: '2015' },
      { key: 'culture', title: 'Cultura', blurb: 'El oficio detrás del festival de los faroles de Zigong y el Weiyuan que el rapero GAI llevó a una canción.', place: 'Parque de los Faroles (彩灯公园)', year: '2016' },
      { key: 'industry', title: 'Industria', blurb: 'De las antiguas técnicas de perforación a las fábricas actuales, una ciudad que se gana la vida fabricando.', place: 'Afueras de Zigong', year: '2018' },
      { key: 'everyday', title: 'Vida cotidiana', blurb: 'La cocina picante de los salineros (盐帮菜), los lugares para los niños y el ritmo de los mercados.', place: 'Calle Jiefang (解放路)', year: '2018' },
      { key: 'people', title: 'Gente y lugares', blurb: 'Los comercios, los artesanos y los lugares que dan forma a la ciudad.', place: 'Mercado Huacai (华彩市集)', year: '2026' },
    ],
  },
  fr: {
    lead: 'Au-delà du sel, des dinosaures et des lanternes, une ville du sud du Sichuan où l’on continue de travailler et de vivre.',
    leadCaption: 'La ville s’étend de la vallée du Fuxi (釜溪河) vers les collines. Les vieilles rues, les usines et les tours d’habitation se côtoient dans le même paysage.',
    leadMeta: 'Centre de Zigong · Photo de l’auteur, 2018',
    strataLabel: 'Une coupe dans le temps',
    strata: [
      { date: 'Il y a 160 millions d’années', label: 'Gisement d’ossements du Jurassique moyen', theme: 'heritage', anchor: '#dinosaurs' },
      { date: '1835', label: 'Le puits de Shenhai (燊海井) dépasse les mille mètres', theme: 'heritage', anchor: '#salt' },
      { date: '1939', label: 'Zigong acquiert le statut de ville', theme: 'heritage', anchor: '#salt' },
      { date: 'Aujourd’hui', label: 'Une ville où l’on travaille et où l’on vit', theme: 'everyday' },
    ],
    overview: [
      'On résume souvent Zigong (自贡) en quelques mots : « capitale du sel », « pays des dinosaures », « ville des lanternes ». Chaque surnom dit vrai et laisse échapper l’essentiel. Une ville, c’est la profondeur d’un puits de saumure, la cadence d’un atelier, la vapeur qui monte d’un bol de nouilles à l’aube et les gens qui vivent au milieu de tout cela.',
      'Ce qui frappe ici, c’est que des époques si différentes se superposent sur un même sol. Des ossements de dinosaures vieux de plus de cent millions d’années, près de deux millénaires d’extraction de saumure, un puits d’un kilomètre creusé au XIXe siècle, l’industrie lourde du XXe, et les usines, les marchés et les rues d’aujourd’hui. Ces couches coexistent encore.',
      'Ce site observe de près la manière dont le passé a façonné Zigong et dont le travail et la vie quotidienne continuent de faire vivre la ville.',
    ],
    themesLabel: 'Par où commencer',
    themes: [
      { key: 'heritage', title: 'Patrimoine', blurb: 'Des ossements du Jurassique moyen aux puits salins et aux forages d’un kilomètre du XIXe siècle.', place: 'Musée de l’histoire de l’industrie du sel (自贡市盐业历史博物馆)', year: '2015' },
      { key: 'culture', title: 'Culture', blurb: 'Le travail des artisans du festival des lanternes de Zigong et le Weiyuan que le rappeur GAI a mis en chanson.', place: 'Parc des lanternes (彩灯公园)', year: '2016' },
      { key: 'industry', title: 'Industrie', blurb: 'Des anciennes techniques de forage aux usines actuelles, une ville qui vit de ce qu’elle fabrique.', place: 'Périphérie de Zigong', year: '2018' },
      { key: 'everyday', title: 'Vie quotidienne', blurb: 'La cuisine relevée des sauniers (盐帮菜), les lieux où vont les enfants et le rythme des marchés.', place: 'Rue Jiefang (解放路)', year: '2018' },
      { key: 'people', title: 'Gens et lieux', blurb: 'Les boutiques, les artisans et les lieux qui donnent à la ville son caractère.', place: 'Marché Huacai (华彩市集)', year: '2026' },
    ],
  },
};
