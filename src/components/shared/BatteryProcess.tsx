/**
 * 이차전지 믹싱 공정도 (2026-11-30 재작업)
 * 원본: 261012 In Data/홈페이지용/BUSINESS/2차전지/2차전지 공정 모식도.ai·jpg (클라이언트 제공)
 * 설비·연결·흐름은 원본 그대로, 스타일만 JP CI(네이비·브랜드 블루·스카이)로 정리. 원본 오탈자 'meterial' → 'material'.
 * 강조 상자(Binder Mixer·PD Mixer·Slurry S/T) = 원본의 파란 상자(JPI SCOPE) 그대로.
 */

const C = {
  ink: "#0f1222",
  muted: "#646979",
  line: "#d9dde5",
  equip: "#f3f5f8",
  equipStroke: "#a3aab6",
  scopeFill: "#e8f0fa",
  scope: "#2b6cb2",
  binder: "#2b2f84", // 원본 빨강
  active: "#2ba8e0", // 원본 주황
  conductive: "#1f9e83", // 원본 초록
  nmp: "#8b90a0", // 원본 보라 점선
  cnt: "#9a6bd1", // 원본 청록
  recirc: "#2b6cb2", // 원본 파랑
  slurry: "#0f1222", // 원본 검정
};

type P = [number, number][];
const d = (pts: P) => "M" + pts.map((p) => p.join(" ")).join("L");

function Flow({ pts, color, dash }: { pts: P; color: string; dash?: boolean }) {
  const id = "ah-" + color.slice(1);
  return <path d={d(pts)} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeDasharray={dash ? "6 5" : undefined} markerEnd={`url(#${id})`} />;
}

function Hopper({ cx, y, w = 56, h = 72, scale = 1 }: { cx: number; y: number; w?: number; h?: number; scale?: number }) {
  const W = w * scale, H = h * scale, x = cx - W / 2, body = H * 0.48, neck = 8 * scale;
  return (
    <g stroke={C.equipStroke} strokeWidth={1.4} fill={C.equip}>
      <path d={`M${x} ${y}h${W}v${body}L${cx + neck / 2} ${y + H - 8}v8h${-neck}v-8L${x} ${y + body}z`} />
      <path d={`M${x - 4} ${y}h${W + 8}`} strokeWidth={2.4} strokeLinecap="round" fill="none" />
    </g>
  );
}

function Tank({ cx, y, label, w = 78, h = 104 }: { cx: number; y: number; label: string; w?: number; h?: number }) {
  const x = cx - w / 2, dome = 26;
  const lines = label.split("\n");
  return (
    <g>
      <path d={`M${x} ${y + dome}Q${cx} ${y - dome * 0.9} ${x + w} ${y + dome}V${y + h - 12}Q${cx} ${y + h + 10} ${x} ${y + h - 12}z`} fill={C.equip} stroke={C.equipStroke} strokeWidth={1.4} />
      <path d={`M${x - 3} ${y + dome}h${w + 6}`} stroke={C.equipStroke} strokeWidth={2} />
      <text x={cx} y={y + h / 2 + 14 - (lines.length - 1) * 8} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
        {lines.map((t, i) => (
          <tspan key={i} x={cx} dy={i ? 17 : 0}>{t}</tspan>
        ))}
      </text>
    </g>
  );
}

function Label({ x, y, t, anchor = "middle", size = 13, weight = 500, color = C.muted }: { x: number; y: number; t: string; anchor?: "start" | "middle" | "end"; size?: number; weight?: number; color?: string }) {
  const lines = t.split("\n");
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} stroke="#fff" strokeWidth={5} strokeLinejoin="round" paintOrder="stroke">
      {lines.map((s, i) => (
        <tspan key={i} x={x} dy={i ? size + 3 : 0}>{s}</tspan>
      ))}
    </text>
  );
}

const LEGEND: [string, string, boolean?][] = [
  ["Binder", C.binder],
  ["Active material", C.active],
  ["Conductive Additive", C.conductive],
  ["NMP", C.nmp, true],
  ["CNT", C.cnt],
  ["Solu Mix 라인", C.recirc],
  ["Slurry", C.slurry],
];

