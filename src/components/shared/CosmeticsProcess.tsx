/**
 * 화장품 원료 생산 공정도 (2026-11-30, 이차전지 공정도 v4와 같은 스타일)
 * 원본: public/img/business/hd/cosmo-flow.jpg (= 261012 홈페이지용/BUSINESS/화장품/화장품 모식도(자외선 차단제-홈페이지용).ai)
 * 좌표는 원본 이미지(1358×1834) 기준. 설비·층·연결·흐름 방향은 원본 그대로, 스타일만 JP CI로 정리.
 * 강조 상자 = 원본 파란 상자 위치 그대로(5F 좌측 40ton은 원본에서도 연한 색 → 연한 상자로 구분 유지).
 */

const C = {
  ink: "#0f1222",
  muted: "#5d6372",
  floor: "#2f343b",
  stroke: "#8f97a5",
  scopeFill: "#eaf1fa",
  scope: "#2b6cb2",
  motor: "#2b2f84",
  liquid: "#d6e5f6",
  product: "#cfe9e1",
  solvent: "#2b2f84", // 원본 빨강(용제투입)
  transfer: "#2b6cb2", // 원본 주황(반응기 간 이송)
  vapor: "#2ba8e0", // 원본 연보라(응축기·수기 라인)
  pump: "#1f9e83", // 원본 초록(FRP·펌프 라인)
  feed: "#8b90a0", // 원본 회색 가는 선(원료투입)
};
const FLOW = [C.solvent, C.transfer, C.vapor, C.pump, C.feed];
const S = "url(#cp-steel)", SD = "url(#cp-steelDark)", M = "url(#cp-motor)";

type P = [number, number][];
const d = (pts: P, r = 9) => {
  let out = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i];
    if (i === pts.length - 1) { out += `L${x} ${y}`; break; }
    const [px, py] = pts[i - 1], [nx, ny] = pts[i + 1];
    const l1 = Math.hypot(x - px, y - py), l2 = Math.hypot(nx - x, ny - y), k = Math.min(r, l1 / 2, l2 / 2);
    out += `L${x - ((x - px) / l1) * k} ${y - ((y - py) / l1) * k}Q${x} ${y} ${x + ((nx - x) / l2) * k} ${y + ((ny - y) / l2) * k}`;
  }
  return out;
};
function Flow({ pts, color, thin, arrow = true }: { pts: P; color: string; thin?: boolean; arrow?: boolean }) {
  return <path d={d(pts)} fill="none" stroke={color} strokeWidth={thin ? 1.6 : 2.6} strokeLinecap="round" strokeLinejoin="round" markerEnd={arrow ? `url(#cp-ah-${color.slice(1)})` : undefined} />;
}

type R = { cx: number; y0: number; w: number; h: number };
const DOME = 0.17; // 경판 높이 = 폭 × DOME
/** 경판 위 x 지점의 노즐 끝 y */
const top = (r: R, x: number) => {
  const t = (x - r.cx) / (r.w / 2);
  return r.y0 - r.w * DOME * (1 - t * t) - 9;
};

function Label({ x, y, t, anchor = "middle", size = 21, weight = 500, color = C.muted }: { x: number; y: number; t: string; anchor?: "start" | "middle" | "end"; size?: number; weight?: number; color?: string }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} stroke="#fff" strokeWidth={6} strokeLinejoin="round" paintOrder="stroke">
      {t.split("\n").map((s, i) => (
        <tspan key={i} x={x} dy={i ? size + 3 : 0}>{s}</tspan>
      ))}
    </text>
  );
}

