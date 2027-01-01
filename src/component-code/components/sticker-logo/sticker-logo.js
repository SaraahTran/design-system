/* Code JS for: [data-sticker-logo-exact] .sticker-logo-demo */
/* Sticker Logo (Dashboard AdminSegment exact):
   die-cut sticker tilt alternates by name hash,
   rotate(-3deg) / rotate(2.5deg). */
function stickerTilt(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1)
    hash = (hash * 31 + name.charCodeAt(i)) % 997;
  return hash % 2 === 0 ? "rotate(-3deg)" : "rotate(2.5deg)";
}
