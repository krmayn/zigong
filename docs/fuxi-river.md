# Fuxi River by boat

The six localized /river/ pages share River.astro, the labels in src/i18n/river.ts and the WebGL scene in src/river/world.js. The homepage uses a silent capture. Only the journey loads Three.js. The camera follows a compressed route through an imagined early twentieth-century city. The boat cannot steer off this route. The final stop allows walking.

## Research and interpretation

- [Zhangjiatuo wharf](https://m.thepaper.cn/newsDetail_forward_29975438) and [the old riverfront](https://www.zgm.cn/content/5eba5aa7adf7f) describe the eastward bend and the reach between Shanhou Bridge and Wangyemiao.
- [Zigong's historic bridges](https://www.zgm.cn/html/a/2013/0714/40844.html) describes the seven openings and the completion of Shanhou Bridge in 1925.
- [The site's Shawan study](/archive/buildings/wangye/) includes the 1929 photograph used for the roof silhouette, stage and quay wall. [The temple history](https://cbgc.scol.com.cn/custom/174109) describes the surviving riverside stage.
- The landing and boiling room combine Yangtse Corporation photographs YC-s26, YC-s34 and YC-s18 from the University of Bristol collection. The workshop location, workers, lighting and timing are invented. The two sound loops are derived from the generated soundtrack of the site's saltworks film.

## Rendering

The [Astra examples](https://github.com/flowith-ai/awesome-gpt-6.3-astra/blob/main/cases/3d.md) informed the choice of an in-browser world. The water uses the Three.js Water add-on with procedurally generated normals, following the [Three.js ocean example](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_shaders_ocean.html). Static architecture is batched by reach. Moving limbs share instanced geometry. The camera, reflections, gestures and steam run on one scene clock. Opening the notes pauses it.

Run npm ci and npm run build, then npm run preview. Check all five stop buttons, the range slider, drag rotation, the sound toggle, the archive notes and the walk back to the boat. With reduced motion the boat waits for a play command. The original film is linked as a fallback when WebGL 2 is unavailable.
