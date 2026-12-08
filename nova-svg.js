// Renderizador vectorial de NOVA (a medida) y catálogo de la Tiendita
(function () {
  const NOVA_COLORS = {
    azul: {
      id: 'azul',
      name: 'Azul Original',
      desc: 'El clásico blanco espacial con detalles azul cielo.',
      swatch: '#38bdf8',
      bodyLight: '#ffffff',
      bodyShade: '#dce9f7',
      accent: '#38bdf8',
      accentDark: '#0284c7',
      screenGlow: '#5ce1ff',
      outline: '#223348'
    },
    rosa: {
      id: 'rosa',
      name: 'Rosa Chicle',
      desc: 'Tono rosa pastel con visor y detalles fucsia.',
      swatch: '#f472b6',
      bodyLight: '#fff0f7',
      bodyShade: '#fbd5e8',
      accent: '#f472b6',
      accentDark: '#db2777',
      screenGlow: '#ff7ad9',
      outline: '#3b2236'
    },
    gris: {
      id: 'gris',
      name: 'Gris Titanio',
      desc: 'Acabado metálico elegante en tonos plata y grafito.',
      swatch: '#94a3b8',
      bodyLight: '#f1f5f9',
      bodyShade: '#cbd5e1',
      accent: '#94a3b8',
      accentDark: '#475569',
      screenGlow: '#cbd5e1',
      outline: '#1e293b'
    },
    verde: {
      id: 'verde',
      name: 'Verde Menta',
      desc: 'Estilo fresco verde menta con detalles esmeralda.',
      swatch: '#34d399',
      bodyLight: '#ecfdf5',
      bodyShade: '#c6f6df',
      accent: '#34d399',
      accentDark: '#059669',
      screenGlow: '#5ef2b6',
      outline: '#1b382d'
    },
    amarillo: {
      id: 'amarillo',
      name: 'Amarillo Sol',
      desc: 'Brillante tono crema solar con acentos dorados.',
      swatch: '#fbbf24',
      bodyLight: '#fefce8',
      bodyShade: '#fde68a',
      accent: '#fbbf24',
      accentDark: '#d97706',
      screenGlow: '#fde047',
      outline: '#3d2f14'
    },
    rojo: {
      id: 'rojo',
      name: 'Rojo Energía',
      desc: 'Blanco coral con detalles en rojo intenso.',
      swatch: '#f87171',
      bodyLight: '#fff1f2',
      bodyShade: '#fecdd3',
      accent: '#f87171',
      accentDark: '#dc2626',
      screenGlow: '#ff7b7b',
      outline: '#3f1d22'
    }
  };

  const SHOP_CATEGORIES = [
    { id: 'color', label: '🎨 Color (Gratis)' },
    { id: 'camiseta', label: '👕 Camisetas a medida' },
    { id: 'cabeza', label: '🎩 Cabeza' },
    { id: 'cara', label: '🕶️ Cara' },
    { id: 'cuello', label: '🧣 Cuello' },
    { id: 'extra', label: '🚀 Extras de cuerpo' },
    { id: 'pies', label: '🛼 Pies' }
  ];

  // Todos los accesorios cuestan >= 50 monedas; los colores son gratis (0)
  const SHOP_ITEMS = [
    // CAMISETAS / ROPA A MEDIDA (50+ monedas)
    {
      id: 'camiseta_nova',
      category: 'camiseta',
      name: 'Camiseta Azul NOVA',
      price: 50,
      desc: 'Camiseta azul ajustada al torso y mangas de Nova.'
    },
    {
      id: 'camiseta_roja',
      category: 'camiseta',
      name: 'Camiseta Estrella Roja',
      price: 60,
      desc: 'Corte perfecto con estrella dorada al pecho.'
    },
    {
      id: 'camiseta_rayo',
      category: 'camiseta',
      name: 'Camiseta Rayo Neón',
      price: 65,
      desc: 'Diseño deportivo oscuro a la medida con rayo eléctrico.'
    },
    {
      id: 'camiseta_verde',
      category: 'camiseta',
      name: 'Camiseta Ciencias',
      price: 60,
      desc: 'Playera verde esmeralda a medida con insignia de átomo.'
    },
    {
      id: 'sudadera_gamer',
      category: 'camiseta',
      name: 'Sudadera Gamer Urbana',
      price: 100,
      desc: 'Inspirada en el estilo Gamer: capucha y mangas ajustadas.'
    },
    {
      id: 'traje_elegante',
      category: 'camiseta',
      name: 'Traje Detective / Elegante',
      price: 110,
      desc: 'Chaleco, camisa blanca y solapas a la medida de Nova.'
    },

    // CABEZA
    {
      id: 'mono_rojo',
      category: 'cabeza',
      name: 'Moño Rojo',
      price: 50,
      desc: 'Moño clásico rojo brillante para la cabeza.'
    },
    {
      id: 'gorra_fiesta',
      category: 'cabeza',
      name: 'Gorra de Fiesta',
      price: 55,
      desc: 'Cono festivo de rayas con pompón.'
    },
    {
      id: 'gorra_helice',
      category: 'cabeza',
      name: 'Gorra de Hélice',
      price: 60,
      desc: 'Gorra multicolor con hélice giratoria en la cima.'
    },
    {
      id: 'sombrero_copa',
      category: 'cabeza',
      name: 'Sombrero de Copa',
      price: 80,
      desc: 'Elegante sombrero oscuro estilo detective.'
    },
    {
      id: 'auriculares_gamer',
      category: 'cabeza',
      name: 'Auriculares Gamer',
      price: 90,
      desc: 'Audífonos de diadema con luz neón.'
    },

    // CARA
    {
      id: 'bigote',
      category: 'cara',
      name: 'Bigote Divertido',
      price: 50,
      desc: 'Bigote elegante y simpático bajo el visor.'
    },
    {
      id: 'gafas_redondas',
      category: 'cara',
      name: 'Gafas Redondas',
      price: 60,
      desc: 'Lentes redondos de estudiante aplicado.'
    },
    {
      id: 'gafas_pixel',
      category: 'cara',
      name: 'Gafas de Sol Píxel',
      price: 70,
      desc: 'Lentes oscuros estilo pixel art.'
    },
    {
      id: 'monoculo',
      category: 'cara',
      name: 'Monóculo Dorado',
      price: 75,
      desc: 'Monóculo clásico con cadenita dorada.'
    },

    // CUELLO
    {
      id: 'bandana',
      category: 'cuello',
      name: 'Pañuelo / Bandana',
      price: 50,
      desc: 'Bandana azul estampada ajustada al cuello.'
    },
    {
      id: 'corbatin',
      category: 'cuello',
      name: 'Corbatín Rojo',
      price: 55,
      desc: 'Corbatín elegante ideal para presentaciones.'
    },
    {
      id: 'collar_cascabel',
      category: 'cuello',
      name: 'Collar con Cascabel',
      price: 60,
      desc: 'Collarín con cascabel dorado brillante.'
    },
    {
      id: 'bufanda',
      category: 'cuello',
      name: 'Bufanda de Rayas',
      price: 65,
      desc: 'Bufanda azul rayada muy acogedora.'
    },

    // EXTRAS DE CUERPO
    {
      id: 'pegatinas',
      category: 'extra',
      name: 'Pegatinas Divertidas',
      price: 50,
      desc: 'Estrella, carita feliz y corazón decorativos.'
    },
    {
      id: 'pulseras_neon',
      category: 'extra',
      name: 'Pulseras Neón',
      price: 55,
      desc: 'Pulseras luminosas cian y magenta en las muñecas.'
    },
    {
      id: 'capa_heroe',
      category: 'extra',
      name: 'Capa de Héroe',
      price: 95,
      desc: 'Capa roja ondeante de superhéroe del estudio.'
    },
    {
      id: 'mochila_cohete',
      category: 'extra',
      name: 'Mochila Cohete',
      price: 120,
      desc: 'Propulsor espacial en la espalda con flama.'
    },

    // PIES
    {
      id: 'calcetines',
      category: 'pies',
      name: 'Calcetines de Rayas',
      price: 50,
      desc: 'Calcetines rayados ajustados a los pies.'
    },
    {
      id: 'tenis',
      category: 'pies',
      name: 'Zapatitos / Tenis',
      price: 70,
      desc: 'Tenis deportivos azules con agujetas.'
    },
    {
      id: 'patines',
      category: 'pies',
      name: 'Patines de Ruedas',
      price: 90,
      desc: 'Patines clásicos de cuatro ruedas.'
    },
    {
      id: 'botas_propulsoras',
      category: 'pies',
      name: 'Botas Propulsoras',
      price: 100,
      desc: 'Botas espaciales con mini propulsores.'
    }
  ];

  // Geometría base para camisetas a medida (coincide con torso y hombros de Nova)
  function renderTailoredShirt(shirtId, pal) {
    if (!shirtId) return '';

    const configs = {
      camiseta_nova: {
        fill: '#0284c7',
        shade: '#0369a1',
        collar: '#e0f2fe',
        trim: '#38bdf8',
        graphic: `<text x="120" y="176" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="16" fill="#ffffff" letter-spacing="1">NOVA</text>`
      },
      camiseta_roja: {
        fill: '#dc2626',
        shade: '#b91c1c',
        collar: '#fef2f2',
        trim: '#fbbf24',
        graphic: `<polygon points="120,154 124,164 135,164 126,170 129,181 120,174 111,181 114,170 105,164 116,164" fill="#fbbf24" stroke="#7f1d1d" stroke-width="1.2"/>`
      },
      camiseta_rayo: {
        fill: '#1e293b',
        shade: '#0f172a',
        collar: '#38bdf8',
        trim: '#38bdf8',
        graphic: `<polygon points="124,151 111,170 119,170 115,187 130,166 122,166" fill="#facc15" stroke="#38bdf8" stroke-width="1.2"/>`
      },
      camiseta_verde: {
        fill: '#059669',
        shade: '#047857',
        collar: '#d1fae5',
        trim: '#6ee7b7',
        graphic: `
          <g transform="translate(120,169)">
            <ellipse rx="14" ry="6" fill="none" stroke="#a7f3d0" stroke-width="1.8" transform="rotate(30)"/>
            <ellipse rx="14" ry="6" fill="none" stroke="#a7f3d0" stroke-width="1.8" transform="rotate(-30)"/>
            <circle r="3.2" fill="#ffffff"/>
          </g>`
      },
      sudadera_gamer: {
        fill: '#334155',
        shade: '#1e293b',
        collar: '#94a3b8',
        trim: '#38bdf8',
        isHoodie: true,
        graphic: `
          <path d="M 103 182 Q 120 179 137 182 L 140 198 Q 120 202 100 198 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="112" y1="145" x2="112" y2="164" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/>
          <line x1="128" y1="145" x2="128" y2="164" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/>
          <circle cx="112" cy="165" r="2" fill="#38bdf8"/>
          <circle cx="128" cy="165" r="2" fill="#38bdf8"/>
        `
      },
      traje_elegante: {
        fill: '#1e293b',
        shade: '#0f172a',
        collar: '#ffffff',
        trim: '#cbd5e1',
        isSuit: true,
        graphic: `
          <polygon points="106,138 134,138 120,192" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <polygon points="106,138 116,166 100,158" fill="#334155" stroke="#0f172a" stroke-width="1.3"/>
          <polygon points="134,138 124,166 140,158" fill="#334155" stroke="#0f172a" stroke-width="1.3"/>
          <circle cx="120" cy="172" r="2" fill="#0f172a"/>
          <circle cx="120" cy="183" r="2" fill="#0f172a"/>
        `
      }
    };

    const cfg = configs[shirtId];
    if (!cfg) return '';

    // Mangas ajustadas exactamente sobre los hombros/brazos de Nova
    const leftSleeve = `
      <path d="M 76 142 C 66 143, 56 154, 52 167 L 64 172 C 68 161, 74 155, 80 153 Z"
            fill="${cfg.fill}" stroke="${pal.outline}" stroke-width="2.5" stroke-linejoin="round"/>
    `;
    const rightSleeve = `
      <path d="M 164 142 C 175 137, 185 130, 192 122 L 183 113 C 176 121, 168 128, 160 133 Z"
            fill="${cfg.fill}" stroke="${pal.outline}" stroke-width="2.5" stroke-linejoin="round"/>
    `;

    // Torso ceñido exactamente al contorno del pecho/cintura de Nova
    const torsoShape = `
      <path d="M 77 136 Q 120 144 163 136 C 170 156, 168 188, 158 201 Q 120 211 82 201 C 72 188, 70 156, 77 136 Z"
            fill="${cfg.fill}" stroke="${pal.outline}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 82 195 Q 120 205 158 195 L 157 201 Q 120 211 83 201 Z"
            fill="${cfg.shade}" opacity="0.75"/>
      <path d="M 101 138 Q 120 150 139 138" fill="none" stroke="${cfg.collar}" stroke-width="3.2" stroke-linecap="round"/>
    `;

    const hoodBack = cfg.isHoodie
      ? `<path d="M 84 138 Q 120 152 156 138 Q 148 148 120 150 Q 92 148 84 138 Z" fill="${cfg.shade}" stroke="${pal.outline}" stroke-width="2"/>`
      : '';

    return `<g id="nova-tailored-shirt">${leftSleeve}${rightSleeve}${torsoShape}${hoodBack}${cfg.graphic}</g>`;
  }

  function renderBackExtra(extraId, pal) {
    if (extraId === 'capa_heroe') {
      return `
        <g id="nova-back-cape">
          <path d="M 80 142 C 55 162, 42 198, 48 225 Q 120 242 192 225 C 198 198, 185 162, 160 142 Z"
                fill="#dc2626" stroke="${pal.outline}" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M 68 165 C 58 190, 56 212, 60 225" fill="none" stroke="#991b1b" stroke-width="2" opacity="0.6"/>
          <path d="M 172 165 C 182 190, 184 212, 180 225" fill="none" stroke="#991b1b" stroke-width="2" opacity="0.6"/>
        </g>
      `;
    }
    if (extraId === 'mochila_cohete') {
      return `
        <g id="nova-back-jetpack">
          <!-- Cohete izquierdo / derecho visible atrás -->
          <rect x="157" y="138" width="22" height="50" rx="10" fill="#e2e8f0" stroke="${pal.outline}" stroke-width="2.4"/>
          <path d="M 157 146 Q 168 122 179 146 Z" fill="#ef4444" stroke="${pal.outline}" stroke-width="2.2"/>
          <circle cx="168" cy="160" r="5" fill="#38bdf8" stroke="${pal.outline}" stroke-width="1.8"/>
          <path d="M 161 188 L 175 188 L 168 208 Z" fill="#f97316"/>
          <path d="M 164 188 L 172 188 L 168 201 Z" fill="#fde047"/>
        </g>
      `;
    }
    return '';
  }

  function renderFrontExtra(extraId, pal) {
    if (extraId === 'capa_heroe') {
      return `
        <g>
          <circle cx="94" cy="144" r="4.2" fill="#fbbf24" stroke="${pal.outline}" stroke-width="1.6"/>
          <circle cx="146" cy="144" r="4.2" fill="#fbbf24" stroke="${pal.outline}" stroke-width="1.6"/>
          <path d="M 98 144 Q 120 151 142 144" fill="none" stroke="#fbbf24" stroke-width="2.4"/>
        </g>
      `;
    }
    if (extraId === 'pegatinas') {
      return `
        <g id="nova-stickers">
          <polygon points="88,153 90,158 95,158 91,161 92,166 88,163 84,166 85,161 81,158 86,158" fill="#facc15" stroke="${pal.outline}" stroke-width="1.2"/>
          <circle cx="151" cy="158" r="6" fill="#fb923c" stroke="${pal.outline}" stroke-width="1.2"/>
          <circle cx="149" cy="157" r="0.9" fill="${pal.outline}"/>
          <circle cx="153" cy="157" r="0.9" fill="${pal.outline}"/>
          <path d="M 148.5 160 Q 151 162.5 153.5 160" fill="none" stroke="${pal.outline}" stroke-width="1.1"/>
          <path d="M 149 186 C 149 183, 153 183, 153 186 C 153 183, 157 183, 157 186 C 157 189, 153 192, 153 192 C 153 192, 149 189, 149 186 Z" fill="#f43f5e" stroke="${pal.outline}" stroke-width="1"/>
        </g>
      `;
    }
    if (extraId === 'pulseras_neon') {
      return `
        <g id="nova-bracelets">
          <ellipse cx="53" cy="176" rx="7.5" ry="3.2" fill="#22d3ee" stroke="${pal.outline}" stroke-width="1.6" transform="rotate(18 53 176)"/>
          <ellipse cx="51" cy="181" rx="7.5" ry="3.2" fill="#e879f9" stroke="${pal.outline}" stroke-width="1.6" transform="rotate(18 51 181)"/>
          <ellipse cx="192" cy="113" rx="7.5" ry="3.2" fill="#22d3ee" stroke="${pal.outline}" stroke-width="1.6" transform="rotate(-42 192 113)"/>
          <ellipse cx="188" cy="117" rx="7.5" ry="3.2" fill="#e879f9" stroke="${pal.outline}" stroke-width="1.6" transform="rotate(-42 188 117)"/>
        </g>
      `;
    }
    return '';
  }

  function renderNeckAccessory(neckId, pal) {
    if (neckId === 'bufanda') {
      return `
        <g id="nova-neck-scarf">
          <path d="M 85 130 Q 120 144 155 130 Q 158 142 120 148 Q 82 142 85 130 Z"
                fill="#38bdf8" stroke="${pal.outline}" stroke-width="2.2"/>
          <line x1="98" y1="134" x2="96" y2="145" stroke="#e0f2fe" stroke-width="3"/>
          <line x1="115" y1="137" x2="115" y2="147" stroke="#0284c7" stroke-width="3"/>
          <line x1="134" y1="135" x2="136" y2="145" stroke="#e0f2fe" stroke-width="3"/>
          <path d="M 134 142 L 152 145 L 156 184 L 138 182 Z"
                fill="#38bdf8" stroke="${pal.outline}" stroke-width="2.2" stroke-linejoin="round"/>
          <line x1="136" y1="156" x2="153" y2="158" stroke="#e0f2fe" stroke-width="3"/>
          <line x1="137" y1="170" x2="155" y2="172" stroke="#0284c7" stroke-width="3"/>
        </g>
      `;
    }
    if (neckId === 'corbatin') {
      return `
        <g id="nova-neck-bowtie" transform="translate(120,141)">
          <polygon points="-18,-8 -3,0 -18,8" fill="#ef4444" stroke="${pal.outline}" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="18,-8 3,0 18,8" fill="#ef4444" stroke="${pal.outline}" stroke-width="2" stroke-linejoin="round"/>
          <circle r="4.5" fill="#dc2626" stroke="${pal.outline}" stroke-width="2"/>
        </g>
      `;
    }
    if (neckId === 'collar_cascabel') {
      return `
        <g id="nova-neck-bell">
          <path d="M 90 134 Q 120 146 150 134" fill="none" stroke="#b91c1c" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M 90 134 Q 120 146 150 134" fill="none" stroke="${pal.outline}" stroke-width="2" stroke-linecap="round" opacity="0.4"/>
          <circle cx="120" cy="146" r="7" fill="#fbbf24" stroke="${pal.outline}" stroke-width="2"/>
          <line x1="115" y1="147" x2="125" y2="147" stroke="${pal.outline}" stroke-width="1.5"/>
          <circle cx="120" cy="149" r="1.5" fill="${pal.outline}"/>
        </g>
      `;
    }
    if (neckId === 'bandana') {
      return `
        <g id="nova-neck-bandana">
          <path d="M 88 133 Q 120 144 152 133 L 120 164 Z"
                fill="#2563eb" stroke="${pal.outline}" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="112" cy="144" r="1.8" fill="#bfdbfe"/>
          <circle cx="128" cy="144" r="1.8" fill="#bfdbfe"/>
          <circle cx="120" cy="153" r="1.8" fill="#bfdbfe"/>
        </g>
      `;
    }
    return '';
  }

  function renderFaceAccessory(faceId, pal) {
    if (faceId === 'gafas_pixel') {
      return `
        <g id="nova-face-pixel">
          <rect x="78" y="82" width="36" height="19" rx="2" fill="#0f172a" stroke="#ffffff" stroke-width="1.8"/>
          <rect x="126" y="82" width="36" height="19" rx="2" fill="#0f172a" stroke="#ffffff" stroke-width="1.8"/>
          <rect x="114" y="85" width="12" height="6" fill="#0f172a"/>
          <rect x="83" y="86" width="5" height="5" fill="#ffffff"/>
          <rect x="88" y="91" width="5" height="5" fill="#ffffff"/>
          <rect x="131" y="86" width="5" height="5" fill="#ffffff"/>
          <rect x="136" y="91" width="5" height="5" fill="#ffffff"/>
        </g>
      `;
    }
    if (faceId === 'gafas_redondas') {
      return `
        <g id="nova-face-round">
          <circle cx="97" cy="91" r="16" fill="rgba(255,255,255,0.2)" stroke="#e2e8f0" stroke-width="3.2"/>
          <circle cx="143" cy="91" r="16" fill="rgba(255,255,255,0.2)" stroke="#e2e8f0" stroke-width="3.2"/>
          <line x1="113" y1="91" x2="127" y2="91" stroke="#e2e8f0" stroke-width="3"/>
          <line x1="72" y1="91" x2="81" y2="91" stroke="#e2e8f0" stroke-width="2.5"/>
          <line x1="159" y1="91" x2="168" y2="91" stroke="#e2e8f0" stroke-width="2.5"/>
        </g>
      `;
    }
    if (faceId === 'bigote') {
      return `
        <g id="nova-face-mustache">
          <path d="M 120 112 C 110 105, 96 108, 90 116 C 99 121, 112 120, 120 116 C 128 120, 141 121, 150 116 C 144 108, 130 105, 120 112 Z"
                fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
        </g>
      `;
    }
    if (faceId === 'monoculo') {
      return `
        <g id="nova-face-monocle">
          <circle cx="143" cy="91" r="15.5" fill="rgba(254,240,138,0.18)" stroke="#f59e0b" stroke-width="3"/>
          <path d="M 158 95 Q 166 116 155 135" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3 2"/>
        </g>
      `;
    }
    return '';
  }

  function renderHeadAccessory(headId, pal) {
    if (headId === 'gorra_helice') {
      return `
        <g id="nova-head-propeller">
          <path d="M 78 55 C 82 26, 158 26, 162 55 Z" fill="#ef4444" stroke="${pal.outline}" stroke-width="2.4"/>
          <path d="M 102 33 C 112 28, 128 28, 138 33 L 135 55 L 105 55 Z" fill="#facc15" stroke="${pal.outline}" stroke-width="2"/>
          <path d="M 75 55 Q 120 62 178 57 Q 170 67 120 64 Q 80 62 75 55 Z" fill="#3b82f6" stroke="${pal.outline}" stroke-width="2.2"/>
          <rect x="118" y="21" width="4" height="10" fill="#64748b" stroke="${pal.outline}" stroke-width="1.6"/>
          <ellipse cx="105" cy="21" rx="16" ry="3.5" fill="#38bdf8" stroke="${pal.outline}" stroke-width="1.8"/>
          <ellipse cx="135" cy="21" rx="16" ry="3.5" fill="#38bdf8" stroke="${pal.outline}" stroke-width="1.8"/>
          <circle cx="120" cy="21" r="4" fill="#fbbf24" stroke="${pal.outline}" stroke-width="1.6"/>
        </g>
      `;
    }
    if (headId === 'sombrero_copa') {
      return `
        <g id="nova-head-tophat">
          <ellipse cx="120" cy="52" rx="52" ry="9" fill="#1e293b" stroke="${pal.outline}" stroke-width="2.4"/>
          <path d="M 86 50 L 90 12 Q 120 6 150 12 L 154 50 Z" fill="#334155" stroke="${pal.outline}" stroke-width="2.4"/>
          <path d="M 87 40 Q 120 45 153 40 L 154 48 Q 120 53 86 48 Z" fill="#94a3b8" stroke="${pal.outline}" stroke-width="1.6"/>
        </g>
      `;
    }
    if (headId === 'auriculares_gamer') {
      return `
        <g id="nova-head-headphones">
          <path d="M 59 95 C 58 34, 182 34, 181 95" fill="none" stroke="#1e293b" stroke-width="9" stroke-linecap="round"/>
          <path d="M 63 92 C 62 39, 178 39, 177 92" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
          <rect x="49" y="76" width="16" height="36" rx="7" fill="#1e293b" stroke="${pal.outline}" stroke-width="2.2"/>
          <rect x="175" y="76" width="16" height="36" rx="7" fill="#1e293b" stroke="${pal.outline}" stroke-width="2.2"/>
          <circle cx="57" cy="94" r="4.5" fill="#22d3ee"/>
          <circle cx="183" cy="94" r="4.5" fill="#22d3ee"/>
        </g>
      `;
    }
    if (headId === 'mono_rojo') {
      return `
        <g id="nova-head-bow" transform="translate(148,46) rotate(16)">
          <path d="M -20,-12 L -3,0 L -20,12 C -25,5 -25,-5 -20,-12 Z" fill="#ef4444" stroke="${pal.outline}" stroke-width="2.2"/>
          <path d="M 20,-12 L 3,0 L 20,12 C 25,5 25,-5 20,-12 Z" fill="#ef4444" stroke="${pal.outline}" stroke-width="2.2"/>
          <circle r="5.5" fill="#dc2626" stroke="${pal.outline}" stroke-width="2"/>
        </g>
      `;
    }
    if (headId === 'gorra_fiesta') {
      return `
        <g id="nova-head-party">
          <polygon points="120,6 92,50 148,50" fill="#f472b6" stroke="${pal.outline}" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="108" y1="24" x2="132" y2="24" stroke="#fde047" stroke-width="4.5"/>
          <line x1="99" y1="38" x2="141" y2="38" stroke="#38bdf8" stroke-width="4.5"/>
          <circle cx="120" cy="6" r="6" fill="#fde047" stroke="${pal.outline}" stroke-width="2"/>
        </g>
      `;
    }
    return '';
  }

  function renderFeetAccessory(feetId, pal) {
    if (!feetId) {
      // Pies base originales de Nova
      return `
        <g id="nova-feet-base">
          <path d="M 82 225 C 82 216, 108 216, 110 227 L 110 232 Q 95 236 80 232 Z" fill="${pal.bodyLight}" stroke="${pal.outline}" stroke-width="2.5"/>
          <path d="M 130 227 C 132 216, 158 216, 158 225 L 160 232 Q 145 236 130 232 Z" fill="${pal.bodyLight}" stroke="${pal.outline}" stroke-width="2.5"/>
          <path d="M 81 230 Q 95 234 109 230" fill="none" stroke="${pal.accent}" stroke-width="3"/>
          <path d="M 131 230 Q 145 234 159 230" fill="none" stroke="${pal.accent}" stroke-width="3"/>
        </g>
      `;
    }
    if (feetId === 'patines') {
      return `
        <g id="nova-feet-skates">
          <!-- Bota izquierda -->
          <path d="M 80 218 L 108 218 L 111 232 L 77 232 Z" fill="#38bdf8" stroke="${pal.outline}" stroke-width="2.3" stroke-linejoin="round"/>
          <circle cx="84" cy="238" r="5" fill="#fb923c" stroke="${pal.outline}" stroke-width="2"/>
          <circle cx="102" cy="238" r="5" fill="#fb923c" stroke="${pal.outline}" stroke-width="2"/>
          <!-- Bota derecha -->
          <path d="M 132 218 L 160 218 L 163 232 L 129 232 Z" fill="#38bdf8" stroke="${pal.outline}" stroke-width="2.3" stroke-linejoin="round"/>
          <circle cx="138" cy="238" r="5" fill="#fb923c" stroke="${pal.outline}" stroke-width="2"/>
          <circle cx="156" cy="238" r="5" fill="#fb923c" stroke="${pal.outline}" stroke-width="2"/>
        </g>
      `;
    }
    if (feetId === 'botas_propulsoras') {
      return `
        <g id="nova-feet-boots">
          <path d="M 82 213 L 109 213 L 112 232 L 78 232 Z" fill="#cbd5e1" stroke="${pal.outline}" stroke-width="2.3"/>
          <rect x="81" y="220" width="28" height="5" fill="#38bdf8"/>
          <path d="M 86 232 L 102 232 L 94 244 Z" fill="#f97316"/>
          <path d="M 131 213 L 158 213 L 162 232 L 128 232 Z" fill="#cbd5e1" stroke="${pal.outline}" stroke-width="2.3"/>
          <rect x="131" y="220" width="28" height="5" fill="#38bdf8"/>
          <path d="M 138 232 L 154 232 L 146 244 Z" fill="#f97316"/>
        </g>
      `;
    }
    if (feetId === 'tenis') {
      return `
        <g id="nova-feet-sneakers">
          <path d="M 78 224 C 82 216, 108 216, 111 228 L 111 233 L 76 233 Z" fill="#2563eb" stroke="${pal.outline}" stroke-width="2.3"/>
          <rect x="76" y="230" width="35" height="4" rx="2" fill="#ffffff" stroke="${pal.outline}" stroke-width="1.5"/>
          <line x1="88" y1="221" x2="96" y2="221" stroke="#ffffff" stroke-width="2"/>
          <path d="M 129 228 C 132 216, 158 216, 162 224 L 164 233 L 129 233 Z" fill="#2563eb" stroke="${pal.outline}" stroke-width="2.3"/>
          <rect x="129" y="230" width="35" height="4" rx="2" fill="#ffffff" stroke="${pal.outline}" stroke-width="1.5"/>
          <line x1="144" y1="221" x2="152" y2="221" stroke="#ffffff" stroke-width="2"/>
        </g>
      `;
    }
    if (feetId === 'calcetines') {
      return `
        <g id="nova-feet-socks">
          <path d="M 83 215 L 107 215 L 110 232 Q 95 236 80 232 Z" fill="#f8fafc" stroke="${pal.outline}" stroke-width="2.3"/>
          <line x1="84" y1="220" x2="106" y2="220" stroke="#38bdf8" stroke-width="3"/>
          <line x1="83" y1="226" x2="108" y2="226" stroke="#f43f5e" stroke-width="3"/>
          <path d="M 133 215 L 157 215 L 160 232 Q 145 236 130 232 Z" fill="#f8fafc" stroke="${pal.outline}" stroke-width="2.3"/>
          <line x1="134" y1="220" x2="156" y2="220" stroke="#38bdf8" stroke-width="3"/>
          <line x1="132" y1="226" x2="157" y2="226" stroke="#f43f5e" stroke-width="3"/>
        </g>
      `;
    }
    return '';
  }

  function renderNovaSVG(state) {
    const colorKey = (state && state.color) || 'azul';
    const pal = NOVA_COLORS[colorKey] || NOVA_COLORS.azul;
    const eq = (state && state.equipped) || {};

    return `
      <svg viewBox="0 0 240 255" xmlns="http://www.w3.org/2000/svg" aria-label="Avatar Nova">
        <!-- Sombra en el suelo -->
        <ellipse cx="120" cy="242" rx="52" ry="8" fill="rgba(27,40,56,0.12)"/>

        <!-- Extras traseros (capa o mochila cohete) -->
        ${renderBackExtra(eq.extra, pal)}

        <!-- Antena (oculta parcialmente si usa sombrero de copa) -->
        ${eq.cabeza === 'sombrero_copa' ? '' : `
          <g id="nova-antenna">
            <line x1="120" y1="44" x2="120" y2="24" stroke="${pal.outline}" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="120" cy="20" r="6.5" fill="${pal.accent}" stroke="${pal.outline}" stroke-width="2.3"/>
            <circle cx="118" cy="18" r="2" fill="#ffffff" opacity="0.8"/>
          </g>
        `}

        <!-- Piernas -->
        <g id="nova-legs">
          <rect x="86" y="200" width="21" height="22" rx="7" fill="${pal.bodyShade}" stroke="${pal.outline}" stroke-width="2.4"/>
          <rect x="133" y="200" width="21" height="22" rx="7" fill="${pal.bodyShade}" stroke="${pal.outline}" stroke-width="2.4"/>
          <rect x="88" y="207" width="17" height="5" rx="2" fill="${pal.accent}"/>
          <rect x="135" y="207" width="17" height="5" rx="2" fill="${pal.accent}"/>
        </g>

        <!-- Pies o calzado -->
        ${renderFeetAccessory(eq.pies, pal)}

        <!-- Brazo izquierdo (abajo) y brazo derecho (saludando) -->
        <g id="nova-arms">
          <!-- Brazo izquierdo -->
          <path d="M 76 144 C 60 150, 50 166, 48 182" fill="none" stroke="${pal.bodyShade}" stroke-width="15" stroke-linecap="round"/>
          <path d="M 76 144 C 60 150, 50 166, 48 182" fill="none" stroke="${pal.outline}" stroke-width="2.5" stroke-linecap="round" opacity="0.15"/>
          <path d="M 76 143 C 62 147, 50 163, 47 181 C 46 187, 55 189, 58 183 C 61 170, 68 158, 79 154 Z"
                fill="${pal.bodyLight}" stroke="${pal.outline}" stroke-width="2.4"/>
          <!-- Mano izquierda -->
          <circle cx="48" cy="187" r="9.5" fill="${pal.bodyLight}" stroke="${pal.outline}" stroke-width="2.4"/>
          <circle cx="48" cy="187" r="4" fill="${pal.accent}"/>

          <!-- Brazo derecho saludando -->
          <path d="M 162 141 C 176 135, 187 125, 196 112 C 199 107, 191 101, 186 107 C 178 117, 170 125, 159 130 Z"
                fill="${pal.bodyLight}" stroke="${pal.outline}" stroke-width="2.4"/>
          <!-- Mano derecha saludando -->
          <g transform="translate(195,103) rotate(-20)">
            <circle cx="0" cy="0" r="9" fill="${pal.bodyLight}" stroke="${pal.outline}" stroke-width="2.3"/>
            <line x1="-5" y1="-8" x2="-7" y2="-15" stroke="${pal.outline}" stroke-width="3" stroke-linecap="round"/>
            <line x1="0" y1="-9" x2="0" y2="-17" stroke="${pal.outline}" stroke-width="3" stroke-linecap="round"/>
            <line x1="5" y1="-8" x2="7" y2="-15" stroke="${pal.outline}" stroke-width="3" stroke-linecap="round"/>
            <circle cx="0" cy="0" r="3.5" fill="${pal.accent}"/>
          </g>
        </g>

        <!-- Torso base de Nova -->
        <g id="nova-torso-base">
          <path d="M 77 136 Q 120 144 163 136 C 170 156, 168 188, 158 201 Q 120 211 82 201 C 72 188, 70 156, 77 136 Z"
                fill="${pal.bodyLight}" stroke="${pal.outline}" stroke-width="2.6"/>
          <path d="M 83 192 Q 120 202 157 192 L 156 200 Q 120 209 84 200 Z"
                fill="${pal.bodyShade}"/>
          <!-- Placa de pecho NOVA -->
          <rect x="92" y="151" width="56" height="32" rx="10" fill="${pal.bodyShade}" stroke="${pal.accentDark}" stroke-width="2"/>
          <text x="120" y="172" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="15" fill="${pal.accentDark}">NOVA</text>
        </g>

        <!-- Camiseta o traje a la medida (cubre exactamente torso y hombros) -->
        ${renderTailoredShirt(eq.camiseta, pal)}

        <!-- Extras frontales (pegatinas, pulseras, broche de capa) -->
        ${renderFrontExtra(eq.extra, pal)}

        <!-- Cuello / Bufanda / Corbatín -->
        ${renderNeckAccessory(eq.cuello, pal)}

        <!-- Cabeza de Nova -->
        <g id="nova-head">
          <!-- Orejeras laterales -->
          <rect x="57" y="75" width="14" height="38" rx="7" fill="${pal.accent}" stroke="${pal.outline}" stroke-width="2.4"/>
          <rect x="169" y="75" width="14" height="38" rx="7" fill="${pal.accent}" stroke="${pal.outline}" stroke-width="2.4"/>

          <!-- Casco / Cabeza -->
          <rect x="64" y="44" width="112" height="90" rx="40" fill="${pal.bodyLight}" stroke="${pal.outline}" stroke-width="2.8"/>
          <!-- Brillo superior -->
          <path d="M 84 54 Q 120 46 156 54" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>

          <!-- Pantalla visor oscura -->
          <rect x="75" y="61" width="90" height="63" rx="24" fill="#18273a" stroke="${pal.accent}" stroke-width="2.5"/>

          <!-- Ojos brillantes y sonrisa -->
          <ellipse cx="97" cy="90" rx="8" ry="10.5" fill="${pal.screenGlow}"/>
          <ellipse cx="143" cy="90" rx="8" ry="10.5" fill="${pal.screenGlow}"/>
          <circle cx="94" cy="86" r="2.5" fill="#ffffff" opacity="0.85"/>
          <circle cx="140" cy="86" r="2.5" fill="#ffffff" opacity="0.85"/>
          <path d="M 109 107 Q 120 116 131 107" fill="none" stroke="${pal.screenGlow}" stroke-width="3.4" stroke-linecap="round"/>
        </g>

        <!-- Accesorios de cara -->
        ${renderFaceAccessory(eq.cara, pal)}

        <!-- Accesorios de cabeza -->
        ${renderHeadAccessory(eq.cabeza, pal)}
      </svg>
    `;
  }

  function renderItemThumbSVG(item) {
    // Renderizamos una mini vista centrada en el objeto o sobre Nova en miniatura
    const fakeState = { color: 'azul', equipped: {} };
    fakeState.equipped[item.category] = item.id;
    let viewBox = '45 0 150 150';
    if (item.category === 'camiseta' || item.category === 'extra') viewBox = '40 115 160 105';
    if (item.category === 'cuello') viewBox = '65 115 110 80';
    if (item.category === 'cara') viewBox = '62 60 116 75';
    if (item.category === 'pies') viewBox = '60 190 120 65';

    const pal = NOVA_COLORS.azul;
    let content = '';
    if (item.category === 'cabeza') content = renderHeadAccessory(item.id, pal);
    else if (item.category === 'cara') content = `<rect x="75" y="61" width="90" height="63" rx="24" fill="#18273a"/>` + renderFaceAccessory(item.id, pal);
    else if (item.category === 'cuello') content = renderNeckAccessory(item.id, pal);
    else if (item.category === 'camiseta') content = renderTailoredShirt(item.id, pal);
    else if (item.category === 'extra') content = renderBackExtra(item.id, pal) + `<rect x="85" y="142" width="70" height="58" rx="14" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>` + renderFrontExtra(item.id, pal);
    else if (item.category === 'pies') content = renderFeetAccessory(item.id, pal);

    return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" width="76" height="68">${content}</svg>`;
  }

  window.NOVA_COLORS = NOVA_COLORS;
  window.SHOP_CATEGORIES = SHOP_CATEGORIES;
  window.SHOP_ITEMS = SHOP_ITEMS;
  window.renderNovaSVG = renderNovaSVG;
  window.renderItemThumbSVG = renderItemThumbSVG;
})();
