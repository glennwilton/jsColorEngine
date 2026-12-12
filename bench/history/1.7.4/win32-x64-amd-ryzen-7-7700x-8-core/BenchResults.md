# Benchmark results — generated

**jsColorEngine docs:**
[← Project README](../README.md) ·
[Performance](./deepdive/Performance.md) ·
[LittleCMS comparison](./LcmsComparison.md) ·
[Parallel pool](./pool.md) ·
[Bench](./Bench.md)

---

> **Generated file — do not edit.** Every table was written by the bench
> that measured it (`harness/lib/emit.cjs`) and rendered by
> `scripts/build_bench_results.js`. To refresh:
>
>     node harness/reproduce.js
>     node scripts/build_bench_results.js
>
> Run `2026-12-12T03-14-44` · measured 2026-12-12 · jsCE 1.7.4 · package now **1.7.4**

Other pages should **link to a table here** rather than restating its
numbers: prose keeps the finding, this page owns the figures. The
[citation index](#citation-index) lists what points where, so a
re-measurement is a finite job rather than a search.

## Conditions

| | |
|---|---|
| Date | 2026-12-12 |
| CPU | AMD Ryzen 7 7700X 8-Core Processor              (16 logical) |
| RAM | 31.1 GB |
| JS host | Node v24.16.0, win32 x64 |
| lcms native host | WSL2 (Ubuntu), gcc (Ubuntu 9.3.0-17ubuntu1~20.04) 9.3.0 |
| lcms-wasm version | 1.0.5 |
| jsColorEngine version | 1.7.4 |
| Photo corpus | 5 images, 3,939,000 px, mean adjacency 17.3% RGB / 17.89% CMYK |
| Content size | 1,048,576 px |
| Size sweep | 16384,65536,1048576,10485760 |
| Mode | full |

`taskset -c 0` pins the native binary to one core. Every JS measurement
runs in its own process with its own warmup.

## Contents

- [RGB -> RGB  (matrix) — jsCE vs lcms-wasm, 1024K px](#table-js-content-rgb-rgb-matrix-1024k) — `js.content.rgb-rgb-matrix.1024k`
- [RGB -> Lab — jsCE vs lcms-wasm, 1024K px](#table-js-content-rgb-lab-1024k) — `js.content.rgb-lab.1024k`
- [RGB -> CMYK — jsCE vs lcms-wasm, 1024K px](#table-js-content-rgb-cmyk-1024k) — `js.content.rgb-cmyk.1024k`
- [CMYK -> RGB — jsCE vs lcms-wasm, 1024K px](#table-js-content-cmyk-rgb-1024k) — `js.content.cmyk-rgb.1024k`
- [CMYK -> CMYK — jsCE vs lcms-wasm, 1024K px](#table-js-content-cmyk-cmyk-1024k) — `js.content.cmyk-cmyk.1024k`
- [RGB -> RGB  (softproof) — jsCE vs lcms-wasm, 1024K px](#table-js-content-rgb-rgb-softproof-1024k) — `js.content.rgb-rgb-softproof.1024k`
- [RGB -> RGB  (matrix) — jsCE vs lcms-wasm, 1024K px, per image](#table-js-perimage-rgb-rgb-matrix-1024k) — `js.perimage.rgb-rgb-matrix.1024k`
- [RGB -> Lab — jsCE vs lcms-wasm, 1024K px, per image](#table-js-perimage-rgb-lab-1024k) — `js.perimage.rgb-lab.1024k`
- [RGB -> CMYK — jsCE vs lcms-wasm, 1024K px, per image](#table-js-perimage-rgb-cmyk-1024k) — `js.perimage.rgb-cmyk.1024k`
- [CMYK -> RGB — jsCE vs lcms-wasm, 1024K px, per image](#table-js-perimage-cmyk-rgb-1024k) — `js.perimage.cmyk-rgb.1024k`
- [CMYK -> CMYK — jsCE vs lcms-wasm, 1024K px, per image](#table-js-perimage-cmyk-cmyk-1024k) — `js.perimage.cmyk-cmyk.1024k`
- [RGB -> RGB  (softproof) — jsCE vs lcms-wasm, 1024K px, per image](#table-js-perimage-rgb-rgb-softproof-1024k) — `js.perimage.rgb-rgb-softproof.1024k`
- [RGB -> RGB  (matrix) — jsCE vs lcms-wasm, 16K px, size sweep](#table-js-sweep-rgb-rgb-matrix-16k) — `js.sweep.rgb-rgb-matrix.16k`
- [RGB -> Lab — jsCE vs lcms-wasm, 16K px, size sweep](#table-js-sweep-rgb-lab-16k) — `js.sweep.rgb-lab.16k`
- [RGB -> CMYK — jsCE vs lcms-wasm, 16K px, size sweep](#table-js-sweep-rgb-cmyk-16k) — `js.sweep.rgb-cmyk.16k`
- [CMYK -> RGB — jsCE vs lcms-wasm, 16K px, size sweep](#table-js-sweep-cmyk-rgb-16k) — `js.sweep.cmyk-rgb.16k`
- [CMYK -> CMYK — jsCE vs lcms-wasm, 16K px, size sweep](#table-js-sweep-cmyk-cmyk-16k) — `js.sweep.cmyk-cmyk.16k`
- [RGB -> RGB  (softproof) — jsCE vs lcms-wasm, 16K px, size sweep](#table-js-sweep-rgb-rgb-softproof-16k) — `js.sweep.rgb-rgb-softproof.16k`
- [RGB -> RGB  (matrix) — jsCE vs lcms-wasm, 64K px, size sweep](#table-js-sweep-rgb-rgb-matrix-64k) — `js.sweep.rgb-rgb-matrix.64k`
- [RGB -> Lab — jsCE vs lcms-wasm, 64K px, size sweep](#table-js-sweep-rgb-lab-64k) — `js.sweep.rgb-lab.64k`
- [RGB -> CMYK — jsCE vs lcms-wasm, 64K px, size sweep](#table-js-sweep-rgb-cmyk-64k) — `js.sweep.rgb-cmyk.64k`
- [CMYK -> RGB — jsCE vs lcms-wasm, 64K px, size sweep](#table-js-sweep-cmyk-rgb-64k) — `js.sweep.cmyk-rgb.64k`
- [CMYK -> CMYK — jsCE vs lcms-wasm, 64K px, size sweep](#table-js-sweep-cmyk-cmyk-64k) — `js.sweep.cmyk-cmyk.64k`
- [RGB -> RGB  (softproof) — jsCE vs lcms-wasm, 64K px, size sweep](#table-js-sweep-rgb-rgb-softproof-64k) — `js.sweep.rgb-rgb-softproof.64k`
- [RGB -> RGB  (matrix) — jsCE vs lcms-wasm, 1024K px, size sweep](#table-js-sweep-rgb-rgb-matrix-1024k) — `js.sweep.rgb-rgb-matrix.1024k`
- [RGB -> Lab — jsCE vs lcms-wasm, 1024K px, size sweep](#table-js-sweep-rgb-lab-1024k) — `js.sweep.rgb-lab.1024k`
- [RGB -> CMYK — jsCE vs lcms-wasm, 1024K px, size sweep](#table-js-sweep-rgb-cmyk-1024k) — `js.sweep.rgb-cmyk.1024k`
- [CMYK -> RGB — jsCE vs lcms-wasm, 1024K px, size sweep](#table-js-sweep-cmyk-rgb-1024k) — `js.sweep.cmyk-rgb.1024k`
- [CMYK -> CMYK — jsCE vs lcms-wasm, 1024K px, size sweep](#table-js-sweep-cmyk-cmyk-1024k) — `js.sweep.cmyk-cmyk.1024k`
- [RGB -> RGB  (softproof) — jsCE vs lcms-wasm, 1024K px, size sweep](#table-js-sweep-rgb-rgb-softproof-1024k) — `js.sweep.rgb-rgb-softproof.1024k`
- [RGB -> RGB  (matrix) — jsCE vs lcms-wasm, 10240K px, size sweep](#table-js-sweep-rgb-rgb-matrix-10240k) — `js.sweep.rgb-rgb-matrix.10240k`
- [RGB -> Lab — jsCE vs lcms-wasm, 10240K px, size sweep](#table-js-sweep-rgb-lab-10240k) — `js.sweep.rgb-lab.10240k`
- [RGB -> CMYK — jsCE vs lcms-wasm, 10240K px, size sweep](#table-js-sweep-rgb-cmyk-10240k) — `js.sweep.rgb-cmyk.10240k`
- [CMYK -> RGB — jsCE vs lcms-wasm, 10240K px, size sweep](#table-js-sweep-cmyk-rgb-10240k) — `js.sweep.cmyk-rgb.10240k`
- [CMYK -> CMYK — jsCE vs lcms-wasm, 10240K px, size sweep](#table-js-sweep-cmyk-cmyk-10240k) — `js.sweep.cmyk-cmyk.10240k`
- [RGB -> RGB  (softproof) — jsCE vs lcms-wasm, 10240K px, size sweep](#table-js-sweep-rgb-rgb-softproof-10240k) — `js.sweep.rgb-rgb-softproof.10240k`
- [Matrix-shaper kernel vs CLUT, accuracy against the exact pipeline, int16](#table-matrixshaper-accuracy-int16) — `matrixShaper.accuracy.int16`
- [Matrix-shaper kernel vs CLUT, accuracy against the exact pipeline, int8](#table-matrixshaper-accuracy-int8) — `matrixShaper.accuracy.int8`
- [Matrix-shaper kernel vs CLUT, int8, *prophoto -> *sRGB](#table-matrixshaper-throughput-int8) — `matrixShaper.throughput.int8`
- [Matrix-shaper kernel ratios, int8](#table-matrixshaper-ratios-int8) — `matrixShaper.ratios.int8`
- [Matrix-shaper kernel vs CLUT, int16, *prophoto -> *sRGB](#table-matrixshaper-throughput-int16) — `matrixShaper.throughput.int16`
- [Matrix-shaper kernel ratios, int16](#table-matrixshaper-ratios-int16) — `matrixShaper.ratios.int16`
- [Pixel cache (BETA), accuracy path — RGB -> RGB  (matrix)](#table-pixelcache-accuracypath-rgb-rgb-matrix) — `pixelCache.accuracyPath.rgb-rgb-matrix`
- [Pixel cache (BETA), accuracy path — RGB -> Lab](#table-pixelcache-accuracypath-rgb-lab) — `pixelCache.accuracyPath.rgb-lab`
- [Pixel cache (BETA), accuracy path — RGB -> CMYK](#table-pixelcache-accuracypath-rgb-cmyk) — `pixelCache.accuracyPath.rgb-cmyk`
- [Pixel cache (BETA), accuracy path — CMYK -> RGB](#table-pixelcache-accuracypath-cmyk-rgb) — `pixelCache.accuracyPath.cmyk-rgb`
- [Pixel cache (BETA), accuracy path — CMYK -> CMYK](#table-pixelcache-accuracypath-cmyk-cmyk) — `pixelCache.accuracyPath.cmyk-cmyk`
- [Pixel cache (BETA), accuracy path — RGB -> RGB  (softproof)](#table-pixelcache-accuracypath-rgb-rgb-softproof) — `pixelCache.accuracyPath.rgb-rgb-softproof`
- [Pixel cache, in-kernel WASM — RGB -> RGB  (matrix)](#table-pixelcache-inkernel-rgb-rgb-matrix) — `pixelCache.inKernel.rgb-rgb-matrix`
- [Pixel cache, in-kernel WASM — RGB -> Lab](#table-pixelcache-inkernel-rgb-lab) — `pixelCache.inKernel.rgb-lab`
- [Pixel cache, in-kernel WASM — RGB -> CMYK](#table-pixelcache-inkernel-rgb-cmyk) — `pixelCache.inKernel.rgb-cmyk`
- [Pixel cache, in-kernel WASM — CMYK -> RGB](#table-pixelcache-inkernel-cmyk-rgb) — `pixelCache.inKernel.cmyk-rgb`
- [Pixel cache, in-kernel WASM — CMYK -> CMYK](#table-pixelcache-inkernel-cmyk-cmyk) — `pixelCache.inKernel.cmyk-cmyk`
- [Pixel cache, in-kernel WASM — RGB -> RGB  (softproof)](#table-pixelcache-inkernel-rgb-rgb-softproof) — `pixelCache.inKernel.rgb-rgb-softproof`
- [Matrix-shaper kernel vs CLUT in the worker pool — noise](#table-pool-matrixshaper-noise) — `pool.matrixShaper.noise`
- [Matrix-shaper kernel vs CLUT in the worker pool — photo](#table-pool-matrixshaper-photo) — `pool.matrixShaper.photo`
- [Worker pool — peak speedup vs sequential, by kernel and content](#table-pool-peak) — `pool.peak`
- [Worker pool — every worker count](#table-pool-scaling) — `pool.scaling`
- [Throughput on synthetic LUTs — narrow input and wide output](#table-smalldim-throughput) — `smallDim.throughput`
- [Solo control bench — one image, one engine, one process (rgb2cmyk)](#table-solo-rgb2cmyk) — `solo.rgb2cmyk`
- [Solo control bench — one image, one engine, one process (rgb2lab)](#table-solo-rgb2lab) — `solo.rgb2lab`

<a id="table-js-content-rgb-rgb-matrix-1024k"></a>

### RGB -> RGB  (matrix) — jsCE vs lcms-wasm, 1024K px

`js.content.rgb-rgb-matrix.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 1016892 | 28.3 | 47.1 | 94.2 | 62.8 | 63.2 | 1.5 |
| gradient | 75 | 256 | 0.01 | 59.8 | 305.3 | 65 | 65.1 | 4.7 |
| blocks16 | 93.8 | 4095 | 0.11 | 58.7 | 400.3 | 66.4 | 65.3 | 6.03 |
| solid | 100 | 1 | 0 | 62.4 | 428.5 | 66.5 | 64.7 | 6.45 |
| photo | 13.2 | 41077 | 1.14 | 52.1 | 110.8 | 65.7 | 66 | 1.69 |

<a id="table-js-content-rgb-lab-1024k"></a>

### RGB -> Lab — jsCE vs lcms-wasm, 1024K px

`js.content.rgb-lab.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 1016892 | 28.3 | 47.8 | 94.3 | 30.4 | 35.9 | 3.1 |
| gradient | 75 | 256 | 0.01 | 58.5 | 311.9 | 62.3 | 48.3 | 5.01 |
| blocks16 | 93.8 | 4095 | 0.11 | 59.8 | 405.6 | 74.9 | 47.6 | 5.42 |
| solid | 100 | 1 | 0 | 60.9 | 476.7 | 89.6 | 47.1 | 5.32 |
| photo | 13.2 | 41077 | 1.14 | 52.6 | 109 | 33.9 | 39.9 | 3.22 |

<a id="table-js-content-rgb-cmyk-1024k"></a>

### RGB -> CMYK — jsCE vs lcms-wasm, 1024K px

`js.content.rgb-cmyk.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 1016892 | 28.3 | 42.6 | 96 | 31.1 | 36 | 3.09 |
| gradient | 75 | 256 | 0.01 | 52.9 | 305.2 | 63.9 | 46 | 4.78 |
| blocks16 | 93.8 | 4095 | 0.11 | 50.8 | 396.9 | 74.5 | 44.5 | 5.33 |
| solid | 100 | 1 | 0 | 54 | 459.4 | 84.3 | 44.8 | 5.45 |
| photo | 13.2 | 41077 | 1.14 | 47 | 111.4 | 34 | 37.1 | 3.27 |

<a id="table-js-content-cmyk-rgb-1024k"></a>

### CMYK -> RGB — jsCE vs lcms-wasm, 1024K px

`js.content.cmyk-rgb.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 17x17x17x17 · **clutCells** 83521

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 1048576 | 12.55 | 29.7 | 66.3 | 21.3 | 21.4 | 3.11 |
| gradient | 75 | 256 | 0 | 35.1 | 218 | 49.4 | 24.7 | 4.42 |
| blocks16 | 93.8 | 4096 | 0.05 | 37.5 | 320.5 | 67.5 | 24.4 | 4.75 |
| solid | 100 | 1 | 0 | 38 | 423.6 | 89.7 | 25.9 | 4.72 |
| photo | 13.3 | 35074 | 0.42 | 43.5 | 79.8 | 24.9 | 23.8 | 3.21 |

<a id="table-js-content-cmyk-cmyk-1024k"></a>

### CMYK -> CMYK — jsCE vs lcms-wasm, 1024K px

`js.content.cmyk-cmyk.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 17x17x17x17 · **clutCells** 83521

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 1048576 | 12.55 | 26.2 | 66.5 | 18.8 | 19.7 | 3.55 |
| gradient | 75 | 256 | 0 | 30.5 | 217.9 | 46.9 | 23.8 | 4.65 |
| blocks16 | 93.8 | 4096 | 0.05 | 31.4 | 320.2 | 67.8 | 23.6 | 4.72 |
| solid | 100 | 1 | 0 | 31.9 | 402.6 | 83.3 | 24.9 | 4.83 |
| photo | 13.3 | 35074 | 0.42 | 36.4 | 78.5 | 22.4 | 23.3 | 3.51 |

<a id="table-js-content-rgb-rgb-softproof-1024k"></a>

### RGB -> RGB  (softproof) — jsCE vs lcms-wasm, 1024K px

`js.content.rgb-rgb-softproof.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 1016892 | 28.3 | 47.6 | 94.7 | 32.9 | 34.8 | 2.88 |
| gradient | 75 | 256 | 0.01 | 60 | 309.7 | 58.4 | 46.7 | 5.3 |
| blocks16 | 93.8 | 4095 | 0.11 | 59.2 | 415.4 | 74.8 | 47.2 | 5.56 |
| solid | 100 | 1 | 0 | 62.2 | 460.8 | 88.7 | 47.8 | 5.19 |
| photo | 13.2 | 41077 | 1.14 | 53.3 | 111.3 | 33.9 | 38.2 | 3.28 |

<a id="table-js-perimage-rgb-rgb-matrix-1024k"></a>

### RGB -> RGB  (matrix) — jsCE vs lcms-wasm, 1024K px, per image

`js.perimage.rgb-rgb-matrix.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| image:annie-spratt-askpr0s66Rg-unsplash-PHOTO_ | 10.3 | 6429 | 0.18 | 53.9 | 114.5 | 65.1 | 65.8 | 1.76 |
| image:jacek-dylag-559115_STRAWBERRIES-unsplash | 16.1 | 152752 | 4.25 | 52.4 | 105.8 | 65.7 | 65.2 | 1.61 |
| image:library-of-congress-tqpsi_BPfC_ILLUSTRAT | 42 | 71661 | 1.99 | 54.5 | 135.6 | 66.2 | 66.3 | 2.05 |
| image:melanie-kreutz-hMMc7mvb34A-unsplash_SUNF | 14.6 | 116552 | 3.24 | 52 | 105.7 | 66 | 64.9 | 1.6 |
| image:rod-long-4dcsLxQxSHY-unsplash_BEACH | 6.9 | 229716 | 6.39 | 51.1 | 103.9 | 65.1 | 65.2 | 1.6 |

<a id="table-js-perimage-rgb-lab-1024k"></a>

### RGB -> Lab — jsCE vs lcms-wasm, 1024K px, per image

`js.perimage.rgb-lab.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| image:annie-spratt-askpr0s66Rg-unsplash-PHOTO_ | 10.3 | 6429 | 0.18 | 52.3 | 115 | 34 | 41.3 | 3.38 |
| image:jacek-dylag-559115_STRAWBERRIES-unsplash | 16.1 | 152752 | 4.25 | 52.1 | 106.2 | 34.3 | 39.8 | 3.09 |
| image:library-of-congress-tqpsi_BPfC_ILLUSTRAT | 42 | 71661 | 1.99 | 55 | 137.4 | 40.1 | 42.5 | 3.42 |
| image:melanie-kreutz-hMMc7mvb34A-unsplash_SUNF | 14.6 | 116552 | 3.24 | 52.3 | 106.7 | 32.5 | 39.6 | 3.29 |
| image:rod-long-4dcsLxQxSHY-unsplash_BEACH | 6.9 | 229716 | 6.39 | 50.9 | 103.1 | 31.7 | 39 | 3.25 |

<a id="table-js-perimage-rgb-cmyk-1024k"></a>

### RGB -> CMYK — jsCE vs lcms-wasm, 1024K px, per image

`js.perimage.rgb-cmyk.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| image:annie-spratt-askpr0s66Rg-unsplash-PHOTO_ | 10.3 | 6429 | 0.18 | 46.6 | 114.5 | 35 | 38.8 | 3.27 |
| image:jacek-dylag-559115_STRAWBERRIES-unsplash | 16.1 | 152752 | 4.25 | 45.5 | 107.4 | 33.6 | 37.4 | 3.2 |
| image:library-of-congress-tqpsi_BPfC_ILLUSTRAT | 42 | 71661 | 1.99 | 48.3 | 138.2 | 39.5 | 40.3 | 3.5 |
| image:melanie-kreutz-hMMc7mvb34A-unsplash_SUNF | 14.6 | 116552 | 3.24 | 46.1 | 93.6 | 32.5 | 38.4 | 2.88 |
| image:rod-long-4dcsLxQxSHY-unsplash_BEACH | 6.9 | 229716 | 6.39 | 45.8 | 106.2 | 31.4 | 37.7 | 3.38 |

<a id="table-js-perimage-cmyk-rgb-1024k"></a>

### CMYK -> RGB — jsCE vs lcms-wasm, 1024K px, per image

`js.perimage.cmyk-rgb.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 17x17x17x17 · **clutCells** 83521

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| image:annie-spratt-askpr0s66Rg-unsplash-PHOTO_ | 10.3 | 6332 | 0.08 | 35.3 | 81.7 | 25.1 | 24 | 3.25 |
| image:jacek-dylag-559115_STRAWBERRIES-unsplash | 17.6 | 103888 | 1.24 | 35.4 | 80.3 | 24.8 | 23.8 | 3.24 |
| image:library-of-congress-tqpsi_BPfC_ILLUSTRAT | 42.2 | 67211 | 0.8 | 36.2 | 105.1 | 31.2 | 24.2 | 3.37 |
| image:melanie-kreutz-hMMc7mvb34A-unsplash_SUNF | 15.6 | 86185 | 1.03 | 36.3 | 83 | 25.2 | 24.1 | 3.3 |
| image:rod-long-4dcsLxQxSHY-unsplash_BEACH | 7.1 | 201835 | 2.42 | 35.3 | 78.7 | 23.9 | 23.5 | 3.3 |

<a id="table-js-perimage-cmyk-cmyk-1024k"></a>

### CMYK -> CMYK — jsCE vs lcms-wasm, 1024K px, per image

`js.perimage.cmyk-cmyk.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 17x17x17x17 · **clutCells** 83521

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| image:annie-spratt-askpr0s66Rg-unsplash-PHOTO_ | 10.3 | 6332 | 0.08 | 30.3 | 76.2 | 22.1 | 23.4 | 3.45 |
| image:jacek-dylag-559115_STRAWBERRIES-unsplash | 17.6 | 103888 | 1.24 | 31.2 | 80.9 | 22.7 | 22.9 | 3.57 |
| image:library-of-congress-tqpsi_BPfC_ILLUSTRAT | 42.2 | 67211 | 0.8 | 30.7 | 104.8 | 29 | 23.7 | 3.62 |
| image:melanie-kreutz-hMMc7mvb34A-unsplash_SUNF | 15.6 | 86185 | 1.03 | 31.2 | 82.9 | 22.9 | 23.4 | 3.62 |
| image:rod-long-4dcsLxQxSHY-unsplash_BEACH | 7.1 | 201835 | 2.42 | 30.4 | 78.4 | 21.2 | 23 | 3.69 |

<a id="table-js-perimage-rgb-rgb-softproof-1024k"></a>

### RGB -> RGB  (softproof) — jsCE vs lcms-wasm, 1024K px, per image

`js.perimage.rgb-rgb-softproof.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| image:annie-spratt-askpr0s66Rg-unsplash-PHOTO_ | 10.3 | 6429 | 0.18 | 53 | 112.1 | 34 | 38.2 | 3.29 |
| image:jacek-dylag-559115_STRAWBERRIES-unsplash | 16.1 | 152752 | 4.25 | 51.8 | 105.7 | 33.6 | 36.9 | 3.15 |
| image:library-of-congress-tqpsi_BPfC_ILLUSTRAT | 42 | 71661 | 1.99 | 54.2 | 137.2 | 40.4 | 41.3 | 3.39 |
| image:melanie-kreutz-hMMc7mvb34A-unsplash_SUNF | 14.6 | 116552 | 3.24 | 52.1 | 107.6 | 33.3 | 35.8 | 3.24 |
| image:rod-long-4dcsLxQxSHY-unsplash_BEACH | 6.9 | 229716 | 6.39 | 50.9 | 103.9 | 31.8 | 37.9 | 3.26 |

<a id="table-js-sweep-rgb-rgb-matrix-16k"></a>

### RGB -> RGB  (matrix) — jsCE vs lcms-wasm, 16K px, size sweep

`js.sweep.rgb-rgb-matrix.16k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 16384 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 16379 | 0.46 | 58.5 | 146 | 63.2 | 63.9 | 2.31 |

<a id="table-js-sweep-rgb-lab-16k"></a>

### RGB -> Lab — jsCE vs lcms-wasm, 16K px, size sweep

`js.sweep.rgb-lab.16k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 16384 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 16379 | 0.46 | 57.7 | 146.6 | 37.5 | 48.3 | 3.9 |

<a id="table-js-sweep-rgb-cmyk-16k"></a>

### RGB -> CMYK — jsCE vs lcms-wasm, 16K px, size sweep

`js.sweep.rgb-cmyk.16k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 16384 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 16379 | 0.46 | 50.6 | 139.2 | 33.5 | 41.3 | 4.16 |

<a id="table-js-sweep-cmyk-rgb-16k"></a>

### CMYK -> RGB — jsCE vs lcms-wasm, 16K px, size sweep

`js.sweep.cmyk-rgb.16k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 16384 · **medianOf** 5 · **clut** 17x17x17x17 · **clutCells** 83521

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 16384 | 0.2 | 30.5 | 76.8 | 21.4 | 21.6 | 3.59 |

<a id="table-js-sweep-cmyk-cmyk-16k"></a>

### CMYK -> CMYK — jsCE vs lcms-wasm, 16K px, size sweep

`js.sweep.cmyk-cmyk.16k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 16384 · **medianOf** 5 · **clut** 17x17x17x17 · **clutCells** 83521

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 16384 | 0.2 | 26.3 | 73.5 | 19 | 20 | 3.86 |

<a id="table-js-sweep-rgb-rgb-softproof-16k"></a>

### RGB -> RGB  (softproof) — jsCE vs lcms-wasm, 16K px, size sweep

`js.sweep.rgb-rgb-softproof.16k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 16384 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 16379 | 0.46 | 57.9 | 148.7 | 35.1 | 46.2 | 4.24 |

<a id="table-js-sweep-rgb-rgb-matrix-64k"></a>

### RGB -> RGB  (matrix) — jsCE vs lcms-wasm, 64K px, size sweep

`js.sweep.rgb-rgb-matrix.64k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 65536 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 65394 | 1.82 | 55.3 | 92.3 | 63.8 | 64.1 | 1.45 |

<a id="table-js-sweep-rgb-lab-64k"></a>

### RGB -> Lab — jsCE vs lcms-wasm, 64K px, size sweep

`js.sweep.rgb-lab.64k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 65536 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 65394 | 1.82 | 56.1 | 91.7 | 31.3 | 36.3 | 2.93 |

<a id="table-js-sweep-rgb-cmyk-64k"></a>

### RGB -> CMYK — jsCE vs lcms-wasm, 64K px, size sweep

`js.sweep.rgb-cmyk.64k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 65536 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 65394 | 1.82 | 48.4 | 92.2 | 31.1 | 35.3 | 2.96 |

<a id="table-js-sweep-cmyk-rgb-64k"></a>

### CMYK -> RGB — jsCE vs lcms-wasm, 64K px, size sweep

`js.sweep.cmyk-rgb.64k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 65536 · **medianOf** 5 · **clut** 17x17x17x17 · **clutCells** 83521

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 65536 | 0.78 | 30.6 | 65.2 | 21 | 21.6 | 3.11 |

<a id="table-js-sweep-cmyk-cmyk-64k"></a>

### CMYK -> CMYK — jsCE vs lcms-wasm, 64K px, size sweep

`js.sweep.cmyk-cmyk.64k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 65536 · **medianOf** 5 · **clut** 17x17x17x17 · **clutCells** 83521

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 65536 | 0.78 | 26.3 | 63.4 | 18.9 | 19.5 | 3.35 |

<a id="table-js-sweep-rgb-rgb-softproof-64k"></a>

### RGB -> RGB  (softproof) — jsCE vs lcms-wasm, 64K px, size sweep

`js.sweep.rgb-rgb-softproof.64k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 65536 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 65394 | 1.82 | 53.1 | 88 | 32.6 | 36.3 | 2.7 |

<a id="table-js-sweep-rgb-rgb-matrix-1024k"></a>

### RGB -> RGB  (matrix) — jsCE vs lcms-wasm, 1024K px, size sweep

`js.sweep.rgb-rgb-matrix.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 1016892 | 28.3 | 47.6 | 95.6 | 66.4 | 63.6 | 1.44 |

<a id="table-js-sweep-rgb-lab-1024k"></a>

### RGB -> Lab — jsCE vs lcms-wasm, 1024K px, size sweep

`js.sweep.rgb-lab.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 1016892 | 28.3 | 47 | 94.3 | 30.4 | 36.9 | 3.1 |

<a id="table-js-sweep-rgb-cmyk-1024k"></a>

### RGB -> CMYK — jsCE vs lcms-wasm, 1024K px, size sweep

`js.sweep.rgb-cmyk.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 1016892 | 28.3 | 41.9 | 95.2 | 30.5 | 35.3 | 3.12 |

<a id="table-js-sweep-cmyk-rgb-1024k"></a>

### CMYK -> RGB — jsCE vs lcms-wasm, 1024K px, size sweep

`js.sweep.cmyk-rgb.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 17x17x17x17 · **clutCells** 83521

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 1048576 | 12.55 | 29.8 | 66.9 | 20.5 | 21.3 | 3.26 |

<a id="table-js-sweep-cmyk-cmyk-1024k"></a>

### CMYK -> CMYK — jsCE vs lcms-wasm, 1024K px, size sweep

`js.sweep.cmyk-cmyk.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 17x17x17x17 · **clutCells** 83521

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 1048576 | 12.55 | 25.6 | 65.8 | 18.7 | 19.9 | 3.52 |

<a id="table-js-sweep-rgb-rgb-softproof-1024k"></a>

### RGB -> RGB  (softproof) — jsCE vs lcms-wasm, 1024K px, size sweep

`js.sweep.rgb-rgb-softproof.1024k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 1016892 | 28.3 | 47.3 | 95.3 | 32 | 36.9 | 2.98 |

<a id="table-js-sweep-rgb-rgb-matrix-10240k"></a>

### RGB -> RGB  (matrix) — jsCE vs lcms-wasm, 10240K px, size sweep

`js.sweep.rgb-rgb-matrix.10240k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 10485760 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 7810586 | 217.34 | 48 | 94.2 | 63.1 | 62.2 | 1.49 |

<a id="table-js-sweep-rgb-lab-10240k"></a>

### RGB -> Lab — jsCE vs lcms-wasm, 10240K px, size sweep

`js.sweep.rgb-lab.10240k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 10485760 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 7810586 | 217.34 | 47.5 | 94.5 | 30.2 | 36.8 | 3.13 |

<a id="table-js-sweep-rgb-cmyk-10240k"></a>

### RGB -> CMYK — jsCE vs lcms-wasm, 10240K px, size sweep

`js.sweep.rgb-cmyk.10240k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 10485760 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 7810586 | 217.34 | 43.5 | 96.2 | 31.2 | 35.3 | 3.08 |

<a id="table-js-sweep-cmyk-rgb-10240k"></a>

### CMYK -> RGB — jsCE vs lcms-wasm, 10240K px, size sweep

`js.sweep.cmyk-rgb.10240k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 10485760 · **medianOf** 5 · **clut** 17x17x17x17 · **clutCells** 83521

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 10485760 | 125.55 | 28.8 | 64.4 | 21.2 | 22.2 | 3.04 |

<a id="table-js-sweep-cmyk-cmyk-10240k"></a>

### CMYK -> CMYK — jsCE vs lcms-wasm, 10240K px, size sweep

`js.sweep.cmyk-cmyk.10240k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 10485760 · **medianOf** 5 · **clut** 17x17x17x17 · **clutCells** 83521

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 10485760 | 125.55 | 26 | 64.7 | 19.3 | 19.8 | 3.36 |

<a id="table-js-sweep-rgb-rgb-softproof-10240k"></a>

### RGB -> RGB  (softproof) — jsCE vs lcms-wasm, 10240K px, size sweep

`js.sweep.rgb-rgb-softproof.10240k` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 10485760 · **medianOf** 5 · **clut** 33x33x33 · **clutCells** 35937

| Content | adj % | Distinct | cover | jsCE int | jsCE SIMD | lcms-wasm | lcms-wasm NOCACHE | jsCE SIMD / lcms-wasm |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| noise | 0 | 7810586 | 217.34 | 47.7 | 95.3 | 31.8 | 36.3 | 3 |

<a id="table-matrixshaper-accuracy-int16"></a>

### Matrix-shaper kernel vs CLUT, accuracy against the exact pipeline, int16

`matrixShaper.accuracy.int16` · LSB · measured by `harness/matrix_shaper_kernel/accuracy.js` · jsCE **1.7.4** · 2026-12-12

**bits** 16 · **coloursPerPair** 113157 · **reference** buildLut:false, wasmMatrixShaper:false

| Pair | Variant | Kernel Max Lsb | Kernel Mean Lsb | Kernel Over1 Pct | Clut Max Lsb | Clut Mean Lsb | Clut Over1 Pct |
|---|---|---:|---:|---:|---:|---:|---:|
| *sRGB -> *AdobeRGB | 16-simd | 1 | 0.1859 | 0 | 1199 | 19.7007 | 41.544 |
| *AdobeRGB -> *sRGB | 16-simd | 1 | 0.1132 | 0 | 3934 | 26.2584 | 61.949 |
| *sRGB -> *prophoto | 16-simd | 1 | 0.176 | 0 | 492 | 9.9191 | 89.242 |
| *prophoto -> *sRGB | 16-simd | 1 | 0.1105 | 0 | 6668 | 54.3403 | 65.499 |
| *sRGB -> *applergb | 16-simd | 1 | 0.158 | 0 | 1505 | 19.4496 | 64.301 |
| *sRGB -> *colormatch | 16-simd | 1 | 0.1586 | 0 | 1836 | 20.1627 | 65.86 |

<a id="table-matrixshaper-accuracy-int8"></a>

### Matrix-shaper kernel vs CLUT, accuracy against the exact pipeline, int8

`matrixShaper.accuracy.int8` · LSB · measured by `harness/matrix_shaper_kernel/accuracy.js` · jsCE **1.7.4** · 2026-12-12

**bits** 8 · **coloursPerPair** 262144 · **reference** buildLut:false, wasmMatrixShaper:false

| Pair | Variant | Kernel Max Lsb | Kernel Mean Lsb | Kernel Over1 Pct | Clut Max Lsb | Clut Mean Lsb | Clut Over1 Pct |
|---|---|---:|---:|---:|---:|---:|---:|
| *sRGB -> *AdobeRGB | 8-simd | 1 | 0.0013 | 0 | 4 | 0.0349 | 0.594 |
| *AdobeRGB -> *sRGB | 8-simd | 1 | 0.001 | 0 | 19 | 0.0942 | 1.27 |
| *sRGB -> *prophoto | 8-simd | 1 | 0.0012 | 0 | 2 | 0.0125 | 0.001 |
| *prophoto -> *sRGB | 8-simd | 1 | 0.0009 | 0 | 25 | 0.1764 | 2.462 |
| *sRGB -> *applergb | 8-simd | 1 | 0.0014 | 0 | 6 | 0.0564 | 1.458 |
| *sRGB -> *colormatch | 8-simd | 1 | 0.0013 | 0 | 7 | 0.0565 | 1.389 |

<a id="table-matrixshaper-throughput-int8"></a>

### Matrix-shaper kernel vs CLUT, int8, *prophoto -> *sRGB

`matrixShaper.throughput.int8` · MPx/s · measured by `harness/matrix_shaper_kernel/throughput.js` · jsCE **1.7.4** · 2026-12-12

**bits** 8 · **pixels** 4194304 · **reps** 5 · **pair** *prophoto → *sRGB · **best** best of 5

| Path | Solid | Noise | Photo |
|---|---:|---:|---:|
| kernel, SIMD | 334.4 | 321.7 | 326.9 |
| kernel, scalar | 217.7 | 69.2 | 184.2 |
| kernel, plain JS | 94.4 | 57.7 | 89.9 |
| CLUT (default lutMode) | 529.2 | 98.3 | 113.6 |
| JS stage pipeline | 10 | 8.2 | 8.7 |

<a id="table-matrixshaper-ratios-int8"></a>

### Matrix-shaper kernel ratios, int8

`matrixShaper.ratios.int8` · x · measured by `harness/matrix_shaper_kernel/throughput.js` · jsCE **1.7.4** · 2026-12-12

**bits** 8 · **pair** *prophoto → *sRGB

| Content | SIMD / CLUT | SIMD / scalar | SIMD / plain JS | JS / pipeline |
|---|---:|---:|---:|---:|
| solid | 0.63 | 1.54 | 3.54 | 9.4 |
| noise | 3.27 | 4.65 | 5.57 | 7 |
| photo | 2.88 | 1.77 | 3.63 | 10.3 |

<a id="table-matrixshaper-throughput-int16"></a>

### Matrix-shaper kernel vs CLUT, int16, *prophoto -> *sRGB

`matrixShaper.throughput.int16` · MPx/s · measured by `harness/matrix_shaper_kernel/throughput.js` · jsCE **1.7.4** · 2026-12-12

**bits** 16 · **pixels** 4194304 · **reps** 5 · **pair** *prophoto → *sRGB · **best** best of 5

| Path | Solid | Noise | Photo |
|---|---:|---:|---:|
| kernel, SIMD | 230.6 | 194.4 | 209.4 |
| kernel, scalar | 102.2 | 63.4 | 98.5 |
| kernel, plain JS | 78.3 | 38.2 | 58.4 |
| CLUT (default lutMode) | 193 | 102 | 118.2 |
| JS stage pipeline | 9.9 | 8.1 | 8.6 |

<a id="table-matrixshaper-ratios-int16"></a>

### Matrix-shaper kernel ratios, int16

`matrixShaper.ratios.int16` · x · measured by `harness/matrix_shaper_kernel/throughput.js` · jsCE **1.7.4** · 2026-12-12

**bits** 16 · **pair** *prophoto → *sRGB

| Content | SIMD / CLUT | SIMD / scalar | SIMD / plain JS | JS / pipeline |
|---|---:|---:|---:|---:|
| solid | 1.19 | 2.26 | 2.95 | 7.9 |
| noise | 1.91 | 3.07 | 5.08 | 4.7 |
| photo | 1.77 | 2.12 | 3.59 | 6.8 |

<a id="table-pixelcache-accuracypath-rgb-rgb-matrix"></a>

### Pixel cache (BETA), accuracy path — RGB -> RGB  (matrix)

`pixelCache.accuracyPath.rgb-rgb-matrix` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 262144 · **buildLut** false · **baseline** its own uncached run

| Content | adj % | No Cache Mpxs | One Slot Mpxs | Slots32 Mpxs | Hit Pct32 | Gain32 Pct |
|---|---:|---:|---:|---:|---:|---:|
| noise | 0 | 253.9 | 253.44 | 246.84 | 0 | -3 |
| gradient | 75 | 261.09 | 259.93 | 260.37 | 0 | 0 |
| blocks16 | 93.8 | 270.06 | 272.81 | 271.51 | 0 | 1 |
| solid | 100 | 277.9 | 276.14 | 273.63 | 0 | -2 |
| photo | 8.6 | 262.45 | 270.73 | 267.4 | 0 | 2 |

<a id="table-pixelcache-accuracypath-rgb-lab"></a>

### Pixel cache (BETA), accuracy path — RGB -> Lab

`pixelCache.accuracyPath.rgb-lab` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 262144 · **buildLut** false · **baseline** its own uncached run

| Content | adj % | No Cache Mpxs | One Slot Mpxs | Slots32 Mpxs | Hit Pct32 | Gain32 Pct |
|---|---:|---:|---:|---:|---:|---:|
| noise | 0 | 7.69 | 6.39 | 6.19 | 0 | -20 |
| gradient | 75 | 8.47 | 16.16 | 15.63 | 75 | 85 |
| blocks16 | 93.8 | 8.46 | 25.81 | 23.54 | 94.4 | 178 |
| solid | 100 | 8.4 | 32.93 | 29.32 | 100 | 249 |
| photo | 8.6 | 7.79 | 7.04 | 8.18 | 32.8 | 5 |

<a id="table-pixelcache-accuracypath-rgb-cmyk"></a>

### Pixel cache (BETA), accuracy path — RGB -> CMYK

`pixelCache.accuracyPath.rgb-cmyk` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 262144 · **buildLut** false · **baseline** its own uncached run

| Content | adj % | No Cache Mpxs | One Slot Mpxs | Slots32 Mpxs | Hit Pct32 | Gain32 Pct |
|---|---:|---:|---:|---:|---:|---:|
| noise | 0 | 4.5 | 3.9 | 3.78 | 0 | -16 |
| gradient | 75 | 4.96 | 11.29 | 10.6 | 75 | 113 |
| blocks16 | 93.8 | 5.03 | 20.54 | 19.52 | 94.4 | 288 |
| solid | 100 | 5.07 | 27.89 | 27.81 | 100 | 448 |
| photo | 8.6 | 4.98 | 4.62 | 5.61 | 32.8 | 13 |

<a id="table-pixelcache-accuracypath-cmyk-rgb"></a>

### Pixel cache (BETA), accuracy path — CMYK -> RGB

`pixelCache.accuracyPath.cmyk-rgb` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 262144 · **buildLut** false · **baseline** its own uncached run

| Content | adj % | No Cache Mpxs | One Slot Mpxs | Slots32 Mpxs | Hit Pct32 | Gain32 Pct |
|---|---:|---:|---:|---:|---:|---:|
| noise | 0 | 5.8 | 4.85 | 4.72 | 0 | -19 |
| gradient | 75 | 6.96 | 14.15 | 12.94 | 75 | 86 |
| blocks16 | 93.8 | 6.98 | 23.05 | 21.31 | 94.4 | 205 |
| solid | 100 | 6.92 | 30.31 | 27.43 | 100 | 296 |
| photo | 8.6 | 6.36 | 5.59 | 6.49 | 31.4 | 2 |

<a id="table-pixelcache-accuracypath-cmyk-cmyk"></a>

### Pixel cache (BETA), accuracy path — CMYK -> CMYK

`pixelCache.accuracyPath.cmyk-cmyk` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 262144 · **buildLut** false · **baseline** its own uncached run

| Content | adj % | No Cache Mpxs | One Slot Mpxs | Slots32 Mpxs | Hit Pct32 | Gain32 Pct |
|---|---:|---:|---:|---:|---:|---:|
| noise | 0 | 5.23 | 4.4 | 4.31 | 0 | -18 |
| gradient | 75 | 6.5 | 13.11 | 12.43 | 75 | 91 |
| blocks16 | 93.8 | 6.56 | 21.29 | 20.4 | 94.4 | 211 |
| solid | 100 | 6.83 | 28.9 | 26.02 | 100 | 281 |
| photo | 8.6 | 6.05 | 5.27 | 6.12 | 31.4 | 1 |

<a id="table-pixelcache-accuracypath-rgb-rgb-softproof"></a>

### Pixel cache (BETA), accuracy path — RGB -> RGB  (softproof)

`pixelCache.accuracyPath.rgb-rgb-softproof` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 262144 · **buildLut** false · **baseline** its own uncached run

| Content | adj % | No Cache Mpxs | One Slot Mpxs | Slots32 Mpxs | Hit Pct32 | Gain32 Pct |
|---|---:|---:|---:|---:|---:|---:|
| noise | 0 | 2.82 | 2.53 | 2.42 | 0 | -14 |
| gradient | 75 | 3.26 | 8.78 | 8.4 | 75 | 158 |
| blocks16 | 93.8 | 3.2 | 18.53 | 18.02 | 94.4 | 463 |
| solid | 100 | 3.36 | 32.46 | 29.84 | 100 | 789 |
| photo | 8.6 | 3.13 | 2.93 | 3.64 | 32.8 | 16 |

<a id="table-pixelcache-inkernel-rgb-rgb-matrix"></a>

### Pixel cache, in-kernel WASM — RGB -> RGB  (matrix)

`pixelCache.inKernel.rgb-rgb-matrix` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 262144 · **lutMode** int-wasm-simd · **hints** 0 vs auto · **baseline** its own uncached image path

| Content | adj % | Off (0) | Auto | Auto / off | cache |
|---|---:|---:|---:|---:|---:|
| solid | 100 | 178.4 | 459.4 | 2.58 | 1 |
| photo | 8.6 | 112.7 | 106.2 | 0.94 | 1 |
| photo with 5% noise added | 0 | 98.7 | 90.1 | 0.91 | 1 |
| noise | 0 | 89.2 | 89 | 1 | 1 |

<a id="table-pixelcache-inkernel-rgb-lab"></a>

### Pixel cache, in-kernel WASM — RGB -> Lab

`pixelCache.inKernel.rgb-lab` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 262144 · **lutMode** int-wasm-simd · **hints** 0 vs auto · **baseline** its own uncached image path

| Content | adj % | Off (0) | Auto | Auto / off | cache |
|---|---:|---:|---:|---:|---:|
| solid | 100 | 188.2 | 488.5 | 2.6 | 1 |
| photo | 8.6 | 112.7 | 105.4 | 0.94 | 1 |
| photo with 5% noise added | 0 | 90 | 90 | 1 | 1 |
| noise | 0 | 89.2 | 88.1 | 0.99 | 1 |

<a id="table-pixelcache-inkernel-rgb-cmyk"></a>

### Pixel cache, in-kernel WASM — RGB -> CMYK

`pixelCache.inKernel.rgb-cmyk` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 262144 · **lutMode** int-wasm-simd · **hints** 0 vs auto · **baseline** its own uncached image path

| Content | adj % | Off (0) | Auto | Auto / off | cache |
|---|---:|---:|---:|---:|---:|
| solid | 100 | 172 | 404.1 | 2.35 | 1 |
| photo | 8.6 | 117.5 | 110.9 | 0.94 | 1 |
| photo with 5% noise added | 0 | 99.9 | 97.5 | 0.98 | 1 |
| noise | 0 | 97.7 | 95.3 | 0.97 | 1 |

<a id="table-pixelcache-inkernel-cmyk-rgb"></a>

### Pixel cache, in-kernel WASM — CMYK -> RGB

`pixelCache.inKernel.cmyk-rgb` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 262144 · **lutMode** int-wasm-simd · **hints** 0 vs auto · **baseline** its own uncached image path

| Content | adj % | Off (0) | Auto | Auto / off | cache |
|---|---:|---:|---:|---:|---:|
| solid | 100 | 106 | 473.4 | 4.46 | 1 |
| photo | 8.6 | 82.6 | 81.6 | 0.99 | 1 |
| photo with 5% noise added | 0 | 71.9 | 70.6 | 0.98 | 1 |
| noise | 0 | 69.9 | 67.2 | 0.96 | 1 |

<a id="table-pixelcache-inkernel-cmyk-cmyk"></a>

### Pixel cache, in-kernel WASM — CMYK -> CMYK

`pixelCache.inKernel.cmyk-cmyk` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 262144 · **lutMode** int-wasm-simd · **hints** 0 vs auto · **baseline** its own uncached image path

| Content | adj % | Off (0) | Auto | Auto / off | cache |
|---|---:|---:|---:|---:|---:|
| solid | 100 | 100.8 | 379.8 | 3.77 | 1 |
| photo | 8.6 | 79.8 | 78.8 | 0.99 | 1 |
| photo with 5% noise added | 0 | 68.7 | 68.3 | 0.99 | 1 |
| noise | 0 | 67.3 | 63.7 | 0.95 | 1 |

<a id="table-pixelcache-inkernel-rgb-rgb-softproof"></a>

### Pixel cache, in-kernel WASM — RGB -> RGB  (softproof)

`pixelCache.inKernel.rgb-rgb-softproof` · MPx/s · measured by `run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 262144 · **lutMode** int-wasm-simd · **hints** 0 vs auto · **baseline** its own uncached image path

| Content | adj % | Off (0) | Auto | Auto / off | cache |
|---|---:|---:|---:|---:|---:|
| solid | 100 | 187 | 502.1 | 2.68 | 1 |
| photo | 8.6 | 112.4 | 107.2 | 0.95 | 1 |
| photo with 5% noise added | 0 | 89.5 | 89.8 | 1 | 1 |
| noise | 0 | 89.2 | 87.2 | 0.98 | 1 |

<a id="table-pool-matrixshaper-noise"></a>

### Matrix-shaper kernel vs CLUT in the worker pool — noise

`pool.matrixShaper.noise` · MPx/s · measured by `harness/matrix_shaper_kernel/multicore.js` · jsCE **1.7.4** · 2026-12-12

**content** noise · **pair** *prophoto → *sRGB · **pixels** 4000000 · **runs** 5 · **sequentialClutMpxs** 97.9 · **sequentialKernelMpxs** 312.3 · **maxKernelVsClutLsb** 28

| Workers | Clut Mpxs | Clut Speedup | Clut Eff Pct | Kernel Mpxs | Kernel Speedup | Kernel Eff Pct | Kernel Over Clut | Exact |
|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | 89.5 | 0.91 | 91 | 261.1 | 0.84 | 84 | 2.92 | yes |
| 2 | 180.3 | 1.84 | 92 | 494.8 | 1.58 | 79 | 2.74 | yes |
| 3 | 262.8 | 2.68 | 89 | 691.5 | 2.21 | 74 | 2.63 | yes |
| 4 | 330 | 3.37 | 84 | 879.4 | 2.82 | 70 | 2.66 | yes |
| 5 | 406.5 | 4.15 | 83 | 973.4 | 3.12 | 62 | 2.39 | yes |
| 6 | 462.6 | 4.72 | 79 | 1074.7 | 3.44 | 57 | 2.32 | yes |
| 7 | 484.1 | 4.94 | 71 | 1124.7 | 3.6 | 51 | 2.32 | yes |
| 8 | 506 | 5.17 | 65 | 1031.5 | 3.3 | 41 | 2.04 | yes |

<a id="table-pool-matrixshaper-photo"></a>

### Matrix-shaper kernel vs CLUT in the worker pool — photo

`pool.matrixShaper.photo` · MPx/s · measured by `harness/matrix_shaper_kernel/multicore.js` · jsCE **1.7.4** · 2026-12-12

**content** photo · **pair** *prophoto → *sRGB · **pixels** 4000000 · **runs** 5 · **sequentialClutMpxs** 112.8 · **sequentialKernelMpxs** 310.3 · **maxKernelVsClutLsb** 25

| Workers | Clut Mpxs | Clut Speedup | Clut Eff Pct | Kernel Mpxs | Kernel Speedup | Kernel Eff Pct | Kernel Over Clut | Exact |
|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | 104.8 | 0.93 | 93 | 271.9 | 0.88 | 88 | 2.59 | yes |
| 2 | 205 | 1.82 | 91 | 510 | 1.64 | 82 | 2.49 | yes |
| 3 | 298.7 | 2.65 | 88 | 700.7 | 2.26 | 75 | 2.35 | yes |
| 4 | 383.1 | 3.4 | 85 | 789.5 | 2.54 | 64 | 2.06 | yes |
| 5 | 451.5 | 4 | 80 | 974.6 | 3.14 | 63 | 2.16 | yes |
| 6 | 519.1 | 4.6 | 77 | 1120.7 | 3.61 | 60 | 2.16 | yes |
| 7 | 523.2 | 4.64 | 66 | 918.3 | 2.96 | 42 | 1.76 | yes |
| 8 | 592.4 | 5.25 | 66 | 1156.6 | 3.73 | 47 | 1.95 | yes |

<a id="table-pool-peak"></a>

### Worker pool — peak speedup vs sequential, by kernel and content

`pool.peak` · x · measured by `harness/multicore_matrix/run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 4194304 · **maxWorkers** 8

| Kernel | Content | Sequential MPx/s | Peak Speedup | At Workers | Peak MPx/s | Efficiency | Exact |
|---|---|---:|---:|---:|---:|---:|---|
| int | solid | 57.2 | 5.93 | 8 | 339 | 74 | yes |
| int | noise | 45.2 | 6.08 | 7 | 274.9 | 87 | yes |
| int | photo | 49.3 | 6.2 | 7 | 305.4 | 89 | yes |
| int-wasm-scalar | solid | 305 | 3.41 | 6 | 1039 | 57 | yes |
| int-wasm-scalar | noise | 59.4 | 5.33 | 7 | 317 | 76 | yes |
| int-wasm-scalar | photo | 70.5 | 5.24 | 7 | 369.4 | 75 | yes |
| int-wasm-simd | solid | 468.8 | 2.62 | 6 | 1230 | 44 | yes |
| int-wasm-simd | noise | 98.9 | 5.09 | 8 | 503.2 | 64 | yes |
| int-wasm-simd | photo | 115.8 | 4.72 | 7 | 546.4 | 67 | yes |

<a id="table-pool-scaling"></a>

### Worker pool — every worker count

`pool.scaling` · MPx/s · measured by `harness/multicore_matrix/run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 4194304

| Kernel | Content | Workers | MPx/s | Speedup | Efficiency | Exact |
|---|---|---:|---:|---:|---:|---|
| int | solid | 1 | 52.3 | 0.91 | 91 | yes |
| int | solid | 2 | 103.2 | 1.8 | 90 | yes |
| int | solid | 3 | 151 | 2.64 | 88 | yes |
| int | solid | 4 | 198.3 | 3.47 | 87 | yes |
| int | solid | 5 | 234.7 | 4.1 | 82 | yes |
| int | solid | 6 | 265 | 4.63 | 77 | yes |
| int | solid | 7 | 269.7 | 4.71 | 67 | yes |
| int | solid | 8 | 339 | 5.93 | 74 | yes |
| int | noise | 1 | 43.5 | 0.96 | 96 | yes |
| int | noise | 2 | 83.5 | 1.85 | 92 | yes |
| int | noise | 3 | 120 | 2.66 | 89 | yes |
| int | noise | 4 | 167.9 | 3.71 | 93 | yes |
| int | noise | 5 | 219.5 | 4.86 | 97 | yes |
| int | noise | 6 | 248.8 | 5.5 | 92 | yes |
| int | noise | 7 | 274.9 | 6.08 | 87 | yes |
| int | noise | 8 | 272.1 | 6.02 | 75 | yes |
| int | photo | 1 | 46.8 | 0.95 | 95 | yes |
| int | photo | 2 | 83.1 | 1.69 | 84 | yes |
| int | photo | 3 | 143.8 | 2.92 | 97 | yes |
| int | photo | 4 | 199.1 | 4.04 | 101 | yes |
| int | photo | 5 | 228.4 | 4.64 | 93 | yes |
| int | photo | 6 | 271.8 | 5.52 | 92 | yes |
| int | photo | 7 | 305.4 | 6.2 | 89 | yes |
| int | photo | 8 | 283.5 | 5.76 | 72 | yes |
| int-wasm-scalar | solid | 1 | 241.4 | 0.79 | 79 | yes |
| int-wasm-scalar | solid | 2 | 473.5 | 1.55 | 78 | yes |
| int-wasm-scalar | solid | 3 | 671.1 | 2.2 | 73 | yes |
| int-wasm-scalar | solid | 4 | 835 | 2.74 | 68 | yes |
| int-wasm-scalar | solid | 5 | 840.4 | 2.76 | 55 | yes |
| int-wasm-scalar | solid | 6 | 1039 | 3.41 | 57 | yes |
| int-wasm-scalar | solid | 7 | 818.9 | 2.68 | 38 | yes |
| int-wasm-scalar | solid | 8 | 854.4 | 2.8 | 35 | yes |
| int-wasm-scalar | noise | 1 | 54.4 | 0.92 | 92 | yes |
| int-wasm-scalar | noise | 2 | 109.4 | 1.84 | 92 | yes |
| int-wasm-scalar | noise | 3 | 157.3 | 2.65 | 88 | yes |
| int-wasm-scalar | noise | 4 | 209.3 | 3.52 | 88 | yes |
| int-wasm-scalar | noise | 5 | 244.7 | 4.12 | 82 | yes |
| int-wasm-scalar | noise | 6 | 281.6 | 4.74 | 79 | yes |
| int-wasm-scalar | noise | 7 | 317 | 5.33 | 76 | yes |
| int-wasm-scalar | noise | 8 | 316.5 | 5.33 | 67 | yes |
| int-wasm-scalar | photo | 1 | 65.9 | 0.93 | 93 | yes |
| int-wasm-scalar | photo | 2 | 129.2 | 1.83 | 92 | yes |
| int-wasm-scalar | photo | 3 | 187.2 | 2.65 | 88 | yes |
| int-wasm-scalar | photo | 4 | 240 | 3.4 | 85 | yes |
| int-wasm-scalar | photo | 5 | 285.4 | 4.05 | 81 | yes |
| int-wasm-scalar | photo | 6 | 346 | 4.91 | 82 | yes |
| int-wasm-scalar | photo | 7 | 369.4 | 5.24 | 75 | yes |
| int-wasm-scalar | photo | 8 | 342.8 | 4.86 | 61 | yes |
| int-wasm-simd | solid | 1 | 378.2 | 0.81 | 81 | yes |
| int-wasm-simd | solid | 2 | 692.3 | 1.48 | 74 | yes |
| int-wasm-simd | solid | 3 | 949.9 | 2.03 | 68 | yes |
| int-wasm-simd | solid | 4 | 1164.5 | 2.48 | 62 | yes |
| int-wasm-simd | solid | 5 | 1040 | 2.22 | 44 | yes |
| int-wasm-simd | solid | 6 | 1230 | 2.62 | 44 | yes |
| int-wasm-simd | solid | 7 | 998.3 | 2.13 | 30 | yes |
| int-wasm-simd | solid | 8 | 1058.5 | 2.26 | 28 | yes |
| int-wasm-simd | noise | 1 | 91.2 | 0.92 | 92 | yes |
| int-wasm-simd | noise | 2 | 177.9 | 1.8 | 90 | yes |
| int-wasm-simd | noise | 3 | 256.3 | 2.59 | 86 | yes |
| int-wasm-simd | noise | 4 | 338.7 | 3.43 | 86 | yes |
| int-wasm-simd | noise | 5 | 405.5 | 4.1 | 82 | yes |
| int-wasm-simd | noise | 6 | 449.9 | 4.55 | 76 | yes |
| int-wasm-simd | noise | 7 | 465.2 | 4.71 | 67 | yes |
| int-wasm-simd | noise | 8 | 503.2 | 5.09 | 64 | yes |
| int-wasm-simd | photo | 1 | 105.8 | 0.91 | 91 | yes |
| int-wasm-simd | photo | 2 | 205.2 | 1.77 | 89 | yes |
| int-wasm-simd | photo | 3 | 291.2 | 2.51 | 84 | yes |
| int-wasm-simd | photo | 4 | 385.2 | 3.33 | 83 | yes |
| int-wasm-simd | photo | 5 | 432.7 | 3.74 | 75 | yes |
| int-wasm-simd | photo | 6 | 514.2 | 4.44 | 74 | yes |
| int-wasm-simd | photo | 7 | 546.4 | 4.72 | 67 | yes |
| int-wasm-simd | photo | 8 | 537.9 | 4.64 | 58 | yes |

<a id="table-smalldim-throughput"></a>

### Throughput on synthetic LUTs — narrow input and wide output

`smallDim.throughput` · MPx/s · measured by `harness/small_dim/run.js` · jsCE **1.7.4** · 2026-12-12

**pixels** 1048576 · **grid** 256 · **reps** 5 · **lutMode** float · **dataFormat** int8

| Workflow | Kernel | Output Channels | Grid | MPx/s |
|---|---|---:|---:|---:|
| gray -> RGB | kernel1D | 3 | 256 | 92.6 |
| gray -> CMYK | kernel1D | 4 | 256 | 81.1 |
| gray -> 6CLR | kernel1D | 6 | 256 | 64.9 |
| duotone -> RGB | kernel2D | 3 | 256 | 60.6 |
| duotone -> CMYK | kernel2D | 4 | 256 | 52.5 |
| duotone -> 6CLR | kernel2D | 6 | 256 | 40.9 |
| RGB -> RGB | kernel3D | 3 | 33 | 76.8 |
| RGB -> CMYK | kernel3D | 4 | 33 | 67.2 |
| RGB -> 6CLR | kernel3D | 6 | 33 | 34.7 |
| RGB -> 8CLR | kernel3D | 8 | 33 | 28.7 |
| CMYK -> RGB | kernel4D | 3 | 17 | 43.8 |
| CMYK -> CMYK | kernel4D | 4 | 17 | 36 |
| CMYK -> 6CLR | kernel4D | 6 | 17 | 23.8 |

<a id="table-solo-rgb2cmyk"></a>

### Solo control bench — one image, one engine, one process (rgb2cmyk)

`solo.rgb2cmyk` · MPx/s · measured by `harness/solo_photo/solo.js` · jsCE **1.7.4** · 2026-12-12

**image** jacek-dylag-559115_STRAWBERRIES-unsplash · **workflow** rgb2cmyk · **pixels** 1000000 · **warmupMs** 3000 · **samples** 7

| Engine | Median Mpxs | Spread Pct | Processes |
|---|---:|---:|---:|
| int | 47.5 | 2.8 | 5 |
| scalar | 67.3 | 1 | 5 |
| simd | 107 | 5.1 | 5 |

<a id="table-solo-rgb2lab"></a>

### Solo control bench — one image, one engine, one process (rgb2lab)

`solo.rgb2lab` · MPx/s · measured by `harness/solo_photo/solo.js` · jsCE **1.7.4** · 2026-12-12

**image** jacek-dylag-559115_STRAWBERRIES-unsplash · **workflow** rgb2lab · **pixels** 1000000 · **warmupMs** 3000 · **samples** 7

| Engine | Median Mpxs | Spread Pct | Processes |
|---|---:|---:|---:|
| int | 52.9 | 1.5 | 5 |
| scalar | 75.9 | 0.6 | 5 |
| simd | 110.5 | 0.4 | 5 |

## Citation index

Which documents link to which table. A table with no citations is either
new or quoted only in prose — both worth knowing before a re-measurement.

| Table | Cited by |
|---|---|
| [`js.content.rgb-rgb-matrix.1024k`](#table-js-content-rgb-rgb-matrix-1024k) | *not cited yet* |
| [`js.content.rgb-lab.1024k`](#table-js-content-rgb-lab-1024k) | `docs/deepdive/InterpolationLimits.md` |
| [`js.content.rgb-cmyk.1024k`](#table-js-content-rgb-cmyk-1024k) | `README.md`, `docs/deepdive/InterpolationLimits.md` |
| [`js.content.cmyk-rgb.1024k`](#table-js-content-cmyk-rgb-1024k) | `docs/deepdive/InterpolationLimits.md` |
| [`js.content.cmyk-cmyk.1024k`](#table-js-content-cmyk-cmyk-1024k) | *not cited yet* |
| [`js.content.rgb-rgb-softproof.1024k`](#table-js-content-rgb-rgb-softproof-1024k) | *not cited yet* |
| [`js.perimage.rgb-rgb-matrix.1024k`](#table-js-perimage-rgb-rgb-matrix-1024k) | *not cited yet* |
| [`js.perimage.rgb-lab.1024k`](#table-js-perimage-rgb-lab-1024k) | *not cited yet* |
| [`js.perimage.rgb-cmyk.1024k`](#table-js-perimage-rgb-cmyk-1024k) | *not cited yet* |
| [`js.perimage.cmyk-rgb.1024k`](#table-js-perimage-cmyk-rgb-1024k) | *not cited yet* |
| [`js.perimage.cmyk-cmyk.1024k`](#table-js-perimage-cmyk-cmyk-1024k) | *not cited yet* |
| [`js.perimage.rgb-rgb-softproof.1024k`](#table-js-perimage-rgb-rgb-softproof-1024k) | *not cited yet* |
| [`js.sweep.rgb-rgb-matrix.16k`](#table-js-sweep-rgb-rgb-matrix-16k) | *not cited yet* |
| [`js.sweep.rgb-lab.16k`](#table-js-sweep-rgb-lab-16k) | *not cited yet* |
| [`js.sweep.rgb-cmyk.16k`](#table-js-sweep-rgb-cmyk-16k) | *not cited yet* |
| [`js.sweep.cmyk-rgb.16k`](#table-js-sweep-cmyk-rgb-16k) | *not cited yet* |
| [`js.sweep.cmyk-cmyk.16k`](#table-js-sweep-cmyk-cmyk-16k) | *not cited yet* |
| [`js.sweep.rgb-rgb-softproof.16k`](#table-js-sweep-rgb-rgb-softproof-16k) | *not cited yet* |
| [`js.sweep.rgb-rgb-matrix.64k`](#table-js-sweep-rgb-rgb-matrix-64k) | *not cited yet* |
| [`js.sweep.rgb-lab.64k`](#table-js-sweep-rgb-lab-64k) | *not cited yet* |
| [`js.sweep.rgb-cmyk.64k`](#table-js-sweep-rgb-cmyk-64k) | *not cited yet* |
| [`js.sweep.cmyk-rgb.64k`](#table-js-sweep-cmyk-rgb-64k) | *not cited yet* |
| [`js.sweep.cmyk-cmyk.64k`](#table-js-sweep-cmyk-cmyk-64k) | *not cited yet* |
| [`js.sweep.rgb-rgb-softproof.64k`](#table-js-sweep-rgb-rgb-softproof-64k) | *not cited yet* |
| [`js.sweep.rgb-rgb-matrix.1024k`](#table-js-sweep-rgb-rgb-matrix-1024k) | *not cited yet* |
| [`js.sweep.rgb-lab.1024k`](#table-js-sweep-rgb-lab-1024k) | *not cited yet* |
| [`js.sweep.rgb-cmyk.1024k`](#table-js-sweep-rgb-cmyk-1024k) | *not cited yet* |
| [`js.sweep.cmyk-rgb.1024k`](#table-js-sweep-cmyk-rgb-1024k) | *not cited yet* |
| [`js.sweep.cmyk-cmyk.1024k`](#table-js-sweep-cmyk-cmyk-1024k) | *not cited yet* |
| [`js.sweep.rgb-rgb-softproof.1024k`](#table-js-sweep-rgb-rgb-softproof-1024k) | *not cited yet* |
| [`js.sweep.rgb-rgb-matrix.10240k`](#table-js-sweep-rgb-rgb-matrix-10240k) | *not cited yet* |
| [`js.sweep.rgb-lab.10240k`](#table-js-sweep-rgb-lab-10240k) | *not cited yet* |
| [`js.sweep.rgb-cmyk.10240k`](#table-js-sweep-rgb-cmyk-10240k) | *not cited yet* |
| [`js.sweep.cmyk-rgb.10240k`](#table-js-sweep-cmyk-rgb-10240k) | *not cited yet* |
| [`js.sweep.cmyk-cmyk.10240k`](#table-js-sweep-cmyk-cmyk-10240k) | *not cited yet* |
| [`js.sweep.rgb-rgb-softproof.10240k`](#table-js-sweep-rgb-rgb-softproof-10240k) | *not cited yet* |
| [`matrixShaper.accuracy.int16`](#table-matrixshaper-accuracy-int16) | *not cited yet* |
| [`matrixShaper.accuracy.int8`](#table-matrixshaper-accuracy-int8) | `README.md` |
| [`matrixShaper.throughput.int8`](#table-matrixshaper-throughput-int8) | `README.md`, `docs/deepdive/InterpolationLimits.md`, `docs/deepdive/MatrixShaperKernel.md`, `docs/deepdive/README.md` |
| [`matrixShaper.ratios.int8`](#table-matrixshaper-ratios-int8) | *not cited yet* |
| [`matrixShaper.throughput.int16`](#table-matrixshaper-throughput-int16) | `docs/deepdive/MatrixShaperKernel.md` |
| [`matrixShaper.ratios.int16`](#table-matrixshaper-ratios-int16) | *not cited yet* |
| [`pixelCache.accuracyPath.rgb-rgb-matrix`](#table-pixelcache-accuracypath-rgb-rgb-matrix) | *not cited yet* |
| [`pixelCache.accuracyPath.rgb-lab`](#table-pixelcache-accuracypath-rgb-lab) | *not cited yet* |
| [`pixelCache.accuracyPath.rgb-cmyk`](#table-pixelcache-accuracypath-rgb-cmyk) | *not cited yet* |
| [`pixelCache.accuracyPath.cmyk-rgb`](#table-pixelcache-accuracypath-cmyk-rgb) | *not cited yet* |
| [`pixelCache.accuracyPath.cmyk-cmyk`](#table-pixelcache-accuracypath-cmyk-cmyk) | *not cited yet* |
| [`pixelCache.accuracyPath.rgb-rgb-softproof`](#table-pixelcache-accuracypath-rgb-rgb-softproof) | *not cited yet* |
| [`pixelCache.inKernel.rgb-rgb-matrix`](#table-pixelcache-inkernel-rgb-rgb-matrix) | *not cited yet* |
| [`pixelCache.inKernel.rgb-lab`](#table-pixelcache-inkernel-rgb-lab) | *not cited yet* |
| [`pixelCache.inKernel.rgb-cmyk`](#table-pixelcache-inkernel-rgb-cmyk) | `README.md`, `_wip/gh-release-1.6.0.md`, `docs/Bench.md`, `docs/README.md`, `docs/deepdive/PixelCache.md` |
| [`pixelCache.inKernel.cmyk-rgb`](#table-pixelcache-inkernel-cmyk-rgb) | *not cited yet* |
| [`pixelCache.inKernel.cmyk-cmyk`](#table-pixelcache-inkernel-cmyk-cmyk) | *not cited yet* |
| [`pixelCache.inKernel.rgb-rgb-softproof`](#table-pixelcache-inkernel-rgb-rgb-softproof) | *not cited yet* |
| [`pool.matrixShaper.noise`](#table-pool-matrixshaper-noise) | *not cited yet* |
| [`pool.matrixShaper.photo`](#table-pool-matrixshaper-photo) | `docs/deepdive/InterpolationLimits.md` |
| [`pool.peak`](#table-pool-peak) | `docs/deepdive/InterpolationLimits.md`, `docs/deepdive/multicore.md`, `docs/pool.md` |
| [`pool.scaling`](#table-pool-scaling) | `docs/LcmsComparison.md`, `docs/deepdive/multicore.md`, `docs/pool.md` |
| [`smallDim.throughput`](#table-smalldim-throughput) | *not cited yet* |
| [`solo.rgb2cmyk`](#table-solo-rgb2cmyk) | *not cited yet* |
| [`solo.rgb2lab`](#table-solo-rgb2lab) | *not cited yet* |
