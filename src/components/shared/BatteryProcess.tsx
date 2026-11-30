/**
 * 이차전지 믹싱 공정도 (2026-11-30 재작업 v2)
 * 원본: 261012 In Data/홈페이지용/BUSINESS/2차전지/2차전지 공정 모식도.ai·jpg (클라이언트 제공)
 * 설비·연결·흐름은 원본 그대로. v2: 설비 내부 디테일 강화(재킷·교반축·임펠러·모터·기어 하우징·분산기·트윈 블레이드·노즐·밸브·다리),
 * 스테인리스 질감, 표시 폭 축소(최대 900px), 국문 병기 제거, 범례 유지. 원본 오탈자 'meterial' → 'material'.
 * 강조 상자(Binder Mixer·PD Mixer·Slurry S/T) = 원본의 파란 상자(JPI SCOPE) 그대로.
 * v1(단순 도형판)은 git 이력 350f2bd 참고.
 */

const C = {
  ink: "#0f1222",
  muted: "#5d6372",
  line: "#dde1e8",
  stroke: "#8f97a5",
  scopeFill: "#eaf1fa",
  scope: "#2b6cb2",
  motor: "#2b2f84",
  binder: "#2b2f84", // 원본 빨강
  active: "#2ba8e0", // 원본 주황
  conductive: "#1f9e83", // 원본 초록
  nmp: "#8b90a0", // 원본 보라 점선
  cnt: "#9a6bd1", // 원본 청록
  recirc: "#2b6cb2", // 원본 파랑
  slurry: "#0f1222", // 원본 검정
};
const FLOW = [C.binder, C.active, C.conductive, C.nmp, C.cnt, C.recirc, C.slurry];
const S = "url(#bp-steel)", SD = "url(#bp-steelDark)", M = "url(#bp-motor)";

type P = [number, number][];
/** 직각 경로의 꺾이는 점을 반지름 r로 둥글게 */
const d = (pts: P, r = 7) => {
  let out = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i];
    if (i === pts.length - 1) { out += `L${x} ${y}`; break; }
    const [px, py] = pts[i - 1], [nx, ny] = pts[i + 1];
    const l1 = Math.hypot(x - px, y - py), l2 = Math.hypot(nx - x, ny - y), k = Math.min(r, l1 / 2, l2 / 2);
    const ax = x - ((x - px) / l1) * k, ay = y - ((y - py) / l1) * k, bx = x + ((nx - x) / l2) * k, by = y + ((ny - y) / l2) * k;
    out += `L${ax} ${ay}Q${x} ${y} ${bx} ${by}`;
  }
  return out;
};

function Flow({ pts, color, dash }: { pts: P; color: string; dash?: boolean }) {
  return <path d={d(pts)} fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash ? "5 4" : undefined} markerEnd={`url(#bp-ah-${color.slice(1)})`} />;
}

/** 호퍼: 상부 플랜지, 몸체 이음선, 원추부, 배출 플랜지 + 밸브 */
function Hopper({ cx, y, w = 50, h = 76 }: { cx: number; y: number; w?: number; h?: number }) {
  const x = cx - w / 2, body = h * 0.46, out = 8, ny = y + h - 12;
  return (
    <g stroke={C.stroke} strokeWidth={1.1}>
      <path d={`M${x} ${y + 3}h${w}v${body}L${cx + out / 2} ${ny}h${-out}L${x} ${y + 3 + body}z`} fill={S} />
      <path d={`M${x} ${y + 3 + body * 0.45}h${w}`} fill="none" strokeWidth={0.8} opacity={0.7} />
      <rect x={x - 4} y={y} width={w + 8} height={4} rx={1} fill="#d3d8e0" />
      <rect x={cx - out / 2 - 2} y={ny} width={out + 4} height={3} fill="#d3d8e0" />
      <rect x={cx - out / 2} y={ny + 3} width={out} height={6} fill={S} />
      <circle cx={cx} cy={ny + 6} r={1.8} fill={C.motor} stroke="none" />
      <rect x={cx - out / 2 - 2} y={ny + 9} width={out + 4} height={3} fill="#d3d8e0" />
    </g>
  );
}

