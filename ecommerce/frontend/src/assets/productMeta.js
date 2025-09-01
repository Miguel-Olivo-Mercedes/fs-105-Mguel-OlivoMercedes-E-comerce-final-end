function normalize(s=""){
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"")
          .toLowerCase().replace(/ñ/g,"n");
}
function slugifyTitle(title=""){
  const t = normalize(title).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
  const map = {
    "jabon-artesanal-coco":"coco-tropical",
    "jabon-citrico-amanecer":"citrico-amanecer",
    "jabon-carbon-activo":"carbon-activo",
    "jabon-menta-alpina":"menta-alpina",
    "jabon-lavanda-serena":"lavanda-serena",
    "jabon-avena-y-miel":"avena-y-miel",
    "jabon-bosque-fresco":"bosque-fresco",
    "rosa-mosquena-glow":"rosa-mosquena-glow",
  };
  return map[t] || t;
}

const productMeta = {
  "coco-tropical": {
    description: "Jabón hidratante a base de aceites vegetales y coco. Espuma cremosa y aroma tropical suave.",
    usage: "Frotar sobre piel húmeda, enjuagar. Apto para uso diario en manos y cuerpo."
  },
  "citrico-amanecer": {
    description: "Fresco y revitalizante con notas de naranja y limón. Exfoliación muy suave con cáscara cítrica molida.",
    usage: "Ideal por la mañana. Aplicar en cuerpo/manos y enjuagar. Evitar contacto con ojos."
  },
  "carbon-activo": {
    description: "Purificante con carbón activado para piel mixta a grasa. Ayuda a remover impurezas y exceso de oleosidad.",
    usage: "Usar 2–3 veces por semana en rostro y/o cuerpo. No aplicar en zona ocular; hidratar después."
  },
  "menta-alpina": {
    description: "Sensación fresca y mentolada con un toque de eucalipto. Perfecto post-entrenamiento.",
    usage: "Frotar en piel húmeda, dejar actuar unos segundos para sentir la frescura y enjuagar."
  },
  "lavanda-serena": {
    description: "Aroma relajante a lavanda. Ayuda a calmar antes de dormir.",
    usage: "Uso nocturno recomendado en ducha tibia. Enjuagar y secar sin frotar en exceso."
  },
  "avena-y-miel": {
    description: "Suave y calmante para piel sensible. Contiene avena coloidal y miel.",
    usage: "Uso diario. Masajear en las zonas resecas, enjuagar. Apto para manos y cuerpo."
  },
  "bosque-fresco": {
    description: "Aroma verde con notas de pino y cedro. Limpieza equilibrada.",
    usage: "Aplicar en piel húmeda y enjuagar. Complementar con hidratante si tu piel es seca."
  },
  "rosa-mosquena-glow": {
    description: "Con aceite de rosa mosqueta. Deja la piel suave y con aspecto luminoso.",
    usage: "Uso 1–2 veces al día en cuerpo/manos. Ideal para pieles secas o maduras."
  }
};

export function metaForProduct(product){
  const slug = slugifyTitle(product?.title || "");
  return productMeta[slug] || {
    description: "Jabón artesanal elaborado con aceites vegetales.",
    usage: "Frotar sobre piel húmeda y enjuagar."
  };
}
