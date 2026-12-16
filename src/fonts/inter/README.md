# Inter (self-hosted)

The Framer site renders Inter weights 400/500/700/800 with the current Inter
(same metrics as Google Fonts' variable Inter) but weight 600 with Inter 3.x.
Text widths differ by about 0.5% between the two, which changes line breaks, so
both are kept here and wired up in `src/app/layout.tsx`:

- `Inter-Variable-latin.woff2`: Google Fonts Inter, variable `wght` axis, latin subset.
  Used for every weight except 600.
- `Inter-3.19-SemiBold-latin.woff2`: Inter 3.19 SemiBold (via @fontsource/inter 4.5.15),
  latin subset. Used for weight 600 only.

License: SIL Open Font License 1.1 (OFL.txt).
