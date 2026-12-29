# Public bilingual CVs

The archived English visual CV is the owner-supplied PDF received on 13 November 2026, created on 4 November 2026. Its exact bytes are stored in `source/Adrian_Munoz_Atienza_CV_Public_Visual_EN.pdf`; SHA-256: `14d7fc02ace17b46ad8bf5d86c99f56362c5aaa2d9566e754195504e91d345c1`.

The current public editions include the six LockIn layouts, four Android widgets, shared layout logic, privacy settings and Google Play internal testing. The archived original retains the earlier project description.

| Website file                                   | Role                                                   |
| ---------------------------------------------- | ------------------------------------------------------ |
| `Adrian_Munoz_Atienza_CV_Public_Visual_EN.pdf` | Updated English visual CV                              |
| `Adrian_Munoz_Atienza_CV_Public_Visual_ES.pdf` | Faithful Spanish translation in the same visual design |
| `Adrian_Munoz_Atienza_CV_Public_ATS_EN.pdf`    | English text-focused version of the same content       |
| `Adrian_Munoz_Atienza_CV_Public_ATS_ES.pdf`    | Spanish text-focused version of the same content       |
| `Adrian_Munoz_Atienza_CV_Public_Visual.pdf`    | Compatibility copy of the English visual CV            |
| `Adrian_Munoz_Atienza_CV_Public_ATS.pdf`       | Compatibility copy of the English ATS CV               |

Edit the four locale-specific HTML files ending in `_EN.html` or `_ES.html`. The unsuffixed HTML files are historical. Run `node scripts/build-public-cvs.mjs` to verify the archived original, generate the four tagged PDFs and refresh the English compatibility copies. Run the following from the repository root with Poppler and WebP tools to refresh the visual previews.

```sh
for lang in en es; do
  suffix=$(printf '%s' "$lang" | tr a-z A-Z)
  pdftoppm -singlefile -scale-to-x 900 -scale-to-y 1273 -png "public/cv/Adrian_Munoz_Atienza_CV_Public_Visual_${suffix}.pdf" |
    cwebp -quiet -q 92 -o "public/images/cv-visual-${lang}.webp" -- -
done
```

Verify one A4 page per file, selectable text, six links and matching project languages. The November verification report covers the archived edition.
