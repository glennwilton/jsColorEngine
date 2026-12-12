# Profile

**jsColorEngine docs:**
[← Project README](../README.md) ·
[Bench](./Bench.md) ·
[Performance](./deepdive/Performance.md) ·
[Roadmap](./Roadmap.md) ·
[Deep dive](./deepdive/) ·
[Examples](./Examples.md) ·
[API: Transform](./Transform.md) ·
[Loader](./Loader.md)

---

The `Profile` class loads and decodes ICC profiles (and synthesises
"virtual" profiles like sRGB / Adobe RGB from hard-coded primaries +
gammas) into an in-memory representation that the [`Transform`](./Transform.md)
class then uses to actually convert colours.

> [!NOTE]
> `Profile` does **not** perform colour conversions. It just owns the
> profile data. To convert colours, hand a `Profile` to a `Transform`.

> [!TIP]
> The most authoritative reference for `Profile` is the in-source JSDoc
> in [`src/Profile.js`](../src/Profile.js) — every public method has full
> parameter docs, return types, and notes on edge cases. This page is
> the high-level overview.

## Contents

* [Virtual vs ICC profiles](#virtual-vs-icc-profiles)
* [Quick start](#quick-start)
* [Methods](#methods)
* [Built-in virtual profile names](#built-in-virtual-profile-names)
* [Properties](#properties)
* [Deprecated property names](#deprecated-property-names)
* [Environments](#environments)

---

## Virtual vs ICC profiles

`Profile` can be constructed two ways:

1. **Virtual** — `'*sRGB'`, `'*AdobeRGB'`, `'*ProPhotoRGB'`, `'*Lab'`, etc.
   Built in memory from primaries + gamma. No file I/O, no decode.
2. **From an ICC file** — load a real `.icc` / `.icm` profile from disk,
   URL, base64, or an in-memory `Uint8Array`.

For the common RGB working spaces (sRGB, Adobe RGB, Apple RGB,
ColorMatch RGB, ProPhoto RGB) **virtual profiles are the right default**.
Most RGB ICC profiles in the wild are matrix + TRC (no LUT) — the maths
is exactly the same as what the virtual constructor builds. Once loaded,
`Transform` can't tell the two apart at runtime, they hit the identical
inlined matrix-and-gamma kernel. The only real difference is startup
cost: virtual = essentially free, ICC = a fetch + a decode.

Use a real ICC profile when you actually need one:

* It's a CMYK or 3CLR/4CLR device profile (LUT-based — there's no virtual
  equivalent).
* It's a printer / scanner / press profile with measurement-derived
  AtoB/BtoA LUTs (the gamut mapping is real measured data, not a
  formula).
* It's a custom monitor profile from a calibrator.
* You need to faithfully reproduce another CMM's interpretation of a
  specific embedded profile (e.g. matching Photoshop output exactly).

Internal optimisation: when `Profile` decodes an RGB ICC that has no
AtoB / BtoA LUT, it auto-promotes to the same fast matrix-and-gamma path
that virtual profiles use. So even for a real ICC like `sRGB.icc`, you
only pay the startup cost — runtime is identical.

---

## Quick start

```js
const { Profile, Transform, eIntent, color } = require('jscolorengine');

(async () => {
    // 1. Virtual profile — synchronous, no I/O.
    const sRGB = new Profile('*sRGB');

    // 2. ICC profile — async load.
    const cmyk = new Profile();
    await cmyk.loadPromise('file:./profiles/GRACoL2006_Coated1v2.icc');

    if (!cmyk.loaded) {
        console.error('Failed to load CMYK profile:', cmyk.lastError);
        return;
    }

    console.log(cmyk.description);   // 'GRACoL2006_Coated1v2.icc'
    console.log(cmyk.outputChannels); // 4

    // Hand them to a Transform to actually convert.
    const lab2cmyk = new Transform();
    lab2cmyk.create('*lab', cmyk, eIntent.perceptual);

    console.log(lab2cmyk.transform(color.Lab(50, 20, -30)));
})();
```

---

## Methods

### `new Profile(dataOrUrl?)`

If `dataOrUrl` is provided, the constructor calls `load()` for you. If
omitted, you can call `load()` (or any of the more specific loaders)
later. File loads are synchronous. URL loads return before the fetch finishes.

Reusing a Profile clears its previous tables, metadata and identity on each
load. Wait for one load to finish before starting another on the same object.
Use separate instances when you need both profiles at once.

### `profile.load(dataOrUrl, afterLoad?)`

Load a profile from any supported source. The source type is detected
from the prefix of the string:

| Input | Treated as |
|---|---|
| `Uint8Array` | Raw ICC binary, decoded immediately |
| `'data:...'` | base64-encoded ICC |
| `'file:...'` | Local file path (Node + Adobe CEP only) |
| `'http://...' / 'https://...'` | URL — fetched via XHR (browser) or `http.get` (Node) |
| `'*sRGB'` etc. | Virtual profile name (case-insensitive) |

`afterLoad` is an optional callback `(profile) => {}` invoked when
loading finishes. It fires asynchronously for URL loads only. Inspect
`profile.loaded` and `profile.lastError` to tell success from failure.
A truncated file, an unreadable LUT tag or a decode error is a failed
load, not a throw. Up to three bytes short of the declared size is
tolerated, for the last tag's pad bytes, and bytes past that size are
ignored. Version 3 profiles read as version 2.

### `profile.loadPromise(dataOrUrl)`

Promise-returning equivalent of `load()`. Resolves to the `Profile`
itself when loading completes (whether successful or not — check
`profile.loaded`).

```js
const p = await new Profile().loadPromise('file:./srgb.icc');
if (!p.loaded) throw p.lastError;
```

### `profile.loadBinary(binary, afterLoad?, searchForProfile?)`

Decode an already-in-memory `Uint8Array` containing ICC binary.
A view into a larger `ArrayBuffer` (`byteOffset !== 0`) is copied
before decode — pass the TIFF/JPEG slice as-is.

* `searchForProfile = true` — the bytes are an image file, and the profile
  is read out of it. Pass the whole file, or at least the part that holds
  the profile.
  * **JPEG**: the APP2 `ICC_PROFILE` segments are put back together in
    order, so a profile over 64 KB, which is always split, loads correctly.
  * **TIFF**: tag 34675 is followed from the image file directory. Little-
    and big-endian files are read; BigTIFF is not. Image compression (LZW,
    ZIP, JPEG) does not touch the profile.
  * **PNG**: the `iCCP` chunk is decompressed. The profile in a PNG is always
    zlib-compressed, and the engine carries its own small inflate for it, so
    this works the same in Node and in a browser with no dependency.
  * **Any other bytes**: the profile itself is accepted as it is, and a
    profile held whole and uncompressed inside other data is found by its
    header. A candidate counts only if the length it declares fits in the
    bytes that follow, so a stray `acsp` in pixel data is not mistaken for
    one. This is what covers a profile cut out of a file by other code.

  ```js
  const bytes = new Uint8Array(fs.readFileSync('photo.tif'));
  const profile = new Profile();
  profile.loadBinary(bytes, null, true);
  if (!profile.loaded) throw new Error(profile.lastError.text);
  ```

  These three containers are the supported set. BigTIFF, HEIC/AVIF and
  camera raw are not read. A JPEG, TIFF or PNG with no profile is refused
  rather than scanned, because anything found in its pixel data would be an
  accident.

  A file with no profile, or with one that is damaged or cut short, leaves
  `profile.loaded` false and says why in `profile.lastError`.

### `profile.loadFile(filename, afterLoad?)`

Read an ICC file from local disk. Available in Node and Adobe CEP only;
not in the browser.

### `profile.loadBase64(base64String, afterLoad?)`

Decode a base64 string (with or without the `data:` prefix).

### `profile.loadURL(url, afterLoad?)`

Fetch from a URL. Uses XHR in browsers, `http.get` in Node. Has a
built-in timeout — both timeout and network errors will set
`lastError` and call `afterLoad`.

### `profile.loadVirtualProfile(name)`

Synchronously build a virtual profile by name. See the
[Built-in virtual profile names](#built-in-virtual-profile-names) table.
The leading `*` and case are normalised — `'*srgb'`, `'*sRGB'`, `'sRGB'`
all resolve to the same profile.

---

## Built-in virtual profile names

| Name | Description |
|---|---|
| `*sRGB` | sRGB IEC 61966-2.1 |
| `*AdobeRGB` | Adobe RGB (1998) |
| `*AppleRGB` | Apple RGB |
| `*ColorMatchRGB` | ColorMatch RGB |
| `*ProPhotoRGB` | ProPhoto RGB |
| `*Lab` / `*LabD50` | Lab D50 (the ICC PCS whitepoint) |
| `*LabD65` | Lab D65 |

Lab profiles are **abstract** — per the ICC specification, the engine
will not perform chromatic adaptation when a Lab profile is the source
or destination. If you need to convert a Lab D65 measurement to Lab D50
with adaptation, use `convert.Lab2Lab(...)` from
[`src/convert.js`](../src/convert.js).

---

## Properties

| Property | Type | Description |
|---|---|---|
| `loaded` | Boolean | True if the profile loaded successfully. Always check this after an async load. |
| `lastError` | Object | Set when loading fails. Contains a code + human-readable message. |
| `type` | Integer | Profile type — see `eProfileType` (Lab, RGBMatrix, RGBLut, CMYK, Gray, Duo, XYZ, NChannel for 5CLR–15CLR). DeviceLink profiles keep the type of their *input* space — detect them via `header.pClass === 'link'`. |
| `name` | String | Profile name (set from your input or extracted from the profile description). |
| `header` | Object | Decoded ICC header. Notable fields: `header.pClass` (device class: `'mntr'`, `'prtr'`, `'scnr'`, …), `header.space` (device colour space, e.g. `'rgb'`, `'CMYK'`), `header.pcs` (`'XYZ'` or `'LAB'`), `header.intent` (default rendering intent), `header.date` (profile creation date as a JS `Date` — JSON-serialises to ISO string), `header.version` (ICC version string, e.g. `"2.1.0"` or `"4.3.0"`), `header.versionMajor` (integer major — 2 or 4, same as `profile.version`). |
| `intent` | Integer | Default rendering intent declared by the profile. |
| `description` | String | Human-readable profile description (`desc` v2 / `mluc` v4). |
| `copyright` | String | Copyright text from the profile. |
| `technology` | String | Technology signature (e.g. CRT display, LCD display, ink jet printer) — see `Profile.techSignatureString()`. |
| `mediaWhitePoint` | Object | XYZ media whitepoint (`{X, Y, Z}` with `Y = 1`). |
| `outputChannels` | Integer | Number of output channels (1 for Gray, 3 for RGB / Lab / XYZ, 4 for CMYK, more for n-channel inks). |
| `unsupportedTags` | Array | List of tag signatures the decoder skipped. Populated only for ICC loads (empty for virtual). Useful for diagnosing weird profiles. |
| `virtualProfileUsesD50AdaptedPrimaries` | Boolean | When `true`, virtual profile primaries are pre-adapted to D50 (matches LittleCMS behaviour). When `false`, primaries are used as published. Default `true`. |

---

## Deprecated property names

A couple of properties exist under both their original (typo'd)
spelling and their corrected spelling. Both refer to the same underlying
data — you can read or write either name. The typo'd names are kept for
backwards compatibility and are marked `@deprecated` in the JSDoc.
Prefer the corrected names in new code:

| Deprecated (still works) | Use instead |
|---|---|
| `unsuportedTags` | `unsupportedTags` |
| `virutalProfileUsesD50AdaptedPrimaries` | `virtualProfileUsesD50AdaptedPrimaries` |

For the array (`unsupportedTags`), both names point to the **same**
underlying array — pushing to one is visible on the other. For the
boolean, writes via either name are mirrored to the other before the
profile is built.

---

## Environments

`Profile` auto-detects the runtime and uses the appropriate I/O backend:

| Environment | File reads | URL fetches |
|---|---|---|
| Node.js | `fs.readFileSync` | `http.get` / `https.get` |
| Browser | — (use `loadBinary` or `loadBase64`) | `XMLHttpRequest` |
| Adobe CEP (PS / Ai panels) | `window.cep.fs.readFile` | `XMLHttpRequest` |

`loadFile()` will throw "not supported in this environment" if you call
it from a plain browser context. For browser apps, fetch the file
yourself and pass the resulting `Uint8Array` to `loadBinary()`, or use
`loadURL()` if it's hosted somewhere CORS-accessible.