/** 저장 탱크: 상부 노즐·맨홀, 경판, 몸체 밴드, 하부 경판·배출구, 다리 */
function Tank({ cx, y, label, w = 74, h = 100 }: { cx: number; y: number; label: string; w?: number; h?: number }) {
  const x = cx - w / 2, dome = 22, bot = y + h - 14;
  const lines = label.split("\n");
  return (
    <g stroke={C.stroke} strokeWidth={1.1}>
      <path d={`M${x + 8} ${bot + 6}l-4 14M${x + w - 8} ${bot + 6}l4 14`} fill="none" strokeWidth={2} />
      <path d={`M${x} ${bot + 20}h10M${x + w - 10} ${bot + 20}h10`} fill="none" strokeWidth={2} />
      <rect x={cx - 5} y={y - 6} width={10} height={8} fill={S} />
      <path d={`M${x} ${y + dome}Q${cx} ${y - dome * 0.85} ${x + w} ${y + dome}V${bot}Q${cx} ${bot + 22} ${x} ${bot}z`} fill={S} />
      <ellipse cx={cx + w * 0.24} cy={y + dome * 0.55} rx={7} ry={3} fill="#d3d8e0" />
      <rect x={x - 2} y={y + dome - 2} width={w + 4} height={5} rx={1} fill="#d3d8e0" />
      <path d={`M${x} ${bot - 6}h${w}`} fill="none" strokeWidth={0.8} opacity={0.6} />
      <rect x={cx - 4} y={bot + 8} width={8} height={7} fill={S} />
      <text x={cx} y={y + h / 2 + 12 - (lines.length - 1) * 8} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink} stroke="none">
        {lines.map((t, i) => (
          <tspan key={i} x={cx} dy={i ? 16 : 0}>{t}</tspan>
        ))}
      </text>
    </g>
  );
}

/** Binder Mixer(원본 구조): 상부 모터 3대 + 연결부, 경판, 외통(밝은 쉘) 안 내통(어두운 면) + 재킷선(U),
 *  중앙축(굵게)·좌우 교반축, 좌우 축 하단 디스퍼 임펠러, 하부 배출 노즐 */
function BinderMixer({ cx, y }: { cx: number; y: number }) {
  const w = 80, x = cx - w / 2, top = y + 36, bot = y + 124;
  const motor = (mx: number, big: boolean) => (
    <g key={mx}>
      <rect x={mx - (big ? 8 : 7)} y={y + (big ? 0 : 5)} width={big ? 16 : 14} height={big ? 16 : 12} rx={2} fill={M} stroke="none" />
      {[4, 7, 10].map((o) => <path key={o} d={`M${mx - (big ? 6 : 5)} ${y + (big ? 0 : 5) + o}h${big ? 12 : 10}`} stroke="#fff" strokeOpacity={0.35} strokeWidth={0.8} />)}
      <rect x={mx - 5} y={y + 16} width={10} height={10} fill="#d3d8e0" stroke={C.stroke} strokeWidth={0.8} />
    </g>
  );
  return (
    <g stroke={C.stroke} strokeWidth={1.1}>
      {[cx - 24, cx, cx + 24].map((mx, i) => motor(mx, i === 1))}
      {/* 경판 */}
      <path d={`M${x} ${top}Q${cx} ${top - 26} ${x + w} ${top}z`} fill={S} />
      <rect x={x - 3} y={top - 2} width={w + 6} height={5} rx={1} fill="#d3d8e0" />
      {/* 외통 */}
      <path d={`M${x} ${top + 3}H${x + w}V${bot - 12}Q${cx} ${bot + 14} ${x} ${bot - 12}z`} fill={S} />
      {/* 내통 */}
      <path d={`M${x + 5} ${top + 3}H${x + w - 5}V${bot - 14}Q${cx} ${bot + 8} ${x + 5} ${bot - 14}z`} fill={SD} />
      {/* 재킷선(U) */}
      <path d={`M${x + 11} ${top + 26}V${bot - 18}Q${cx} ${bot} ${x + w - 11} ${bot - 18}V${top + 26}`} fill="none" stroke="#e8ecf1" strokeWidth={2.4} />
      {/* 교반축 */}
      <path d={`M${cx} ${y + 26}V${bot - 8}`} stroke="#f4f6f9" strokeWidth={4} />
      <path d={`M${cx - 18} ${y + 26}V${bot - 26}M${cx + 18} ${y + 26}V${bot - 26}`} stroke="#f4f6f9" strokeWidth={2.2} />
      {/* 디스퍼 임펠러 */}
      {[cx - 18, cx + 18].map((sx) => (
        <g key={sx} stroke="#fff" strokeWidth={1.6} fill="none">
          <path d={`M${sx - 9} ${bot - 26}h18`} />
          <path d={`M${sx - 9} ${bot - 26}l2 -4 2 4 2 -4 2 4 2 -4 2 4 2 -4 2 4`} />
          <path d={`M${sx - 9} ${bot - 26}l2 4 2 -4 2 4 2 -4 2 4 2 -4 2 4 2 -4`} />
        </g>
      ))}
      <rect x={cx - 4} y={bot + 1} width={8} height={7} fill={S} />
    </g>
  );
}