/** 상부 경판·노즐·모터 공통 */
function Head({ r, nozzles }: { r: R; nozzles: number[] }) {
  const dh = r.w * DOME, mw = r.w * 0.27;
  return (
    <g>
      <rect x={r.cx - mw / 2} y={r.y0 - dh - 54} width={mw} height={46} rx={3} fill={M} stroke="none" />
      {[10, 18, 26, 34].map((o) => <path key={o} d={`M${r.cx - mw / 2 + 5} ${r.y0 - dh - 54 + o}h${mw - 10}`} stroke="#fff" strokeOpacity={0.3} strokeWidth={1} />)}
      <rect x={r.cx - mw * 0.32} y={r.y0 - dh - 10} width={mw * 0.64} height={10} fill="#d3d8e0" />
      {nozzles.map((x) => {
        const ty = top(r, x);
        return <rect key={x} x={x - 6} y={ty} width={12} height={r.y0 - ty} fill={S} />;
      })}
      <path d={`M${r.cx - r.w / 2} ${r.y0}Q${r.cx} ${r.y0 - dh * 2} ${r.cx + r.w / 2} ${r.y0}z`} fill={S} />
      <rect x={r.cx - r.w / 2 - 4} y={r.y0 - 3} width={r.w + 8} height={7} rx={1.5} fill="#d3d8e0" />
    </g>
  );
}

/** 글라스라인드 반응기: 재킷, 내통, 액면, 축 + 2단 임펠러, 지지 러그, 하부 배출 */
function Reactor({ r, nozzles, lugY }: { r: R; nozzles: number[]; lugY?: number }) {
  const x = r.cx - r.w / 2, bot = r.y0 + r.h, ly = lugY ?? r.y0 + 52;
  return (
    <g stroke={C.stroke} strokeWidth={1.3}>
      {[-1, 1].map((s) => <path key={s} d={`M${r.cx + s * (r.w / 2 + 8)} ${ly - 18}l${s * 18} 6v18h${-s * 18}z`} fill="#c8ced8" />)}
      <path d={`M${x - 8} ${r.y0 + 4}V${bot - 34}Q${r.cx} ${bot + 22} ${x + r.w + 8} ${bot - 34}V${r.y0 + 4}z`} fill={S} />
      <path d={`M${x + 4} ${r.y0 + 4}V${bot - 38}Q${r.cx} ${bot + 4} ${x + r.w - 4} ${bot - 38}V${r.y0 + 4}z`} fill="#fbfcfd" />
      <path d={`M${x + 4} ${r.y0 + r.h * 0.26}H${x + r.w - 4}V${bot - 38}Q${r.cx} ${bot + 4} ${x + 4} ${bot - 38}z`} fill={C.liquid} stroke="none" />
      <path d={`M${r.cx} ${r.y0 - r.w * DOME - 8}V${bot - 26}`} stroke="#9aa2af" strokeWidth={4} />
      {[0.38, 0.8].map((k) => {
        const yy = r.y0 + r.h * k;
        return (
          <g key={k}>
            <rect x={x + 16} y={yy - 3.5} width={r.w - 32} height={7} rx={2} fill="#c8ced8" />
            <rect x={r.cx - 7} y={yy - 7} width={14} height={14} rx={2} fill="#eef1f5" />
            <path d={`M${r.cx - 4} ${yy + 4}l8 -8`} />
          </g>
        );
      })}
      <rect x={r.cx - 7} y={bot + 4} width={14} height={14} fill={S} />
      <Head r={r} nozzles={nozzles} />
    </g>
  );
}

