const map = [
  { key: "carbon",  file: "carbon activo.png" },
  { key: "citrico", file: "citrico amanecer.png" },
  { key: "coco",    file: "coco tropical.png" },
  { key: "menta",   file: "menta alpina.png" },
  { key: "lavanda", file: "lavanda serena.png" },
  { key: "avena",   file: "avena y miel caooba.png" },
  { key: "bosque",  file: "bosque fresco.png" },
  { key: "rosa",    file: "rosa mosquena glow.png" },
];

export function imageForProduct(title) {
  const raw = typeof title === "string" ? title : (title?.title || "");
  const norm = raw.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const hit = map.find(m => norm.includes(m.key));
  return hit ? `/img/products/${hit.file}` : "/vite.svg";
}