/** PD Mixer(원본 구조): 상단 명판, 좌우 기둥, 상부 하우징 1(원형 커버) + 하우징 2(원형 커버, 내부 분산기 3축),
 *  중간 판, 용기(왼쪽 리본 블레이드·오른쪽 X 블레이드), 용기 받침 판, 하부 베이스 */
function PDMixer({ x, y }: { x: number; y: number }) {
  const W = 120, ix = x + 27, iw = 66;
  return (
    <g stroke={C.stroke} strokeWidth={1.1}>
      <rect x={x} y={y} width={W} height={26} rx={3} fill="#fff" />
      <text x={x + W / 2} y={y + 17.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.scope} stroke="none">PD Mixer</text>
      {/* 기둥 */}
      {[x + 4, x + W - 21].map((cxp) => (
        <g key={cxp}>
          <rect x={cxp} y={y + 26} width={17} height={136} fill={S} />
          {[44, 80, 116].map((o) => <circle key={o} cx={cxp + 8.5} cy={y + o} r={1.4} fill={C.stroke} stroke="none" />)}
        </g>
      ))}
      {/* 하우징 1 */}
      <rect x={ix} y={y + 30} width={iw} height={18} fill={S} />
      <circle cx={ix + iw / 2} cy={y + 39} r={5} fill="#d3d8e0" />
      {/* 하우징 2 + 분산기 */}
      <rect x={ix} y={y + 48} width={iw} height={36} fill={S} />
      <circle cx={ix + iw / 2} cy={y + 56} r={5} fill="#d3d8e0" />
      <path d={`M${ix - 2} ${y + 64}h${iw + 4}`} fill="none" />
      <g fill="#dfe3e9">
        <path d={`M${ix + 14} ${y + 67}l-5 13 5 2 5 -13z`} />
        <rect x={ix + iw / 2 - 3} y={y + 67} width={6} height={14} rx={2} />
        <path d={`M${ix + iw - 14} ${y + 67}l5 13 -5 2 -5 -13z`} />
      </g>
      <rect x={ix - 2} y={y + 84} width={iw + 4} height={4} fill="#d3d8e0" />
      {/* 용기 + 블레이드 */}
      <rect x={ix + 2} y={y + 88} width={iw - 4} height={38} fill={SD} />
      <path d={`M${ix + 10} ${y + 122}C${ix + 8} ${y + 100} ${ix + 18} ${y + 92} ${ix + 22} ${y + 92}C${ix + 26} ${y + 92} ${ix + 34} ${y + 100} ${ix + 30} ${y + 122}M${ix + 16} ${y + 122}C${ix + 15} ${y + 106} ${ix + 20} ${y + 98} ${ix + 22} ${y + 98}C${ix + 24} ${y + 98} ${ix + 29} ${y + 106} ${ix + 24} ${y + 122}`} fill="none" stroke="#fff" strokeWidth={2.2} />
      <path d={`M${ix + 38} ${y + 93}C${ix + 46} ${y + 104} ${ix + 52} ${y + 112} ${ix + 58} ${y + 122}M${ix + 58} ${y + 93}C${ix + 50} ${y + 104} ${ix + 44} ${y + 112} ${ix + 38} ${y + 122}`} fill="none" stroke="#fff" strokeWidth={2.6} />
      <path d={`M${ix + 48} ${y + 90}V${y + 124}`} stroke="#fff" strokeWidth={1.4} />
      <rect x={x + 21} y={y + 126} width={W - 42} height={5} fill="#d3d8e0" />
      {/* 베이스 */}
      <rect x={x} y={y + 162} width={W} height={7} rx={1.5} fill="#d3d8e0" />
    </g>
  );
}

