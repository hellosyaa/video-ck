/** Siluet dari sisi, menghadap kanan. Lantai pada y=400. Tiada raut wajah. */
export const Duduk = ({robe, cap, skin}: {robe: string; cap: string; skin: string}) => (
  <g>
    <path d="M62 400 C52 384 66 372 92 372 L150 372 L150 400 Z" fill={skin} />
    <path
      d="M172 138 C130 146 108 184 102 236 C96 290 84 330 86 366 C87 390 100 400 124 400 L338 400 C362 400 372 384 364 366 C356 346 330 334 296 330 L250 324 C246 280 250 236 240 192 C234 160 214 140 196 136 Z"
      fill={robe}
    />
    <path d="M176 176 C186 236 206 288 246 316 L308 336" fill="none" stroke={cap} strokeOpacity={0.35} strokeWidth={5} strokeLinecap="round" />
    <path d="M296 330 C312 326 336 332 346 344 C340 354 312 350 294 344 Z" fill={skin} />
    <path d="M172 112 L172 146 C184 156 200 154 208 142 L206 116 Z" fill={skin} />
    <path d="M158 74 C156 104 170 128 196 130 C218 131 230 120 231 104 L238 96 C236 90 232 84 231 74 Z" fill={skin} />
    <path d="M154 78 C150 46 166 28 194 28 C222 28 236 46 234 74 Z" fill={cap} />
  </g>
);

export const Sujud = ({robe, cap, skin}: {robe: string; cap: string; skin: string}) => (
  <g>
    <path d="M40 400 C32 384 46 374 70 374 L120 374 L120 400 Z" fill={skin} />
    <path
      d="M100 400 C74 396 66 372 72 330 C78 276 100 236 140 230 C190 224 262 268 316 318 C330 332 326 350 310 352 C276 350 250 342 228 336 L214 400 Z"
      fill={robe}
    />
    <path d="M262 322 L300 392 L372 400 L372 386 L322 372 L304 326 Z" fill={robe} />
    <path d="M356 384 L404 390 L404 400 L356 400 Z" fill={skin} />
    <path d="M306 322 C336 320 366 344 368 374 C366 396 348 402 336 400 C316 398 300 370 302 344 Z" fill={skin} />
    <path d="M318 316 C352 314 382 344 380 384 L366 392 C362 360 344 338 312 330 Z" fill={cap} />
  </g>
);

export const Sejadah = ({x, y, w, color, stripe}: {x: number; y: number; w: number; color: string; stripe: string}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={22} rx={3} fill={color} />
    <rect x={16} y={8} width={w - 32} height={5} fill={stripe} />
    {Array.from({length: 6}, (_, i) => (
      <g key={i} stroke={color} strokeWidth={3}>
        <line x1={0} x2={-14} y1={3 + i * 3.4} y2={3 + i * 3.4} />
        <line x1={w} x2={w + 14} y1={3 + i * 3.4} y2={3 + i * 3.4} />
      </g>
    ))}
  </g>
);
