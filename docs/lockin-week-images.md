# LockIn weekly screenshots

The three full-size AVIF files come directly from the same native 1080 × 2424 PNG captures as the WebP originals. Retain the originals for fallback and shared links. Do not encode from the compressed images. The 480 px previews stay in place until the viewer can display the full image.

For each approved source PNG, use Sharp 0.35.4 with libheif 1.23.2. Keep the existing crop, dimensions and opaque pixels. The selected `quality` is 80 for English and Spanish and 82 for Simplified Chinese.

```js
await sharp(source)
  .removeAlpha()
  .avif({ quality, effort: 8, chromaSubsampling: "4:4:4" })
  .toFile(destination);
```

Measured against the native source using Chromium renders at 1:1, without scaling. PSNR is in dB across RGB channels. SSIM uses luminance, Gaussian weights and a 255 data range. Event rows use the full width from y=1020 up to y=1660, exclusive.

| Locale | Format |  Bytes |   PSNR |     SSIM | Event PSNR | Event SSIM |
| ------ | ------ | -----: | -----: | -------: | ---------: | ---------: |
| en     | WebP   | 436872 | 41.230 | 0.973136 |     40.637 |   0.987295 |
| en     | AVIF   | 351788 | 42.676 | 0.974513 |     43.765 |   0.987343 |
| es     | WebP   | 440058 | 41.246 | 0.972644 |     40.620 |   0.987183 |
| es     | AVIF   | 354378 | 42.666 | 0.974606 |     43.734 |   0.987537 |
| zh     | WebP   | 442492 | 41.210 | 0.973361 |     40.557 |   0.987630 |
| zh     | AVIF   | 378293 | 42.952 | 0.976752 |     43.829 |   0.988428 |

Both formats use lossy compression. Recheck the rendered calendar, clock and artwork against the source before changing the encoding.

After deployment, run `node scripts/lockin-image-check.mjs` with Playwright Chromium installed or use the manual **Check live LockIn images** workflow. Each language starts in a fresh browser context. The script opens the viewer immediately after preview decode, verifies resolution and file bytes, then measures the WebP separately. Network timing varies by location, traffic and CDN cache state. For a controlled comparison, load both site revisions with identical throttling.
