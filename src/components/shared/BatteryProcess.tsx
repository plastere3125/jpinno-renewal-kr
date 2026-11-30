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
const d = (pts: P) => "M" + pts.map((p) => p.join(" ")).join("L");

function Flow({ pts, color, dash }: { pts: P; color: string; dash?: boolean }) {
  return <path d={d(pts)} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeDasharray={dash ? "6 5" : undefined} markerEnd={`url(#bp-ah-${color.slice(1)})`} />;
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

/** Binder Mixer: 상부 모터 3대(감속기 포함), 재킷 반응기, 중앙 앵커 + 좌우 디스퍼 임펠러, 배플, 하부 배출 */
function BinderMixer({ cx, y }: { cx: number; y: number }) {
  const w = 76, x = cx - w / 2, top = y + 30, bot = y + 118;
  const motor = (mx: number, big: boolean) => (
    <g key={mx}>
      <rect x={mx - (big ? 8 : 6)} y={y + (big ? 0 : 6)} width={big ? 16 : 12} height={big ? 15 : 11} rx={2} fill={M} stroke="none" />
      {[3, 6, 9].map((o) => <path key={o} d={`M${mx - (big ? 6 : 4)} ${y + (big ? 0 : 6) + o + 1}h${big ? 12 : 8}`} stroke="#fff" strokeOpacity={0.35} strokeWidth={0.8} />)}
      <rect x={mx - 5} y={y + 15} width={10} height={8} fill="#c8ced8" stroke={C.stroke} strokeWidth={0.8} />
    </g>
  );
  return (
    <g stroke={C.stroke} strokeWidth={1.1}>
      {[cx - 22, cx, cx + 22].map((mx, i) => motor(mx, i === 1))}
      <path d={`M${x} ${top + 8}Q${cx} ${top - 14} ${x + w} ${top + 8}V${bot - 10}Q${cx} ${bot + 16} ${x} ${bot - 10}z`} fill={S} />
      <rect x={x - 3} y={top + 6} width={w + 6} height={5} rx={1} fill="#d3d8e0" />
      <path d={`M${x + 7} ${top + 14}H${x + w - 7}V${bot - 14}Q${cx} ${bot + 6} ${x + 7} ${bot - 14}z`} fill={SD} />
      <path d={`M${x + 11} ${top + 20}V${bot - 22}M${x + w - 11} ${top + 20}V${bot - 22}`} strokeWidth={2.2} stroke="#e6eaf0" />
      <path d={`M${cx} ${y + 23}V${bot - 6}M${cx - 22} ${y + 23}V${bot - 22}M${cx + 22} ${y + 23}V${bot - 22}`} stroke="#fff" strokeWidth={2.4} />
      <path d={`M${cx - 26} ${bot - 30}Q${cx - 26} ${bot - 8} ${cx} ${bot - 6}Q${cx + 26} ${bot - 8} ${cx + 26} ${bot - 30}`} fill="none" stroke="#fff" strokeWidth={2.4} />
      {[cx - 22, cx + 22].map((sx) => (
        <g key={sx} stroke="#fff" strokeWidth={1.8} fill="none">
          <path d={`M${sx - 9} ${bot - 22}l3 -5 3 5 3 -5 3 5 3 -5 3 5`} />
          <path d={`M${sx - 9} ${bot - 22}h18`} />
        </g>
      ))}
      <rect x={cx - 4} y={bot + 1} width={8} height={7} fill={S} />
    </g>
  );
}

/** PD Mixer(유성 분산 믹서): 상부 크로스헤드, 좌우 기둥, 기어 하우징, 분산기 3축, 트윈 블레이드 용기, 베이스 */
function PDMixer({ x, y }: { x: number; y: number }) {
  const W = 120;
  const blade = (a: number) => `M${x + a} ${y + 88}C${x + a} ${y + 108} ${x + a + 20} ${y + 108} ${x + a + 20} ${y + 122}M${x + a + 20} ${y + 88}C${x + a + 20} ${y + 108} ${x + a} ${y + 108} ${x + a} ${y + 122}`;
  return (
    <g stroke={C.stroke} strokeWidth={1.1}>
      <rect x={x} y={y} width={W} height={24} rx={3} fill="#fff" />
      <text x={x + W / 2} y={y + 16.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.scope} stroke="none">PD Mixer</text>
      {[x + 6, x + W - 20].map((cxp) => (
        <g key={cxp}>
          <rect x={cxp} y={y + 24} width={14} height={112} fill={S} />
          {[40, 70, 100].map((o) => <circle key={o} cx={cxp + 7} cy={y + o} r={1.4} fill={C.stroke} stroke="none" />)}
        </g>
      ))}
      <rect x={x + 26} y={y + 30} width={W - 52} height={34} rx={2} fill={S} />
      <circle cx={x + W / 2} cy={y + 41} r={6} fill="#d3d8e0" />
      <circle cx={x + W / 2} cy={y + 41} r={2} fill={C.stroke} stroke="none" />
      <rect x={x + 26} y={y + 64} width={W - 52} height={4} fill="#d3d8e0" />
      <g fill={SD}>
        <path d={`M${x + 42} ${y + 68}l-6 14h6l6 -14z`} />
        <rect x={x + W / 2 - 3.5} y={y + 68} width={7} height={15} rx={2} />
        <path d={`M${x + W - 42} ${y + 68}l6 14h-6l-6 -14z`} />
      </g>
      <rect x={x + 22} y={y + 84} width={W - 44} height={42} rx={3} fill={SD} />
      <path d={blade(32) + blade(68)} stroke="#fff" strokeWidth={2.6} fill="none" />
      <rect x={x + 18} y={y + 126} width={W - 36} height={6} rx={1} fill="#d3d8e0" />
      <rect x={x - 4} y={y + 136} width={W + 8} height={8} rx={2} fill="#d3d8e0" />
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
              <marker key={c} id={"bp-ah-" + c.slice(1)} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0L10 5L0 10z" fill={c} />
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

          {([[344, 426, 124, 196], [650, 428, 150, 224], [836, 440, 128, 196]] as const).map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx={6} fill={C.scopeFill} stroke={C.scope} strokeWidth={1.3} strokeDasharray="5 4" />
          ))}

          {/* 흐름선 */}
          <Flow pts={[[506, 336], [506, 366], [706, 366], [706, 86], [745, 86], [745, 104]]} color={C.active} />
          {[556, 606, 656].map((x) => <path key={x} d={`M${x} 336V366`} stroke={C.active} strokeWidth={2} />)}
          <Flow pts={[[745, 186], [745, 254]]} color={C.active} />
          <Flow pts={[[745, 338], [745, 456]]} color={C.active} />
          <Flow pts={[[850, 336], [850, 366], [885, 366], [885, 80], [935, 80], [935, 96]]} color={C.conductive} />
          <Flow pts={[[1130, 336], [1130, 366], [1085, 366], [1085, 80], [1035, 80], [1035, 96]]} color={C.conductive} />
          <path d="M935 208V228H1035V208" stroke={C.conductive} strokeWidth={2} fill="none" />
          <Flow pts={[[985, 228], [985, 254]]} color={C.conductive} />
          <Flow pts={[[985, 338], [985, 414], [778, 414], [778, 456]]} color={C.conductive} />
          <Flow pts={[[175, 596], [175, 626], [255, 626], [255, 420], [690, 420], [690, 456]]} color={C.nmp} dash />
          <Flow pts={[[255, 452], [358, 452], [358, 494]]} color={C.nmp} dash />
          <Flow pts={[[300, 316], [300, 474]]} color={C.binder} />
          <Flow pts={[[300, 556], [300, 658], [372, 658]]} color={C.binder} />
          <Flow pts={[[416, 590], [416, 612], [520, 612], [520, 438], [560, 438], [560, 450]]} color={C.binder} />
          <Flow pts={[[560, 560], [560, 576], [632, 576], [632, 488], [652, 488]]} color={C.binder} />
          <Flow pts={[[398, 590], [398, 638]]} color={C.recirc} />
          <Flow pts={[[444, 658], [458, 658], [458, 470], [452, 470], [452, 494]]} color={C.recirc} />
          <Flow pts={[[560, 708], [560, 716], [642, 716], [642, 512], [652, 512]]} color={C.cnt} />
          <Flow pts={[[790, 560], [818, 560], [818, 434], [900, 434], [900, 462]]} color={C.slurry} />
          <Flow pts={[[900, 590], [900, 642], [1000, 642], [1000, 446], [1080, 446], [1080, 466]]} color={C.slurry} />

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
          <Label x={406} y={446} t="Binder Mixer" size={12.5} weight={700} color={C.scope} />
          <BinderMixer cx={406} y={460} />
          <SoluMix x={374} y={645} />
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
