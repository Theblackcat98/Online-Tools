# Online Tools

Small browser utilities, hosted on GitHub Pages: https://theblackcat98.github.io/Online-Tools/

Every tool is a static HTML page that runs in the browser. There is no server component, and the pages contain no `fetch` or `XMLHttpRequest` calls. The site root (`index.html`) links to all of them.

![Online Tools catalog preview](images/catalog-preview.png)

## Image and graphics

| Tool | What it does |
| --- | --- |
| [Image to ICO](https://theblackcat98.github.io/Online-Tools/image-to-ico.html) | Convert any image to a multi-size Windows `.ico` file |
| [SVG to ICO](https://theblackcat98.github.io/Online-Tools/svg-to-ico.html) | Rasterize an SVG at every icon size into one `.ico` |
| [PNG to SVG](https://theblackcat98.github.io/Online-Tools/png-to-svg.html) | Trace a raster image into real vector SVG paths (ImageTracerJS) |
| [SVG to STL](https://theblackcat98.github.io/Online-Tools/svg-to-stl.html) | Extrude filled SVG shapes into a printable STL with a 3D preview (Three.js) |

## Encoding and escaping

Base32, Base58 and Base64 each have encode and decode pages for text and for files (`base64_encode.html`, `base64_encode_file.html`, `base64_decode.html`, `base64_decode_file.html`, and the same names for `base32` and `base58`). Also: `html_encode.html` and `html_decode.html`, `url_encode.html` and `url_decode.html`.

## Hashes and checksums

Each algorithm has a text page and a file page (the file page is named `*_checksum.html` or `*_file_hash.html`).

| Family | Algorithms |
| --- | --- |
| MD | MD2, MD4, MD5 |
| SHA-1 and SHA-2 | SHA1, SHA224, SHA256, SHA384, SHA512, SHA512/224, SHA512/256, Double SHA256 (text only) |
| SHA-3 | SHA3-224, SHA3-256, SHA3-384, SHA3-512 |
| Keccak | Keccak-224, Keccak-256, Keccak-384, Keccak-512 |
| SHAKE and derived | SHAKE128, SHAKE256, cSHAKE128, cSHAKE256, KMAC128, KMAC256 |
| RIPEMD | RIPEMD-128, RIPEMD-160, RIPEMD-256, RIPEMD-320 |
| CRC | CRC-16, CRC-32 |

## Other

- [Syntax highlight](https://theblackcat98.github.io/Online-Tools/syntax_highlight.html)

## Moved to TheBlackCat

These two now live on the [TheBlackCat](https://theblackcat98.github.io/TheBlackCat/) site; the old pages here show a pointer.

- [Color Token Workshop](https://theblackcat98.github.io/TheBlackCat/color-token-workshop/): guided CSS color-token builder with WCAG/APCA contrast auditing and CSS variable export
- [Mermaid Viewer](https://theblackcat98.github.io/TheBlackCat/mermaid-viewer/): mobile-friendly Mermaid.js live editor and viewer
