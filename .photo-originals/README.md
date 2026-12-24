# Ungraded originals

The photographs in `public/photos/` have had a unifying tone pass applied so the
stock set reads as one commissioned shoot rather than seven separate search
results. These are the untouched downloads, kept out of `public/` so they are
never served.

The grade applied to each:

```
magick <original> \
  -colorspace sRGB -auto-orient \
  -modulate 100,82,100 \        # saturation to 82%, so nothing competes with the accent green
  -sigmoidal-contrast 3.5,47% \ # a gentle S-curve for consistent depth
  +level 4%,95% \               # compresses the tonal range, so high-key rooms stop reading as stock
  -fill '#0f1216' -colorize 8% \# pulls every image toward the site's carbon ground
  -resize '2048x2048>' -strip \
  -sampling-factor 4:2:0 -quality 80 -interlace JPEG \
  public/photos/<name>
```

To re-grade, or to fold a client's own project photography into the same look, run
that command against the new source and drop the result into `public/photos/`.
