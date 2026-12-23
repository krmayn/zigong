type Photo = [path: string, caption: string, credit: string, link: string]
type Study = {
  slug:string, name:string, zh:string, district:string, status:string,
  lead:string, map?:string, photos:Photo[], sections:[string,string][], sources:[string,string][]
}
const paper = (id:string) => 'https://www.zgm.cn/content/'+id
const gallery = (n:number,file:string,caption:string,credit='集影斋 · 自贡网'): Photo =>
  ['/archive/gallery/'+file+'.jpg', caption, credit, '/archive/gallery/#view-'+n]
const estate = (file:string,caption:string): Photo =>
  ['/images/heritage/wang-estate-'+file+'.jpg',caption,'Site photographs · 2026','/en/heritage/#salt']
const museum = (file:string,caption:string): Photo =>
  ['/images/heritage/salt-museum-'+file+'.jpg',caption,'Site photographs · 2015','/en/heritage/#salt']
const press = (file:string,caption:string,id:string,credit='Ye Weidong 叶卫东 · 自贡网'): Photo =>
  ['/images/buildings/'+file+'.jpg',caption,credit,paper(id)]
const wellGuide='https://guide.ziggeopark.cn/sceneindex.php?id=6'
const well=(file:string,caption:string):Photo=>['/images/buildings/well-'+file+'.jpg',caption,'Zigong Global Geopark',wellGuide]
const campus=paper('66f20394b3bad')
const school=(file:string,caption:string):Photo=>['/images/shuguang/modern-'+file+'.jpg',caption,'Ye Weidong · 2024',campus]
const schoolSources:[string,string][]=[['Campus survey and photographs · 2024',campus],['The school archive and yearbooks','/en/shuguang/'],['An alumnus remembers Shuguang','https://m.thepaper.cn/newsDetail_forward_4377977']]
const plates='https://dsr.nii.ac.jp/toyobunko/III-2-B-233/V-1/graphic/'
export const studies:Study[]=[
{
 slug:'xiqin', name:'Xiqin Guild Hall',zh:'西秦会馆',district:'Jiefang Road · Ziliujing',status:'Salt History Museum',map:'xiqin',
 lead:'Stand at the foot of the courtyard steps and look past the trees. A small pavilion rises above a long, low roof. It appears in both Ernst Boerschmann’s photograph and the museum courtyard more than a century later.',
 photos:[
 gallery(14,'zg4','The main court and hall, 1908 or 1909. The stair runs almost the full width of the photograph.','Ernst Boerschmann · plate 160'),
 press('xiqin-court','The same central roof rises above the crowd in this 2024 view of Tianjie 天街.','66e256b3adda7'),
 gallery(15,'zg5','The theatre above the entrance, seen from inside the court.','Ernst Boerschmann · plate 161'),
 gallery(16,'zg6','A flagpole beside the side entrance and screen wall.','Ernst Boerschmann · plate 190'),
 museum('courtyard-panorama-2015','Looking back across the open court toward the theatre in 2015.'),
 museum('stone-relief-2015','A dragon and phoenix carved in stone.'),
 ['/images/heritage/salt-museum-gate.jpg','The guild hall entrance from the street.','Site photograph · 2017','/en/heritage/']],
 sections:[
 ['A purchase before a building','The municipal archives hold the merchants’ land agreement, dated 1732. Construction began in 1736 and occupied the next sixteen years. The two dates answer different questions. One records when the Shaanxi merchants secured the land, the other when they began to build.'],
 ['A theatre facing its audience','The gateway had two faces. From the road it announced the guild. From the courtyard it became a stage, with the audience gathered between the galleries. Turn from the front steps toward the entrance to understand the change of viewpoint between plates 160 and 161.'],
 ['Three photographs, three names','A local collection calls these views Lingnan Guild Hall. Boerschmann’s printed captions say “Shansi hui kuan.” The later photographic itinerary identifies Xiqin, the Shaanxi merchants’ hall. The arrangement of the stage, court and roof pavilion supports that reading. The itinerary dates the visit to 1908 and the collection to 1909.'],
 ['From meeting hall to museum','Fu Chongju recorded a Shaanxi temple on Xinglong Street in 1916. The complex later served as municipal offices. On 1 October 1959 the Salt History Museum opened here. Its collections document the industry that paid for the hall itself.']],
 sources:[['The 1732 land agreement · Zigong Municipal Archives',paper('6859052916994')],['Plate 160 · court',plates+'0190.html.ja'],['Plate 161 · theatre',plates+'0191.html.ja'],['Plate 190 · side gate',plates+'0220.html.ja'],['Boerschmann’s itinerary','https://www.sohu.com/a/491209419_121119239'],['Local captions',paper('5efeecfa35e14')],['Fu’s temple directory','/archive/ziliujing/#p36'],['Museum history','https://cpc.people.com.cn/n1/2020/0602/c367676-31732604.html'],['Courtyard photographs',paper('66e256b3adda7')]]
},
{
 slug:'wangye',name:'Wangye Temple',zh:'沙湾王爷庙',district:'Shawan · Ziliujing',status:'Riverside stage survives',map:'wangye',
 lead:'A boat coming round the bend at Shawan passes close beneath the theatre. From the water its roof still dominates the bank. The main worship hall once stood farther up the slope.',
 photos:[gallery(89,'zg11','7 October 1929. The masonry river wall rises directly above the boats.'),press('stage-4','The same bend at night in 2024. The river curves around the surviving theatre.','66cabce45a996','自贡网 · 2024'),gallery(74,'fu-4','The riverfront published in 1916, before road widening.','Lu Ruisheng · Fu Chongju, view 4'),gallery(90,'zg12','April 1938. The view from above places the building in the river bend.')],
 sections:[
 ['A temple for the river trade','Salt merchants paid for the temple in the Xianfeng reign, between 1851 and 1861. The Shawan ferry stood across the water. From the temple the Guanwai loading district stretched downstream past Shuiyaju to Dongxingsi, where salt changed hands and sometimes boats.'],
 ['Reading the lost courtyard','From the river inland, the buildings rose in sequence. First came the theatre, then an open court called Tianjie, then the main hall. The wings enclosed the sides. The stage occupied the river end of this axis and faced back into the compound.'],
 ['What the road took','A provincial account dates the demolition of the main hall and wings to road works in 1936–37. A local bridge history connects the loss to widening for the Yanjing River bridge project, begun in 1939. Both describe the loss of the inland buildings. The present riverside structure preserves the theatre and ancillary rooms.'],
 ['Another Wangye Temple upstream','The top picture on a 1919 survey plate also shows a bend below a Wangye Temple. Its caption begins with Gongjing and Aiyetan. That photograph belongs to a different river town and cannot supply a missing view of this courtyard.']],
 sources:[['Temple layout and demolition dates','https://cbgc.scol.com.cn/news/174109'],['Bridge and road history',paper('5eba5a45a66db')],['Guanwai and the three wharves','https://dp.zgm.cn/show/18412'],['The Aiyetan plate','/archive/gallery/#view-40'],['Riverfront survey',paper('66cabce45a996')]]
},
{
 slug:'wangjia',name:'Wang Family Compound',zh:'王家大院 · 子诚公祠',district:'Ciba’ao · Yantan',status:'Restored courtyards',map:'wangjia',
 lead:'The Wang brothers named the family hall for their father, Wang Zicheng. According to a local account, the object their brother Wang Hefu put in the shrine was a carrying pole their father had used.',
 photos:[estate('aerial-old','An undated aerial view before repairs, reproduced on a display at the estate. The photograph of the panel dates to 2026.'),estate('panorama','The restored roofs at Ciba’ao in 2026, surrounded by apartment towers.'),estate('gate','The entrance bears the words 结庐人境, a phrase from Tao Yuanming about making a home among people.'),estate('architecture','The architectural display explains how the three courtyards fit together.'),estate('builder','The family display identifies Wang Hefu and his brothers with the water branch of 王宝善祠.'),estate('rendering','This modern reconstruction on display at the site illustrates the plan.')],
 sections:[
 ['Five brothers at Ciba’ao','Work began in 1890 and took six years. The name Zicheng Ancestral Hall records the family’s dedication. The familiar name Wangjia Dayuan describes the place as neighbours knew it, a large family home arranged around three courts.'],
 ['Following Wang Hefu into the salt records','Look for 王和甫 in the Dabao section of Fu Chongju’s 1916 furnace directory. It gives a contemporary business reference for the name on the later family display. The address of the residence comes from separate local accounts.'],
 ['The classrooms','The estate later housed schools. A 2024 account connects Wang Tianduo with Zicheng Academy. A later retrospective names Wang Tianfeng in connection with a primary school in 1939. The two accounts describe different educational projects, and the names are worth keeping separate.'],
 ['How much of the carving survived?','A visitor writing in 2014 reported that eight carved doors and a plaque bearing 福 were missing from the principal hall. Later descriptions mention them again. A restoration inventory would help distinguish recovered pieces from replacements. The old aerial photograph and the modern rendering answer different questions about the roofs and courtyards.']],
 sources:[['1916 furnace directory · scan 184','/archive/ziliujing/#p184'],['Original register image','/archive/ziliujing/zh/p-183.png'],['2014 illustrated account','https://www.dili360.com/article/p5465bdd58f6d663.htm'],['Family history · 2024',paper('6678cc85e70b3')],['Wang Hefu and his family','https://m.thepaper.cn/newsDetail_forward_29447812'],['School chronology · 2025',paper('691e67d3ded5f')],['Conservation and exhibitions',paper('69ecb5a7383ca')]]
},
{
 slug:'buddha',name:'Great Buddha Temple',zh:'荣县大佛寺',district:'Dafo Cliff · Rong County',status:'Cliff carving survives · shelter rebuilt',map:'buddha',
 lead:'The seated Buddha is cut into the hillside. The structures above its head and across the front of the cliff have changed. The rock face is the most reliable guide between photographs.',
 photos:[gallery(19,'zg27','The hillside in 1911, before the present protective buildings.'),press('b2','The pavilion crowns the arch above the figure. The protective building rises in front.','67d8fe6cc5707'),gallery(20,'zg28','The face in the 1911 series.'),press('b3','A closer view of the carved niche, published in 2025.','67d8fe6cc5707'),press('b1','From above, the paths and halls spread along the wooded hillside.','67d8fe6cc5707')],
 sections:[['A figure carved into the hill','Dafo Cliff stands southeast of Rong County’s old centre. A local account measures the seated figure at 36.67 metres high. The temple was once known as Kaihua Temple. Its later name, Great Buddha Temple, takes the carving itself as the local landmark.'],
 ['The hall in the old photographs','The building in front of the figure became unsafe. Workers dismantled the old main hall at the end of 1986, reinforced the arch and secured loose rock. The carving remained in place throughout the change.'],
 ['Two structures protect the figure','Foguang Pavilion stands above the arch. A separate structure shelters the body below. Both were complete in January 1990. In the modern views the horizontal lines across the base belong to this later shelter. Use the head and the curve of the niche to compare the scale of the two periods.']],
 sources:[['The 1911 photographs',paper('5efeecfa35e14')],['History of the carving and rebuilding',paper('5eba5a2cefca8')],['Ye Weidong’s 2025 photographic survey',paper('67d8fe6cc5707')]]
},
{
 slug:'renji',name:'Renji Doctors’ Residence',zh:'自流井仁济医院医生住宅',district:'Yutai Hill · Ziliujing',status:'House documented in 2021 · ward demolished',map:'hospital',
 lead:'Two large trees behind the newer inpatient block sheltered a two-storey house when a reporter visited in 2021. The tall hospital ward familiar from the mission book had already been gone for decades.',
 photos:[gallery(66,'mission-397','The demolished ward in the 1920 mission book. The smaller house on the ridge has yet to be identified.','Our West China Mission · p. 393'),gallery(107,'guojiaao-1938','Looking east across Ziliujing in 1938. Local historian Chen Xingsheng identifies the hospital ward on the distant ridge.','Sun Mingjing · 自贡网')],
 sections:[['The house behind the ward','A 2019 visitor photographed the residence and recorded its identifying sign. The sign credited hospital director Hu Zuyi 胡祖遗 and local salt donors with the project in 1914. Figure 11 in the visit report shows the house. A 2021 medical profile gives its position behind the inpatient building and describes its two storeys.'],
 ['From a shopfront to Yutai Hill','The mission began treating patients at Dengganba in 1908. In 1914 the hospital moved uphill to Yutai. A three-storey ward followed in 1916. Its height made it useful to anyone trying to identify the skyline in photographs taken from across the salt field.'],
 ['Two demolition dates','A hospital retrospective gives 1975 for the ward’s removal. The account accompanying the residence photograph gives 1976. Neither date describes the smaller house. The map marks the hospital grounds. The most recent evidence cited here for the house itself is from 2021.']],
 sources:[['Residence photograph · figure 11','https://www.sohu.com/a/427572751_245023'],['2021 description of the two-storey house','https://tv.mdweekly.cn/app/index.php?aid=165244&c=entry&do=article&i=4&m=fy_lessonv2&op=display'],['Ward photographs from 1916 and 1948','https://www.sohu.com/a/474605731_121123711'],['Mission book · scan 397','/archive/sichuan/#scan-397'],['Reading the 1938 skyline',paper('65addb00c62df')]]
},
{
 slug:'nanhua',name:'Gongjing Nanhua Palace',zh:'贡井南华宫 · 岭南会馆',district:'Old Street · Gongjing',status:'Restored guild hall and theatre',
 lead:'On 25 May 2024, neighbours came through the doors of Nanhua Palace to hear Sichuan opera. The courtyard had spent part of the previous century accommodating pupils, machinery and delivery trucks.',
 photos:[press('gong-2','The courtyard and stage after nearly four years of repairs.','66593cbf1f389'),press('gong-1','The main stage on the day performances resumed in May 2024.','66593cbf1f389'),press('gong-5','The entrance from Gongjing Old Street.','66593cbf1f389'),press('gong-3','Painted and gilded carving under the roof.','66593cbf1f389'),press('gong-4','Figures modelled in relief on the wall.','66593cbf1f389')],
 sections:[['Two stages in one compound','Guangdong salt merchants built this hall in 1899. The principal court had a large stage and the side court a smaller one. Across the lane stood the Guizhou guild hall, another place to see Sichuan opera.'],
 ['From classrooms to factory floor','During the war, Xuchuan Middle School used the main hall for teaching and the wings for sleeping quarters. Later industrial use left physical marks. The entrance steps were levelled for trucks, a rolling shutter took the place of the carved entrance and a concrete workshop replaced a wing.'],
 ['Which Nanhua Palace?','Lingnan Guild Hall is another name for the Gongjing building. A separate 1916 listing places a Nanhua Palace on Zheng Street in Ziliujing. The map entry for Zheng Street refers to that second site. Boerschmann’s three photographs circulated under the Lingnan name show a third building, Xiqin Guild Hall.']],
 sources:[['Repair history and reopening photographs',paper('66593cbf1f389')],['Gongjing Old Street survey',paper('646f082c2de9d')],['Zheng Street namesake','/archive/map/#lingnan'],['Compare Xiqin Guild Hall','/archive/buildings/xiqin/']]
},
{
 slug:'shenhai',name:'Shenhai Well',zh:'燊海井',district:'Changyantang · Da’an',status:'Salt works · major repairs in 1984',
 lead:'At the entrance the derrick stands to the left, the winding house to the right. The steps between the two lead uphill to the boiling house. The route follows the brine from the well to the pans.',
 photos:[well('20190830145226','The tip of the derrick rises above the entrance wall.'),well('20190703170917','Boiling pans under the timber roof.'),well('20190703170855','A worker tends salt in the steam above a pan.'),gallery(115,'geology-150','A comparison from 1933. These machines were photographed in the broader Ziliujing field. Their precise wells are unknown.','Geological Bulletin · plate XXII')],
 sections:[['A shaft over a kilometre deep','The well reached 1,001.42 metres in 1835. Drillers repeatedly raised and dropped a heavy tool to break the rock. The bore yielded both natural gas and concentrated brine, known locally as black brine. One provided the fuel for boiling the other.'],
 ['What each room did','The drilling house 碓房 stood beside the derrick. The large wheel in the winding house 大车房 supplied the lifting power to bring brine up the shaft. In the boiling house 灶房 workers evaporated the water. An office and salt store completed the uphill group.'],
 ['Dating a working site','The geopark records a major repair in 1984 and national protection in 1988. The shaft’s completion date tells us when the well reached its depth. Individual timbers and pieces of machinery have their own repair histories. Nearby Dafenbao photographs show how densely similar towers once covered the district.']],
 sources:[['Geopark guide, working layout and photographs',wellGuide],['Shenhai Well on OpenStreetMap','https://www.openstreetmap.org/node/4531825619'],['Nearby Dafenbao wells','/archive/map/#daan'],['The salt industry','/en/heritage/#salt']]
},
{
 slug:'residences',name:'The Principals’ Houses',zh:'蜀光中学老校长别墅',district:'Wujiaba · Shuguang Middle School',status:'Three houses documented in 2024',
 lead:'A photograph of a single house can be misleading here. The school built three matching residences at the end of 1937. Both Zhang Boling and Yu Chuanjian stayed in the group.',
 photos:[school('residence','One of the former principals’ houses under the trees.'),press('group','A second view of the residential group, published in 2024.','66f20394b3bad'),['/images/shuguang/zigong-educators.png','Zhang Boling sits at the centre of the front row. Yu Chuanjian is second from the right in that row.','Li Yinghua and Wang Xiaolong · The Paper','https://www.thepaper.cn/newsDetail_forward_25069050'],school('gate','The rebuilt school entrance. The houses belong to the earlier building campaign.')],
 sections:[['Building at Wujiaba','The trustees secured land with money from a welfare fund supported by the salt industry. The residences went up alongside classrooms and a swimming pool. Zhang Boling of the Nankai schools had been invited to guide the new school. In May 1938 Yu Chuanjian became principal.'],
 ['A repeated plan','Each brick and timber house faces west. The 2024 survey describes a frontage of thirteen metres, a depth of eight and four rooms per house. The builders repeated the plan across three separate dwellings.'],
 ['Who lived where?','The campus history associates the group with the two educators and records later use as staff housing. It does not reliably assign a particular dwelling to each principal. The portrait identifies the people, while the photograph records one house in the group.']],
 sources:schoolSources
},
{
 slug:'assembly-hall',name:'Shuguang Assembly Hall',zh:'蜀光中学大礼堂',district:'Wujiaba · Shuguang Middle School',status:'Recorded in the 2024 campus survey',
 lead:'On 30 June 1944, General Feng Yuxiang addressed a fundraising meeting in the school hall. A former pupil’s account records 13,000 yuan in wartime currency collected that day.',
 photos:[press('assembly','The assembly hall seen from above. The 2024 survey describes its later use as the school history museum.','66f20394b3bad'),['/images/shuguang/1942-gate.jpg','Students at the school entrance in 1942. This is the campus where the meeting took place. The photograph shows the gate, not the hall.','Tsinghua Alumni Association','https://www.tsinghua.org.cn/info/1952/17028.htm'],school('gate','The rebuilt gate. Yu Youren wrote the school name before the opening in 1938.'),press('stele','The class of 1944 left the Jingsi memorial on the hill in the same summer as the fundraising meeting.','66f20394b3bad')],
 sections:[['A school funded by salt','A welfare fund from the salt works helped pay for the Wujiaba site. The senior division opened in the autumn of 1938. The assembly hall later gave the school a place to bring students together with visitors from outside Zigong.'],
 ['A meeting in wartime','Feng’s appeal at Shuguang formed part of the wartime drive for donations. The date and sum come from a published school memoir. The 2024 architectural survey separately identifies the hall as the setting for Feng’s speech.'],
 ['What the photographs establish','The campus survey lists the assembly hall among the surviving historic buildings. The student portrait and modern gate view illustrate the entrance. A securely identified historical view of the hall itself is still missing. The nearby Jingsi memorial, damaged during the Cultural Revolution, was repaired for the school’s sixtieth anniversary in 1984.']],
 sources:[...schoolSources,['The 1942 gate photograph','https://www.tsinghua.org.cn/info/1952/17028.htm']]
},
{
 slug:'sishu',name:'Sishu Pavilion',zh:'思蜀亭',district:'Wujiaba · Shuguang Middle School',status:'Founded in 1941 · later rebuilding reported',
 lead:'The graduating class paid for a pavilion on the hill behind the school by putting on plays. Among them was Nation Above All, 国家至上. The principal helped arrange the plans from Chongqing.',
 photos:[school('sishu','The open pavilion on the school hill, photographed in 2024.'),['/images/shuguang/1941-inscription.png','Zhang Boling’s message for the first senior class, 1941. This is an inscription for the students, separate from the pavilion sign.','Shuguang archive','/en/shuguang/'],press('stele','The Jingsi memorial, another class gift, dates from 1944.','66f20394b3bad'),school('xiyin','Xiyin Tower stands farther down the hill. It commemorates the class of 1945.')],
 sections:[['A leaving present','Performances raised more than 4,500 yuan, according to the local campus history. Yu Chuanjian helped procure the design and gave the pavilion its name. The first structure was complete by the middle of March 1941.'],
 ['Which pavilion stands today?','The campus survey identifies the pavilion by the founding year of 1941. A separate account of a visit to the school reports rebuilding in 1994. The modern photograph records the form of the pavilion at the summit. It cannot establish the age of its individual posts.'],
 ['More gifts on the hillside','The class of 1944 erected the Jingsi memorial. The following class staged Yue Fei to pay for Xiyin Tower. Lightning destroyed the first tower in 1958. Its replacement went up on the same site in 1995. The three structures mark successive classes along a single walk.']],
 sources:[...schoolSources,['Site visit reporting the 1994 rebuilding','https://guoxue.k618.cn/xxjy/201507/t20150717_6057144_1.htm']]
}
]
