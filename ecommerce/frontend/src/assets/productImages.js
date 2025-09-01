// Helper robusto: acepta string u objeto y hace normalización segura
export function imageForProduct(title) {
  const raw =
    title == null
      ? ""
      : typeof title === "string"
      ? title
      : (title.title ?? String(title));

  const norm = raw
    .toString()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\w]+/g, " ")
    .trim();

  const MAP = {
    "jabon carbon activo": "carbon activo.png",
    "jabon citrico amanecer": "citrico amanecer.png",
    "jabon artesanal coco": "coco tropical.png",
    "jabon menta alpina": "menta alpina.png",
    "jabon lavanda serena": "lavanda serena.png",
    "jabon avena y miel": "avena y miel caooba.png",
    "jabon bosque fresco": "bosque fresco.png",
    "rosa mosquena glow": "rosa mosquena glow.png",
  };

  const file = MAP[norm] || null;
  return file ? `/img/products/${file}` : "/vite.svg";
}
export default { imageForProduct };
