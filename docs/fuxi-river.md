# Fuxi River by boat

The six localized /river/ pages share River.astro, the labels in src/i18n/river.ts and the WebGL scene in src/river/world.js. The homepage uses a silent capture. Only the journey loads Three.js. The camera follows a compressed route through an imagined early twentieth-century city. The boat cannot steer off this route. The final stop allows walking.

## Research and interpretation

- [Zhangjiatuo wharf](https://m.thepaper.cn/newsDetail_forward_29975438) and [the old riverfront](https://www.zgm.cn/content/5eba5aa7adf7f) describe the eastward bend and the reach between Shanhou Bridge and Wangyemiao.
- [Zigong's historic bridges](https://www.zgm.cn/html/a/2013/0714/40844.html) describes the seven openings and the completion of Shanhou Bridge in 1925.
- [The site's Shawan study](/archive/buildings/wangye/) includes the 1929 photograph used for the roof silhouette, stage and quay wall. [The temple history](https://cbgc.scol.com.cn/custom/174109) describes the surviving riverside stage.
- The landing and boiling room combine Yangtse Corporation photographs YC-s26, YC-s34 and YC-s18 from the University of Bristol collection. The workshop location, workers, lighting and timing are invented. The two sound loops are derived from the generated soundtrack of the site's saltworks film.

[Zigong’s account of Shanhou Bridge](https://www.zgm.cn/content/5eba5ac7a71ca) places it between Huojingtuo and Zhangjiatuo. The journey passes the bridge first. The [curve around Wangyemiao](https://www.zgm.cn/content/652bb0253b9e7) follows a simplified trace of the [Fuxi at Shawan](https://www.openstreetmap.org/way/660089511) © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). The model shortens the reaches between stops and takes the temple wall and roofline from historical views. The saltworks is a composite. Observations at Shenhaijing informed the furnace plaster, bamboo covers, timber supports and winding drum.

## Landings and saltworks

The visitor boat slows at the salt landing before going ashore. Open /en/river/#landing for the water view or #wharf for the quay. The other close views are #saltworks, #brine, #winch and #scales. Use #bridge and #temple to start at Shanhou or Shawan. The same fragments work in all six languages.

The two landings share a 36-second cycle. Four porters have staggered round trips. Each tips two baskets, walks back empty and collects salt for the next boat. A boat stays for 21 seconds at each landing and carries its first load downstream. Boats enter and leave beyond the visible bends. Some covered boats remain moored along the banks. The schedule, loading apparatus and division of cargo are illustrative.

Run `node --test tests/river.test.js` to check gait continuity, cargo transfer, berth occupancy and hull clearance.

The two historical Shawan views (zg11 and zg12) inform the lower roof, plants in the masonry and covered craft with long poles. Painted motifs, lighting, the path across the bridge, and the shopfronts along the bank are interpretations. The well bay is a cut-down demonstration of a winch. The rise and fall of the tube shows one short length of travel. It does not reproduce a full well or lifting cycle.

## Rendering

The [Astra examples](https://github.com/flowith-ai/awesome-gpt-6.3-astra/blob/main/cases/3d.md) informed the choice of an in-browser world. The water uses the Three.js Water add-on with procedurally generated normals, following the [Three.js ocean example](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_shaders_ocean.html). Static architecture is batched by reach. Moving limbs share instanced geometry. The camera, reflections, gestures and steam run on one scene clock. Opening the notes pauses it.

The fine timberwork, costumes and planking are in src/river/craft.js. The foliage, shoreline plants and birds are in src/river/riverside.js. Moving workshop components share the actor batch. When changing the workshop, check the tube and drum at both ends of their travel as well as the scale. The 30-second homepage film is a silent GPU capture of the landing, the bend, the pans and the winch.

Run npm ci and npm run build, then npm run preview. Check all five stop buttons, the range slider, drag rotation, the sound toggle, the archive notes and the walk back to the boat. With reduced motion the boat waits for a play command. The original film is linked as a fallback when WebGL 2 is unavailable.
