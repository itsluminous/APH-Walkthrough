# Asset Licenses

All textures and HDRIs in `assets/` are sourced from [Poly Haven](https://polyhaven.com),
licensed **CC0** (public domain — no attribution required, but credited here anyway as good
practice). Nothing in this directory was generated, AI-upscaled, or modified in content; files
were re-encoded at JPEG quality 75 (same pixel dimensions) purely to reduce repo size for
GitHub Pages hosting, with no change to what the image depicts.

Fetched 2026-11-05 from the Poly Haven CDN (`dl.polyhaven.org`) at 1k resolution.

## Textures

| Semantic key(s) | Poly Haven asset | Source page | Files | License |
|---|---|---|---|---|
| `floorTile` | Large Floor Tiles 02 | https://polyhaven.com/a/large_floor_tiles_02 | `textures/large_floor_tiles_02/large_floor_tiles_02_{diff,nor_gl,arm}_1k.jpg` | CC0 |
| `floorWood`, `oak` | Oak Veneer 01 | https://polyhaven.com/a/oak_veneer_01 | `textures/oak_veneer_01/oak_veneer_01_{diff,nor_gl,arm}_1k.jpg` | CC0 |
| `walnut`, `wenge` | Walnut Veneer | https://polyhaven.com/a/walnut_veneer | `textures/walnut_veneer/walnut_veneer_{diff,nor_gl,arm}_1k.jpg` | CC0 |
| `fabric` | Fabric Leather 02 | https://polyhaven.com/a/fabric_leather_02 | `textures/fabric_leather_02/fabric_leather_02_{diff,nor_gl,arm}_1k.jpg` | CC0 |
| `wallPaint` | Plastered Wall 04 | https://polyhaven.com/a/plastered_wall_04 | `textures/plastered_wall_04/plastered_wall_04_{diff,nor_gl,arm}_1k.jpg` | CC0 |
| `bathTile`, `marble` | Marble 01 | https://polyhaven.com/a/marble_01 | `textures/marble_01/marble_01_{diff,nor_gl,arm}_1k.jpg` | CC0 |
| `granite` | Granite Tile | https://polyhaven.com/a/granite_tile | `textures/granite_tile/granite_tile_{diff,nor_gl,arm}_1k.jpg` | CC0 |
| `dado` | Square Tiles 02 | https://polyhaven.com/a/square_tiles_02 | `textures/square_tiles_02/square_tiles_02_{diff,nor_gl,arm}_1k.jpg` | CC0 |
| `cream` | *(none — procedural)* | — | — | — |

Each texture set has three maps:
- `_diff_1k.jpg` — diffuse/albedo (base colour)
- `_nor_gl_1k.jpg` — normal map, **OpenGL convention** (Y+ up — matches three.js's default
  `tangentSpaceNormalMap`, no `flipY`/green-channel inversion needed)
- `_arm_1k.jpg` — packed AO/Roughness/Metalness (R=AO, G=Roughness, B=Metalness), loadable
  directly into `aoMap`+`roughnessMap`+`metalnessMap` in three.js (same texture, three samplers)

## HDRIs

| Semantic key | Poly Haven asset | Source page | File | License |
|---|---|---|---|---|
| `skyHdr` | Kloofendal 48d Partly Cloudy Puresky | https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky | `hdri/kloofendal_48d_partly_cloudy_puresky_1k.hdr` | CC0 |
| `studioHdr` | Studio Small 09 | https://polyhaven.com/a/studio_small_09 | `hdri/studio_small_09_1k.hdr` | CC0 |

## Attribution statement

> Textures and HDRIs by Poly Haven (https://polyhaven.com), licensed under
> [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/).
> No attribution is legally required under CC0; this notice is provided voluntarily.

## Notes

- `cream` has no backing file — see `assets/manifest.json`, rendered as a plain procedural
  `MeshStandardMaterial` (flat cream colour, no texture) because no CC0 Poly Haven asset matched
  a plain cream matte finish closely enough.
- "Wenge" furniture finish uses the Walnut Veneer asset as a stand-in — Poly Haven has no
  wenge-specific texture; walnut is the darkest CC0 wood veneer in its catalog.
- All dimension/placement data in `flat-data.js` and `flat-furniture.js` is independent of this
  directory and unaffected by these texture choices — these files only affect surface appearance,
  never geometry or measurements.

## Reference-site assets mined for comparison (`assets/ref/`)

Fetched 2026-11-05 from the live `aph-04.pages.dev` deployment (the reference walkthrough this
project is being rebuilt to match), per the HAR capture in `Pictures/sample-website/aph-04.xhr`.
These are **CC0 Poly Haven originals** reused under the same license as the rest of this
directory — not the reference site's own code or content. All 7 files verified byte-size-exact
against the HAR's recorded `response.content.size`.

| File in `assets/ref/` | Poly Haven asset | Source page | Fetched from |
|---|---|---|---|
| `textures_laminate_floor_02_diff.jpg` | Laminate Floor 02 (diffuse) | https://polyhaven.com/a/laminate_floor_02 | `https://aph-04.pages.dev/textures/laminate_floor_02_diff.jpg` |
| `textures_laminate_floor_02_nor_gl.jpg` | Laminate Floor 02 (normal, GL) | https://polyhaven.com/a/laminate_floor_02 | `.../textures/laminate_floor_02_nor_gl.jpg` |
| `textures_laminate_floor_02_arm.jpg` | Laminate Floor 02 (packed AO/Rough/Metal) | https://polyhaven.com/a/laminate_floor_02 | `.../textures/laminate_floor_02_arm.jpg` |
| `textures_oak_veneer_01_diff.jpg` | Oak Veneer 01 (diffuse) | https://polyhaven.com/a/oak_veneer_01 | `.../textures/oak_veneer_01_diff.jpg` |
| `textures_oak_veneer_01_nor_gl.jpg` | Oak Veneer 01 (normal, GL) | https://polyhaven.com/a/oak_veneer_01 | `.../textures/oak_veneer_01_nor_gl.jpg` |
| `textures_oak_veneer_01_arm.jpg` | Oak Veneer 01 (packed AO/Rough/Metal) | https://polyhaven.com/a/oak_veneer_01 | `.../textures/oak_veneer_01_arm.jpg` |
| `hdri_sky.hdr` | An unlabeled 1k equirectangular Radiance HDR (2048×1024, `#?RADIANCE` / `32-bit_rle_rgbe`) served as `/hdri/sky.hdr` — no embedded metadata names the source asset; dimensions/format match a Poly Haven 1k HDRI export | — (exact Poly Haven slug not determinable from the file itself) | `https://aph-04.pages.dev/hdri/sky.hdr` |

`oak_veneer_01` is already a licensed asset in this project (see the main Textures table above);
these are a **second, independent copy** fetched for side-by-side comparison with the reference
site's own rendering, not merged into `assets/textures/` or wired into `flat-data.js`/the
renderer. `laminate_floor_02` is new to this project (we currently use `large_floor_tiles_02` /
`oak_veneer_01` for floors; `laminate_floor_02` is a candidate replacement, not yet adopted).

No other externally-loaded texture files were found: grepping the bundle's lazily-referenced
texture basenames turned up only a drei `Environment` preset-name lookup table
(`apartment`/`city`/`dawn`/etc. → stock Poly Haven HDRI filenames like `potsdamer_platz_1k.hdr`)
that ships inside the `@react-three/drei` library and is never invoked by this app's code —
confirmed by checking that none of those preset keys are referenced outside that one lookup
object. Every other surface in the reference scene is a procedurally generated
`MeshStandardMaterial` (flat colour, no image texture) built at runtime from box/cylinder
geometry — see `spec/70-reference-analysis.md` for details.