/** Solu Mix(인라인 믹서): 하우징 + 점검창, 커플링, 냉각핀 모터 */
function SoluMix({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={C.stroke} strokeWidth={1.1}>
      <rect x={x} y={y} width={30} height={26} rx={3} fill={S} />
      <rect x={x + 8} y={y + 6} width={8} height={14} rx={4} fill="#c8ced8" />
      <rect x={x + 30} y={y + 7} width={8} height={12} fill="#d3d8e0" />
      <rect x={x + 38} y={y + 2} width={30} height={22} rx={3} fill={M} stroke="none" />
      {[6, 12, 18, 24].map((o) => <path key={o} d={`M${x + 38 + o} ${y + 4}v18`} stroke="#fff" strokeOpacity={0.3} strokeWidth={0.8} />)}
      <rect x={x + 66} y={y + 4} width={4} height={18} rx={1} fill={C.motor} stroke="none" />
    </g>
  );
}

function Label({ x, y, t, anchor = "middle", size = 12, weight = 500, color = C.muted }: { x: number; y: number; t: string; anchor?: "start" | "middle" | "end"; size?: number; weight?: number; color?: string }) {
  const lines = t.split("\n");
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} stroke="#fff" strokeWidth={4} strokeLinejoin="round" paintOrder="stroke">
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
  ["Solu Mix", C.recirc],
  ["Slurry", C.slurry],
];

