/**
 * Mapea palabras clave del título a nombres de archivo.
 * Soporta títulos como "Jabón artesanal coco" -> coco-tropical.png
 */
const map = {
  "coco": "coco-tropical",
  "avena y miel": "avena-y-miel",
  "bosque fresco": "bosque-fresco",
  "carbon activo": "carbon-activo",
  "citrico amanecer": "citrico-amanecer",
  "lavanda serena": "lavanda-serena",
  "menta alpina": "menta-alpina",
  "rosa mosquena glow": "rosa-mosquena-glow",
};

// normaliza: sin acentos/ñ y minúsculas
function normalize(s = "") {
  return s
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/ñ/g, "n");
}

export function imageForProduct(p) {
  const t = normalize(p?.title || "");
  // busca la primera clave contenida en el título
  const key = Object.keys(map).find(k => t.includes(k)) || "coco";
  return `/img/products/${map[key]}.png`;
}