/** 필터 반응기: 원추 하부 + 여과층, 리본 교반기, 측면 여과액 노즐 */
function FilterReactor({ r, nozzles, side }: { r: R; nozzles: number[]; side: 1 | -1 }) {
  const x = r.cx - r.w / 2, cyl = r.y0 + r.h * 0.58, tip = r.y0 + r.h;
  return (
    <g stroke={C.stroke} strokeWidth={1.3}>
      {[-1, 1].map((s) => <path key={s} d={`M${r.cx + s * (r.w / 2 + 8)} ${r.y0 + 34}l${s * 18} 6v18h${-s * 18}z`} fill="#c8ced8" />)}
      <path d={`M${x - 8} ${r.y0 + 4}H${x + r.w + 8}V${cyl}L${r.cx + 12} ${tip - 8}h-24L${x - 8} ${cyl}z`} fill={S} />
      <path d={`M${x + 4} ${r.y0 + 4}H${x + r.w - 4}V${cyl - 4}L${r.cx + 8} ${tip - 16}h-16L${x + 4} ${cyl - 4}z`} fill="#fbfcfd" />
      <path d={`M${x + 4} ${r.y0 + r.h * 0.2}H${x + r.w - 4}V${cyl - 4}L${r.cx + 8} ${tip - 16}h-16L${x + 4} ${cyl - 4}z`} fill={C.liquid} stroke="none" />
      {/* 여과층 */}
      <path d={`M${x + 4} ${cyl - 8}Q${r.cx} ${cyl + 26} ${x + r.w - 4} ${cyl - 8}`} fill="none" stroke="#7fa79a" strokeWidth={5} />
      <path d={`M${x + 4} ${cyl - 2}Q${r.cx} ${cyl + 32} ${x + r.w - 4} ${cyl - 2}`} fill="none" stroke={C.vapor} strokeWidth={1.4} />
      <path d={`M${r.cx} ${r.y0 - r.w * DOME - 8}V${tip - 20}`} stroke="#9aa2af" strokeWidth={4} />
      <rect x={x + 18} y={r.y0 + r.h * 0.26 - 3.5} width={r.w - 36} height={7} rx={2} fill="#c8ced8" />
      {/* 리본 교반기 */}
      <path d={`M${x + 14} ${cyl - 18}C${x + 30} ${cyl - 48} ${x + r.w - 30} ${cyl - 48} ${x + r.w - 14} ${cyl - 18}M${x + 20} ${cyl - 34}C${x + 40} ${cyl - 62} ${x + r.w - 40} ${cyl - 62} ${x + r.w - 20} ${cyl - 34}`} fill="none" stroke="#9aa2af" strokeWidth={3} />
      <rect x={r.cx + side * (r.w * 0.3) - 7} y={cyl + 6} width={14} height={14} fill={S} transform={`rotate(${side * -35} ${r.cx + side * r.w * 0.3} ${cyl + 13})`} />
      <rect x={r.cx - 8} y={tip - 8} width={16} height={12} fill={S} />
      <Head r={r} nozzles={nozzles} />
    </g>
  );
}