export default function BatteryProcess() {
  const colors = Array.from(new Set(Object.values(C)));
  return (
    <figure>
      <div className="table-scroll">
        <svg viewBox="0 0 1200 730" className="block w-full min-w-[880px]" role="img" aria-label="이차전지 믹싱 공정도: 바인더·활물질·도전재가 계량을 거쳐 PD Mixer에서 슬러리로 혼합되어 Slurry S/T를 거쳐 Coater B/T로 이송" style={{ fontFamily: "inherit" }}>
          <defs>
            {colors.map((c) => (
              <marker key={c} id={"ah-" + c.slice(1)} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0L10 5L0 10z" fill={c} />
              </marker>
            ))}
          </defs>

          {/* 열 제목 */}
          {([[130, 470, "Binder", "바인더"], [480, 800, "Active material", "활물질"], [810, 1190, "Conductive Additive", "도전재"]] as const).map(([a, b, en, ko]) => (
            <g key={en}>
              <rect x={a} y={0} width={b - a} height={46} fill="#fff" />
              <text x={(a + b) / 2} y={28} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.binder}>
                {en}
                <tspan fontSize={13} fontWeight={500} fill={C.muted} dx={8}>{ko}</tspan>
              </text>
              <path d={`M${a} 46H${b}`} stroke={C.binder} strokeWidth={2} />
            </g>
          ))}
          {/* 구역선 */}
          <path d="M475 56V722M805 56V722" stroke={C.line} strokeWidth={1} />
          <path d="M120 400H1190" stroke={C.line} strokeWidth={1} strokeDasharray="4 4" />
          {/* 실 구분 */}
          {([[230, "Powder\nRoom"], [560, "Mixing\nRoom"]] as const).map(([y, t]) => (
            <g key={t}>
              <path d={`M0 ${y - 34}V${y + 34}`} stroke={C.scope} strokeWidth={3} />
              <Label x={14} y={y - 4} t={t} anchor="start" size={15} weight={700} color={C.ink} />
            </g>
          ))}

          {/* JPI SCOPE 강조 상자 */}
          {([[346, 428, 120, 190], [652, 428, 146, 222], [836, 440, 128, 190]] as const).map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx={6} fill={C.scopeFill} stroke={C.scope} strokeWidth={1.4} strokeDasharray="5 4" />
          ))}

          {/* ── 흐름선(설비 뒤) */}
          {/* 활물질 */}
          <Flow pts={[[506, 334], [506, 366], [706, 366], [706, 86], [745, 86], [745, 104]]} color={C.active} />
          {[556, 606, 656].map((x) => <path key={x} d={`M${x} 334V366`} stroke={C.active} strokeWidth={2} />)}
          <Flow pts={[[745, 182], [745, 254]]} color={C.active} />
          <Flow pts={[[745, 334], [745, 452]]} color={C.active} />
          {/* 도전재 */}
          <Flow pts={[[850, 334], [850, 366], [885, 366], [885, 80], [935, 80], [935, 96]]} color={C.conductive} />
          <Flow pts={[[1130, 334], [1130, 366], [1085, 366], [1085, 80], [1035, 80], [1035, 96]]} color={C.conductive} />
          <path d="M935 204V228H1035V204" stroke={C.conductive} strokeWidth={2} fill="none" />
          <Flow pts={[[985, 228], [985, 254]]} color={C.conductive} />
          <Flow pts={[[985, 334], [985, 414], [775, 414], [775, 452]]} color={C.conductive} />
          {/* NMP */}
          <Flow pts={[[175, 590], [175, 626], [255, 626], [255, 420], [690, 420], [690, 452]]} color={C.nmp} dash />
          <Flow pts={[[255, 452], [364, 452], [364, 494]]} color={C.nmp} dash />
          {/* 바인더 */}
          <Flow pts={[[300, 312], [300, 474]]} color={C.binder} />
          <Flow pts={[[300, 562], [300, 656], [374, 656]]} color={C.binder} />
          <Flow pts={[[416, 594], [416, 612], [520, 612], [520, 438], [560, 438], [560, 452]]} color={C.binder} />
          <Flow pts={[[560, 560], [560, 576], [630, 576], [630, 470], [652, 470]]} color={C.binder} />
          {/* 바인더 순환(Solu Mix) */}
          <Flow pts={[[396, 594], [396, 636]]} color={C.recirc} />
          <Flow pts={[[452, 650], [458, 650], [458, 470], [448, 470], [448, 494]]} color={C.recirc} />
          {/* CNT */}
          <Flow pts={[[560, 700], [560, 712], [640, 712], [640, 496], [652, 496]]} color={C.cnt} />
          {/* 슬러리 */}
          <Flow pts={[[798, 548], [818, 548], [818, 434], [900, 434], [900, 466]]} color={C.slurry} />
          <Flow pts={[[900, 590], [900, 642], [1000, 642], [1000, 446], [1080, 446], [1080, 470]]} color={C.slurry} />

          {/* ── 설비 */}
          {/* Powder Room */}
          <Label x={300} y={222} t="Binder Input" />
          <Hopper cx={300} y={240} />
          <Label x={581} y={238} t="Active material input" />
          {[506, 556, 606, 656].map((x) => <Hopper key={x} cx={x} y={262} w={40} />)}
          <Label x={745} y={70} t="Storage" />
          <Hopper cx={745} y={110} w={52} />
          <Hopper cx={745} y={262} w={52} />
          <Label x={745} y={354} t="Weight Measuring" />
          <Label x={985} y={66} t="Storage" />
          <Hopper cx={935} y={102} w={74} h={102} />
          <Hopper cx={1035} y={102} w={74} h={102} />
          <Hopper cx={850} y={262} w={48} />
          <Hopper cx={985} y={262} w={52} />
          <Label x={985} y={354} t="Weight Measuring" />
          <Label x={1130} y={222} t={"Conductive\nAdditive input"} />
          <Hopper cx={1130} y={262} w={48} />

          {/* Mixing Room */}
          <Tank cx={175} y={478} label={"NMP\nS/T"} w={74} h={110} />
          <Hopper cx={300} y={480} w={50} />
          <Label x={300} y={680} t="Binder Measuring" />
          {/* Binder Mixer */}
          <Label x={406} y={448} t="Binder Mixer" size={13} weight={700} color={C.scope} />
          <g>
            {[384, 406, 428].map((x, i) => <rect key={x} x={x - 7} y={i === 1 ? 462 : 466} width={14} height={i === 1 ? 16 : 12} rx={2} fill={C.binder} />)}
            <path d="M370 500Q406 470 442 500V572Q406 600 370 572z" fill="#fff" stroke={C.equipStroke} strokeWidth={1.4} />
            <path d="M367 500H445" stroke={C.equipStroke} strokeWidth={2} />
            <path d="M406 478V578M392 488V566M420 488V566" stroke={C.equipStroke} strokeWidth={1.6} />
            <path d="M384 566h16M412 566h16" stroke={C.equipStroke} strokeWidth={3} strokeLinecap="round" />
          </g>
          {/* Solu Mix */}
          <g>
            <rect x={376} y={638} width={46} height={28} rx={3} fill={C.equip} stroke={C.equipStroke} strokeWidth={1.4} />
            <rect x={422} y={642} width={30} height={20} rx={3} fill={C.binder} />
          </g>
          <Label x={414} y={690} t="Solu Mix" />
          <Tank cx={560} y={456} label={"Binder\nS/T"} />
          <Tank cx={560} y={592} label={"CNT\nS/T"} />
          {/* PD Mixer */}
          <g>
            <rect x={668} y={458} width={114} height={26} rx={3} fill="#fff" stroke={C.equipStroke} strokeWidth={1.4} />
            <text x={725} y={476} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.scope}>PD Mixer</text>
            <rect x={674} y={484} width={14} height={110} fill={C.equip} stroke={C.equipStroke} strokeWidth={1.2} />
            <rect x={762} y={484} width={14} height={110} fill={C.equip} stroke={C.equipStroke} strokeWidth={1.2} />
            <rect x={694} y={490} width={62} height={34} fill="#fff" stroke={C.equipStroke} strokeWidth={1.2} />
            <rect x={694} y={526} width={62} height={44} fill="#fff" stroke={C.equipStroke} strokeWidth={1.2} />
            <path d="M700 532L750 564M750 532L700 564" stroke={C.equipStroke} strokeWidth={2.4} />
            <rect x={664} y={594} width={122} height={10} rx={2} fill={C.equip} stroke={C.equipStroke} strokeWidth={1.2} />
          </g>
          <Tank cx={900} y={474} label={"Slurry\nS/T"} />
          <Tank cx={1080} y={474} label={"Coater\nB/T"} />
        </svg>
      </div>
      <figcaption className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13.5px] text-muted">
        {LEGEND.map(([t, c, dash]) => (
          <span key={t} className="inline-flex items-center gap-2">
            <svg width="26" height="8" aria-hidden><path d="M1 4H25" stroke={c} strokeWidth={2} strokeDasharray={dash ? "5 4" : undefined} /></svg>
            {t}
          </span>
        ))}
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="inline-block h-3.5 w-5 rounded-[3px] border border-dashed" style={{ borderColor: C.scope, background: C.scopeFill }} />
          JPI SCOPE
        </span>
        <span className="text-[12.5px] text-muted/80 lg:hidden">← 좌우로 밀어서 보기 →</span>
      </figcaption>
    </figure>
  );
}