export default function BatteryProcess() {
  return (
    <figure className="mx-auto max-w-[900px]">
      <div className="table-scroll">
        <svg viewBox="0 0 1200 730" className="block w-full min-w-[720px]" role="img" aria-label="Secondary battery mixing process: binder, active material and conductive additive are weighed and mixed into slurry in the PD Mixer, then transferred via Slurry S/T to Coater B/T" style={{ fontFamily: "inherit" }}>
          <defs>
            {FLOW.map((c) => (
              <marker key={c} id={"bp-ah-" + c.slice(1)} viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse">
                <path d="M1 1.2L9.2 5L1 8.8L2.6 5z" fill={c} />
              </marker>
            ))}
            <linearGradient id="bp-steel" x1="0" x2="1">
              <stop offset="0" stopColor="#dfe3e9" />
              <stop offset=".35" stopColor="#fbfcfd" />
              <stop offset=".7" stopColor="#eef1f4" />
              <stop offset="1" stopColor="#cdd3dc" />
            </linearGradient>
            <linearGradient id="bp-steelDark" x1="0" x2="1">
              <stop offset="0" stopColor="#9aa3b1" />
              <stop offset=".45" stopColor="#cdd3dc" />
              <stop offset="1" stopColor="#8f98a7" />
            </linearGradient>
            <linearGradient id="bp-motor" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#3a3f9e" />
              <stop offset="1" stopColor="#22266b" />
            </linearGradient>
          </defs>

          {([[130, 470, "Binder"], [480, 800, "Active material"], [810, 1190, "Conductive Additive"]] as const).map(([a, b, en]) => (
            <g key={en}>
              <text x={(a + b) / 2} y={28} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.binder}>{en}</text>
              <path d={`M${a} 44H${b}`} stroke={C.binder} strokeWidth={2} />
            </g>
          ))}
          <path d="M475 54V722M805 54V722" stroke={C.line} strokeWidth={1} />
          <path d="M120 400H1190" stroke={C.line} strokeWidth={1} strokeDasharray="4 4" />
          {([[230, "Powder\nRoom"], [560, "Mixing\nRoom"]] as const).map(([y, t]) => (
            <g key={t}>
              <path d={`M0 ${y - 32}V${y + 32}`} stroke={C.scope} strokeWidth={3} />
              <Label x={14} y={y - 4} t={t} anchor="start" size={14} weight={700} color={C.ink} />
            </g>
          ))}

          {([[340, 424, 132, 200], [650, 428, 150, 224], [836, 440, 128, 196]] as const).map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx={6} fill={C.scopeFill} stroke={C.scope} strokeWidth={1.3} strokeDasharray="5 4" />
          ))}

          {/* 흐름선 — 끝점은 설비 외곽(투입구)에 정확히 맞춤 */}
          <Flow pts={[[506, 336], [506, 366], [706, 366], [706, 86], [745, 86], [745, 106]]} color={C.active} />
          {[556, 606, 656].map((x) => <path key={x} d={`M${x} 336V366`} stroke={C.active} strokeWidth={1.7} />)}
          <Flow pts={[[745, 186], [745, 258]]} color={C.active} />
          <Flow pts={[[745, 338], [745, 454]]} color={C.active} />
          <Flow pts={[[850, 336], [850, 366], [885, 366], [885, 80], [935, 80], [935, 98]]} color={C.conductive} />
          <Flow pts={[[1130, 336], [1130, 366], [1085, 366], [1085, 80], [1035, 80], [1035, 98]]} color={C.conductive} />
          <path d="M935 208V228H1035V208" stroke={C.conductive} strokeWidth={1.7} fill="none" strokeLinejoin="round" />
          <Flow pts={[[985, 228], [985, 258]]} color={C.conductive} />
          <Flow pts={[[985, 338], [985, 414], [770, 414], [770, 454]]} color={C.conductive} />
          <Flow pts={[[175, 586], [175, 626], [252, 626], [252, 412], [720, 412], [720, 454]]} color={C.nmp} dash />
          <Flow pts={[[252, 458], [364, 458], [364, 490]]} color={C.nmp} dash />
          <Flow pts={[[300, 318], [300, 476]]} color={C.binder} />
          <Flow pts={[[300, 556], [300, 659], [370, 659]]} color={C.binder} />
          <Flow pts={[[410, 592], [410, 606], [520, 606], [520, 436], [560, 436], [560, 448]]} color={C.binder} />
          <Flow pts={[[401, 592], [401, 644]]} color={C.recirc} />
          <Flow pts={[[442, 659], [462, 659], [462, 458], [448, 458], [448, 490]]} color={C.recirc} />
          <Flow pts={[[560, 558], [560, 578], [634, 578], [634, 492], [667, 492]]} color={C.binder} />
          <Flow pts={[[560, 700], [560, 716], [644, 716], [644, 518], [667, 518]]} color={C.cnt} />
          <Flow pts={[[787, 560], [818, 560], [818, 434], [900, 434], [900, 462]]} color={C.slurry} />
          <Flow pts={[[900, 572], [900, 642], [1000, 642], [1000, 446], [1080, 446], [1080, 466]]} color={C.slurry} />

          {/* 설비: Powder Room */}
          <Label x={300} y={222} t="Binder Input" />
          <Hopper cx={300} y={240} />
          <Label x={581} y={238} t="Active material input" />
          {[506, 556, 606, 656].map((x) => <Hopper key={x} cx={x} y={260} w={38} />)}
          <Label x={745} y={70} t="Storage" />
          <Hopper cx={745} y={110} w={48} />
          <Hopper cx={745} y={262} w={48} />
          <Label x={745} y={360} t="Weight Measuring" />
          <Label x={985} y={66} t="Storage" />
          <Hopper cx={935} y={102} w={72} h={106} />
          <Hopper cx={1035} y={102} w={72} h={106} />
          <Hopper cx={850} y={260} w={44} />
          <Hopper cx={985} y={262} w={48} />
          <Label x={985} y={360} t="Weight Measuring" />
          <Label x={1130} y={222} t={"Conductive\nAdditive input"} />
          <Hopper cx={1130} y={260} w={44} />

          {/* 설비: Mixing Room */}
          <Tank cx={175} y={480} label={"NMP\nS/T"} w={72} h={104} />
          <Hopper cx={300} y={480} w={48} />
          <Label x={300} y={684} t="Binder Measuring" />
          <Label x={406} y={444} t="Binder Mixer" size={12.5} weight={700} color={C.scope} />
          <BinderMixer cx={406} y={458} />
          <SoluMix x={372} y={646} />
          <Label x={412} y={692} t="Solu Mix" />
          <Tank cx={560} y={456} label={"Binder\nS/T"} />
          <Tank cx={560} y={598} label={"CNT\nS/T"} />
          <PDMixer x={665} y={456} />
          <Tank cx={900} y={470} label={"Slurry\nS/T"} />
          <Tank cx={1080} y={474} label={"Coater\nB/T"} />
        </svg>
      </div>
      <figcaption className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-muted">
        {LEGEND.map(([t, c, dash]) => (
          <span key={t} className="inline-flex items-center gap-2">
            <svg width="22" height="8" aria-hidden><path d="M1 4H21" stroke={c} strokeWidth={2} strokeDasharray={dash ? "4 3" : undefined} /></svg>
            {t}
          </span>
        ))}
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="inline-block h-3 w-[18px] rounded-[3px] border border-dashed" style={{ borderColor: C.scope, background: C.scopeFill }} />
          JPI SCOPE
        </span>
      </figcaption>
    </figure>
  );
}