/** 필터 드라이어: 대형 모터, 용기 + 블레이드·여과판, 측면 배출, 다리·캐스터 */
function FilterDryer({ r }: { r: R }) {
  const x = r.cx - r.w / 2, bot = r.y0 + r.h;
  return (
    <g stroke={C.stroke} strokeWidth={1.3}>
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M${r.cx + s * (r.w / 2 + 14)} ${r.y0 + 10}V${bot + 80}`} strokeWidth={9} stroke="#c8ced8" />
          <path d={`M${r.cx + s * (r.w / 2 + 22)} ${bot + 70}l${s * 6} 32h${-s * 14}z`} fill="#c8ced8" />
        </g>
      ))}
      {[-24, 24].map((o) => <circle key={o} cx={r.cx + o} cy={bot + 62} r={5} fill="#d3d8e0" />)}
      <path d={`M${r.cx + r.w / 2} ${r.y0 + r.h * 0.7}h46`} strokeWidth={9} stroke="#c8ced8" />
      <rect x={r.cx + r.w / 2 + 2} y={r.y0 + r.h * 0.7 - 13} width={16} height={26} rx={3} fill={S} />
      <rect x={x} y={r.y0 + 4} width={r.w} height={r.h} rx={6} fill={S} />
      <rect x={x + 8} y={r.y0 + 10} width={r.w - 16} height={r.h * 0.62} fill="#fbfcfd" />
      <rect x={x + 8} y={r.y0 + r.h * 0.6} width={r.w - 16} height={14} fill={C.product} />
      <path d={`M${x + 8} ${r.y0 + r.h * 0.72}H${x + r.w - 8}`} stroke={C.vapor} strokeWidth={2} />
      <path d={`M${r.cx} ${r.y0 - 60}V${r.y0 + r.h * 0.58}`} stroke="#9aa2af" strokeWidth={4} />
      <path d={`M${x + 14} ${r.y0 + r.h * 0.58}L${r.cx} ${r.y0 + r.h * 0.52}L${x + r.w - 14} ${r.y0 + r.h * 0.58}`} fill="none" stroke="#9aa2af" strokeWidth={3} />
      <rect x={r.cx - 6} y={bot + 4} width={12} height={14} fill={S} />
      <rect x={r.cx - 30} y={r.y0 - 86} width={60} height={70} rx={4} fill={M} stroke="none" />
      {[14, 26, 38, 50].map((o) => <path key={o} d={`M${r.cx - 24} ${r.y0 - 86 + o}h48`} stroke="#fff" strokeOpacity={0.3} />)}
      <rect x={r.cx - 18} y={r.y0 - 16} width={36} height={20} fill="#d3d8e0" />
      <rect x={x - 4} y={r.y0 - 2} width={r.w + 8} height={8} rx={2} fill="#d3d8e0" />
    </g>
  );
}

/** 응축기: 쉘 + 세로 튜브 */
function Condenser({ x, y, w = 58, h = 60 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g stroke={C.stroke} strokeWidth={1.3}>
      <rect x={x} y={y} width={w} height={h} rx={4} fill={S} />
      {[0.2, 0.4, 0.6, 0.8].map((k) => <path key={k} d={`M${x + w * k} ${y + 6}V${y + h - 6}`} stroke={C.vapor} strokeOpacity={0.7} strokeWidth={1.6} />)}
      <rect x={x - 3} y={y + 4} width={w + 6} height={5} fill="#d3d8e0" />
      <rect x={x - 3} y={y + h - 9} width={w + 6} height={5} fill="#d3d8e0" />
    </g>
  );
}

/** 수기 탱크(가로형 캡슐) */
function Receiver({ cx, y, t, w = 96, h = 58 }: { cx: number; y: number; t: string; w?: number; h?: number }) {
  const x = cx - w / 2;
  return (
    <g stroke={C.stroke} strokeWidth={1.3}>
      <rect x={cx - 6} y={y - 10} width={12} height={12} fill={S} />
      <rect x={x} y={y} width={w} height={h} rx={h / 2.4} fill={S} />
      <path d={`M${x + 2} ${y + h * 0.62}H${x + w - 2}V${y + h - h / 2.4}Q${x + w - 2} ${y + h - 1} ${x + w - h / 2.4} ${y + h - 1}H${x + h / 2.4}Q${x + 2} ${y + h - 1} ${x + 2} ${y + h - h / 2.4}z`} fill={C.liquid} stroke="none" />
      <text x={cx} y={y + 19} textAnchor="middle" fontSize={15.5} fontWeight={600} fill={C.ink} stroke="none">
        {t.split("\n").map((s, i) => <tspan key={i} x={cx} dy={i ? 16 : 0}>{s}</tspan>)}
      </text>
    </g>
  );
}

/** 입식 수기 탱크(1F 20ton, 스탠드) */
function VReceiver({ cx, y, w = 92, h = 182 }: { cx: number; y: number; w?: number; h?: number }) {
  const x = cx - w / 2, bot = y + h;
  return (
    <g stroke={C.stroke} strokeWidth={1.3}>
      {[-1, 1].map((s) => <path key={s} d={`M${cx + s * (w / 2 - 6)} ${y + h * 0.48}Q${cx + s * (w / 2 + 12)} ${y + h * 0.48} ${cx + s * (w / 2 + 12)} ${y + h * 0.62}V${bot + 62}`} fill="none" strokeWidth={9} stroke="#c8ced8" />)}
      <rect x={cx - 6} y={y - 12} width={12} height={14} fill={S} />
      <path d={`M${x} ${y + 26}Q${cx} ${y - 20} ${x + w} ${y + 26}V${bot - 22}Q${cx} ${bot + 20} ${x} ${bot - 22}z`} fill={S} />
      <path d={`M${x + 3} ${y + h * 0.56}H${x + w - 3}V${bot - 22}Q${cx} ${bot + 17} ${x + 3} ${bot - 22}z`} fill={C.product} stroke="none" />
      <rect x={cx - 6} y={bot - 2} width={12} height={12} fill={S} />
      <text x={cx} y={y + 66} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.ink} stroke="none">
        <tspan x={cx}>20ton</tspan><tspan x={cx} dy={19}>Receiver</tspan><tspan x={cx} dy={19}>Tank</tspan>
      </text>
    </g>
  );
}

/** 펌프: 모터 + 케이싱 + 베이스·바퀴 */
function Pump({ cx, y }: { cx: number; y: number }) {
  return (
    <g stroke={C.stroke} strokeWidth={1.3}>
      <rect x={cx - 26} y={y + 12} width={52} height={36} rx={14} fill={S} />
      <path d={`M${cx - 18} ${y + 14}Q${cx} ${y - 4} ${cx + 18} ${y + 14}z`} fill={M} stroke="none" />
      <rect x={cx - 30} y={y + 48} width={60} height={10} rx={2} fill="#d3d8e0" />
      {[-20, 20].map((o) => <circle key={o} cx={cx + o} cy={y + 64} r={5} fill="#d3d8e0" />)}
    </g>
  );
}

// ── 설비 위치(원본 좌표)
const R5L: R = { cx: 348, y0: 192, w: 172, h: 248 };
const R5R: R = { cx: 1020, y0: 192, w: 172, h: 248 };
const R4L: R = { cx: 388, y0: 598, w: 148, h: 232 };
const R4R: R = { cx: 990, y0: 598, w: 148, h: 232 };
const R3L: R = { cx: 355, y0: 952, w: 146, h: 212 };
const R3R: R = { cx: 1028, y0: 952, w: 146, h: 212 };
const R2: R = { cx: 390, y0: 1330, w: 146, h: 192 };
const R2B: R = { cx: 1105, y0: 1316, w: 152, h: 210 };
const FD: R = { cx: 590, y0: 1594, w: 104, h: 112 };

const LEGEND: [string, string][] = [
  ["용제투입", C.solvent],
  ["반응기 간 이송", C.transfer],
  ["응축기 · Receiver Tank", C.vapor],
  ["FRP TANK · PUMP", C.pump],
  ["원료투입", C.feed],
];

export default function CosmeticsProcess() {
  const fy = { "5F": 262, "4F": 668, "3F": 1018, "2F": 1384, "1F": 1802 } as const;
  return (
    <figure className="mx-auto max-w-[760px]">
      <svg viewBox="0 0 1358 1840" className="block w-full" role="img" aria-label="화장품 원료 생산 공정도: 5층 40ton 반응기에서 4층 30ton 반응기, 3층 필터 반응기, 2층 20ton 반응기를 거쳐 1층 필터 드라이어와 수기 탱크로 이송" style={{ fontFamily: "inherit" }}>
        <defs>
          {FLOW.map((c) => (
            <marker key={c} id={"cp-ah-" + c.slice(1)} viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="17" markerHeight="17" orient="auto-start-reverse">
              <path d="M1 1.2L9.2 5L1 8.8L2.6 5z" fill={c} />
            </marker>
          ))}
          <linearGradient id="cp-steel" x1="0" x2="1">
            <stop offset="0" stopColor="#dfe3e9" /><stop offset=".35" stopColor="#fbfcfd" /><stop offset=".7" stopColor="#eef1f4" /><stop offset="1" stopColor="#cdd3dc" />
          </linearGradient>
          <linearGradient id="cp-steelDark" x1="0" x2="1">
            <stop offset="0" stopColor="#9aa3b1" /><stop offset=".45" stopColor="#cdd3dc" /><stop offset="1" stopColor="#8f98a7" />
          </linearGradient>
          <linearGradient id="cp-motor" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#3a3f9e" /><stop offset="1" stopColor="#22266b" />
          </linearGradient>
        </defs>

        {/* 강조 상자(원본 위치) */}
        <rect x={226} y={112} width={250} height={350} rx={8} fill="#f3f7fc" stroke={C.scope} strokeOpacity={0.45} strokeWidth={1.6} strokeDasharray="7 6" />
        {([[246, 870, 216, 314], [292, 1256, 196, 276], [502, 1490, 178, 308]] as const).map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx={8} fill={C.scopeFill} stroke={C.scope} strokeWidth={1.6} strokeDasharray="7 6" />
        ))}

        {/* 층 */}
        {(Object.entries(fy) as [string, number][]).map(([f, y]) => (
          <g key={f}>
            <path d={`M30 ${y}H1318`} stroke={C.floor} strokeWidth={2} />
            <text x={44} y={y - 16} fontSize={38} fontWeight={600} fill={C.floor}>{f}</text>
          </g>
        ))}

        {/* ── 흐름선 */}
        {/* 용제투입 */}
        <Label x={685} y={104} t="용제투입" color={C.ink} weight={600} />
        <path d="M685 116V142" stroke={C.solvent} strokeWidth={2.6} />
        <Flow pts={[[685, 142], [390, 142], [390, top(R5L, 390) - 2]]} color={C.solvent} />
        <Flow pts={[[685, 142], [978, 142], [978, top(R5R, 978) - 2]]} color={C.solvent} />
        {/* 5F 응축·FRP */}
        <Flow pts={[[306, top(R5L, 306)], [306, 66], [286, 66]]} color={C.vapor} />
        <Flow pts={[[202, 120], [202, 182]]} color={C.vapor} />
        <Flow pts={[[232, 138], [296, 138]]} color={C.vapor} thin />
        <Flow pts={[[286, top(R5L, 286)], [286, 158], [162, 158]]} color={C.pump} />
        <Label x={146} y={166} t="FRP TANK" anchor="end" color={C.ink} />
        <Flow pts={[[1062, top(R5R, 1062)], [1062, 66], [1084, 66]]} color={C.vapor} />
        <Flow pts={[[1168, 120], [1168, 182]]} color={C.vapor} />
        <Flow pts={[[1138, 138], [1066, 138]]} color={C.vapor} thin />
        <Flow pts={[[1082, top(R5R, 1082)], [1082, 158], [1206, 158]]} color={C.pump} />
        <Label x={1222} y={166} t="FRP TANK" anchor="start" color={C.ink} />
        {/* 5F → 4F */}
        <path d={d([[348, 460], [348, 474], [1020, 474], [1020, 460]])} fill="none" stroke={C.transfer} strokeWidth={2.6} />
        <Flow pts={[[350, 474], [350, top(R4L, 350) - 2]]} color={C.transfer} />
        <Flow pts={[[1020, 474], [1020, top(R4R, 1020) - 2]]} color={C.transfer} />
        {/* 4F 응축 */}
        <Flow pts={[[426, top(R4L, 426)], [426, 492], [446, 492]]} color={C.vapor} />
        <Flow pts={[[508, 534], [530, 534], [530, 594]]} color={C.vapor} />
        <Flow pts={[[524, 552], [434, 552]]} color={C.vapor} thin />
        <Flow pts={[[950, top(R4R, 950)], [950, 492], [932, 492]]} color={C.vapor} />
        <Flow pts={[[870, 534], [848, 534], [848, 594]]} color={C.vapor} />
        <Flow pts={[[856, 552], [944, 552]]} color={C.vapor} thin />
        {/* 원료투입 */}
        <Label x={252} y={556} t="원료투입" anchor="end" color={C.ink} />
        <Flow pts={[[262, 549], [328, 549], [328, top(R4L, 328) - 2]]} color={C.feed} thin />
        <Label x={1118} y={548} t="원료투입" anchor="start" color={C.ink} />
        <Flow pts={[[1108, 541], [1040, 541], [1040, top(R4R, 1040) - 2]]} color={C.feed} thin />
        {/* 펌프 복귀 */}
        <Flow pts={[[1262, 1728], [1262, 566], [446, 566], [446, top(R4L, 446) - 2]]} color={C.pump} />
        <Flow pts={[[985, 1728], [985, 1236], [1248, 1236], [1248, 580], [1058, 580], [1058, top(R4R, 1058) - 2]]} color={C.pump} />
        {/* 4F → 3F */}
        <path d={d([[388, 848], [388, 842], [990, 842], [990, 848]])} fill="none" stroke={C.transfer} strokeWidth={2.6} />
        <path d="M388 836V842M990 836V842" stroke={C.transfer} strokeWidth={2.6} />
        <Flow pts={[[388, 842], [388, top(R3L, 388) - 2]]} color={C.transfer} />
        <Flow pts={[[990, 842], [990, top(R3R, 990) - 2]]} color={C.transfer} />
        {/* 3F 응축·여과액 → 2F 10ton */}
        <Flow pts={[[414, top(R3L, 414)], [414, 858], [482, 858]]} color={C.vapor} />
        <Flow pts={[[545, 904], [566, 904], [566, 926], [705, 926], [705, 1304]]} color={C.vapor} />
        <Flow pts={[[420, 1150], [698, 1150]]} color={C.vapor} thin />
        <Flow pts={[[970, top(R3R, 970)], [970, 862], [952, 862]]} color={C.vapor} />
        <Flow pts={[[890, 906], [858, 906], [858, 1304]]} color={C.vapor} />
        <Flow pts={[[960, 1150], [866, 1150]]} color={C.vapor} thin />
        <Label x={232} y={912} t={"추가원료\n투입"} anchor="end" color={C.ink} />
        <Flow pts={[[240, 920], [304, 920], [304, top(R3L, 304) - 2]]} color={C.feed} thin />
        <Label x={1124} y={912} t={"추가원료\n투입"} anchor="start" color={C.ink} />
        <Flow pts={[[1116, 920], [1080, 920], [1080, top(R3R, 1080) - 2]]} color={C.feed} thin />
        {/* 3F → 2F */}
        <path d={d([[355, 1170], [355, 1190], [1028, 1190], [1028, 1170]])} fill="none" stroke={C.transfer} strokeWidth={2.6} />
        <Flow pts={[[355, 1190], [355, top(R2, 355) - 2]]} color={C.transfer} />
        {/* 2F 응축·폐액 */}
        <Flow pts={[[446, top(R2, 446)], [446, 1216], [488, 1216]]} color={C.vapor} />
        <Flow pts={[[552, 1260], [610, 1260], [610, 1304]]} color={C.vapor} />
        <Flow pts={[[566, 1300], [452, 1300]]} color={C.vapor} thin />
        <Flow pts={[[757, 1372], [757, 1466], [902, 1466]]} color={C.vapor} />
        <Flow pts={[[860, 1372], [860, 1460]]} color={C.vapor} thin />
        <Label x={912} y={1474} t="폐액처리" anchor="start" color={C.ink} />
        {/* 2F → 1F */}
        <Flow pts={[[390, 1540], [390, 1556], [553, 1556], [553, 1504]]} color={C.transfer} arrow={false} />
        <Flow pts={[[590, 1724], [590, 1760], [750, 1760], [750, 1538], [840, 1538], [840, 1548]]} color={C.pump} />
        <Flow pts={[[880, 1744], [880, 1752], [956, 1752]]} color={C.pump} />
        <Flow pts={[[1105, 1544], [1105, 1752], [1232, 1752]]} color={C.pump} />

        {/* ── 설비 */}
        <Condenser x={222} y={60} /><Condenser x={1086} y={60} />
        <Receiver cx={173} y={190} t={"5ton\nReceiver\nTank"} /><Receiver cx={1195} y={190} t={"5ton\nReceiver\nTank"} />
        <Reactor r={R5L} nozzles={[286, 306, 390]} lugY={244} />
        <Reactor r={R5R} nozzles={[978, 1062, 1082]} lugY={244} />
        <Label x={222} y={326} t={"40ton\nGlass Lined\nReactor"} anchor="end" color={C.ink} />
        <Label x={916} y={326} t={"40ton\nGlass Lined\nReactor"} anchor="end" color={C.ink} />

        <Condenser x={448} y={484} /><Condenser x={872} y={484} />
        <Receiver cx={558} y={600} t={"20ton\nReceiver\nTank"} /><Receiver cx={822} y={600} t={"20ton\nReceiver\nTank"} />
        <Reactor r={R4L} nozzles={[328, 350, 426, 446]} lugY={650} />
        <Reactor r={R4R} nozzles={[950, 1020, 1040, 1058]} lugY={650} />
        <Label x={292} y={728} t={"30ton\nGlass Lined\nReactor"} anchor="end" color={C.ink} />
        <Label x={893} y={728} t={"30ton\nGlass Lined\nReactor"} anchor="end" color={C.ink} />

        <Condenser x={484} y={852} /><Condenser x={892} y={856} />
        <FilterReactor r={R3L} nozzles={[304, 388, 414]} side={1} />
        <FilterReactor r={R3R} nozzles={[970, 990, 1080]} side={-1} />
        <Label x={238} y={1050} t={"20ton\nFilter\nReactor"} anchor="end" color={C.ink} />
        <Label x={1118} y={1050} t={"20ton\nFilter\nReactor"} anchor="start" color={C.ink} />

        <Condenser x={490} y={1210} />
        <Receiver cx={585} y={1312} t={"3ton\nReceiver\nTank"} /><Receiver cx={735} y={1312} t={"10ton\nReceiver\nTank"} /><Receiver cx={887} y={1312} t={"10ton\nReceiver\nTank"} />
        <Reactor r={R2} nozzles={[355, 446]} lugY={1382} />
        <Reactor r={R2B} nozzles={[1060, 1150]} lugY={1370} />
        <Label x={284} y={1430} t={"20ton\nReactor"} anchor="end" color={C.ink} />
        <Label x={1166} y={1546} t={"30ton\nReactor"} anchor="start" color={C.ink} />

        <FilterDryer r={FD} />
        <Flow pts={[[553, 1504], [553, top({ cx: 590, y0: 1594, w: 104, h: 0 }, 553) + 10]]} color={C.transfer} />
        <Label x={474} y={1680} t={"20ton\nFilter Dryer"} anchor="end" color={C.ink} />
        <VReceiver cx={880} y={1556} />
        <Pump cx={985} y={1720} /><Pump cx={1262} y={1720} />
        <Label x={1018} y={1784} t="PUMP" anchor="start" size={17} color={C.ink} />
        <Label x={1294} y={1784} t="PUMP" anchor="start" size={17} color={C.ink} />
      </svg>
      <figcaption className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-muted">
        {LEGEND.map(([t, c]) => (
          <span key={t} className="inline-flex items-center gap-2">
            <svg width="22" height="8" aria-hidden><path d="M1 4H21" stroke={c} strokeWidth={2} /></svg>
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
