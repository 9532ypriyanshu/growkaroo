import { useEffect, useId, useState, type CSSProperties, type PointerEvent } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, ChartColumn, ChartSpline, IndianRupee, MousePointerClick, Percent, Table2, UsersRound } from 'lucide-react';
import { compact, count, dateLabel, formatMetric, metricValue, percent, stages, type Metric, type Report, type Totals, type View } from '../lib/growth';

const metrics = [
  { key: 'visits', title: 'Total visits', chart: 'Visits', icon: UsersRound, color: '#3692ff' },
  { key: 'leads', title: 'Leads generated', chart: 'Leads', icon: MousePointerClick, color: '#29c7a6' },
  { key: 'rate', title: 'Conversion rate', chart: 'Conversion rate', icon: Percent, color: '#87c5ff' },
  { key: 'revenue', title: 'Revenue', chart: 'Revenue', icon: IndianRupee, color: '#48dbbb' },
] as const;

export function AnimatedValue({ value, metric = 'visits', visible }: { value: number; metric?: Metric; visible: boolean }) {
  const reduce = useReducedMotion();
  const number = useMotionValue(reduce ? value : 0);
  const text = useTransform(number, n => n >= 1e7 ? `${metric === 'revenue' ? '₹' : ''}${compact(n)}` : formatMetric(n, metric));
  useEffect(() => {
    if (!visible) return;
    const animation = animate(number, value, { duration: reduce ? 0 : number.get() === 0 ? .85 : .38, ease: [0.18, .8, .25, 1] });
    return () => animation.stop();
  }, [value, visible, number, reduce]);
  return <motion.span>{text}</motion.span>;
}

// Cubic segments use the actual daily points as anchors, without overshooting their extrema.
function curve(ys: number[], width: number) {
  const step = width / (ys.length - 1);
  return ys.reduce((path, y, i) => {
    if (!i) return `M0 ${y}`;
    return path + ` C${(i - .56) * step} ${ys[i - 1]} ${(i - .44) * step} ${y} ${i * step} ${y}`;
  }, '');
}

function Spark({ values }: { values: number[] }) {
  const id = useId();
  const range = values.slice(-18);
  const lo = Math.min(...range), hi = Math.max(...range);
  const line = curve(range.map(n => 34 - (n - lo) * 30 / (hi - lo || 1)), 110);
  return <svg className="gd-spark" viewBox="0 0 110 45" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop stopColor="currentColor" stopOpacity=".36"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></linearGradient></defs>
    <path d={`${line} L110 45 H0 Z`} fill={`url(#${id})`} />
    <path d={line} fill="none" vectorEffect="non-scaling-stroke" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>;
}

type ChartsProps = { report: Report; selected: Metric; view: View };
export function Metrics({ report, selected, view, change, visible }: ChartsProps & { change: (m: Metric) => void; visible: boolean }) {
  return <div className="gd-metrics" role="group" aria-label="Select a metric to chart">
    {metrics.map(({ key, title, icon: Symbol, color, chart }) => {
      const value = metricValue(report.totals, key);
      const prior = metricValue(report.prior, key);
      const diff = percent(value - prior, prior);
      const days = report.current.length;
      const label = key === 'visits' && view !== 'Overview' ? `${view} visits` : title;
      const display = formatMetric(value, key);
      return <button key={key} className="gd-card gd-metric" style={{ '--accent': color } as CSSProperties} aria-pressed={selected === key} aria-label={`${label}: ${display}. Show ${chart.toLowerCase()} trend`} onClick={() => change(key)}>
        <span className="gd-metric-label"><i><Symbol size={16}/></i>{label}</span>
        <strong className={display.length > 10 ? 'gd-long' : ''} title={display}>
          <AnimatedValue metric={key} value={value} visible={visible}/>
        </strong>
        <span className="gd-change" title={`Previous ${days} days: ${formatMetric(prior, key)}`}>
          {prior ? <><b className={diff < 0 ? 'gd-negative' : ''}>{diff < 0 ? <ArrowDownRight/> : <ArrowUpRight/>}{Math.abs(diff).toFixed(1)}%</b><span>vs prev. {days}d</span></> : 'No prior data'}
        </span>
        <Spark key={`${view}-${days}`} values={report.current.map(d => metricValue(d, key))} />
      </button>;
    })}
  </div>;
}

function axisCeiling(max: number) {
  if (max <= 0) return 4;
  const order = 10 ** Math.floor(Math.log10(max / 4));
  return Math.ceil(max / order / 2) * order * 2;
}
function axisText(n: number, metric: Metric) {
  const tick = n < 1000 ? Number(n.toPrecision(3)) : n < 10000 ? `${Number((n / 1000).toFixed(2))}K` : compact(n);
  return `${metric === 'revenue' ? '₹' : ''}${tick}${metric === 'rate' ? '%' : ''}`;
}

export function PerformanceChart({ report, selected, view, details }: ChartsProps & { details: () => void }) {
  const [bar, setBar] = useState(false);
  const [compare, setCompare] = useState(true);
  const [cursor, setCursor] = useState<number | null>(null);
  const id = useId();
  const values = report.current.map(row => metricValue(row, selected));
  const older = report.previous.map(row => metricValue(row, selected));
  const max = axisCeiling(Math.max(...values, ...(compare ? older : [])));
  const y = (v: number) => 200 - v / max * 200;
  const line = curve(values.map(y), 800);
  const days = values.length;
  const x = (index: number) => bar ? (index + .5) * 100 / days : index * 100 / (days - 1);
  const mark = Math.min(cursor ?? days - 1, days - 1);
  const label = metrics.find(m => m.key === selected)!.chart;
  const pointLabel = (i: number) => `${dateLabel(report.current[i].day)}: ${formatMetric(values[i], selected)}`;
  const locate = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const u = (event.clientX - rect.left) / rect.width;
    setCursor(Math.max(0, Math.min(days - 1, bar ? Math.floor(u * days) : Math.round(u * (days - 1)))));
  };
  return <section className="gd-card gd-trend">
    <div className="gd-panel-head">
      <h3>{label} over time</h3>
      <div className="gd-view-tools">
        <button className="gd-icon" title="Area chart" aria-label="Area chart" aria-pressed={!bar} onClick={() => setBar(false)}><ChartSpline/></button>
        <button className="gd-icon" title="Bar chart" aria-label="Bar chart" aria-pressed={bar} onClick={() => setBar(true)}><ChartColumn/></button>
        <button className="gd-icon" title="Daily data table" aria-label="Daily data table" onClick={details}><Table2/></button>
      </div>
    </div>
    <div className="gd-legend">
      <span><i/>{dateLabel(report.start)} – {dateLabel(report.end)}</span>
      <button aria-label="Compare with previous period" aria-pressed={compare} title={`${compare ? 'Hide' : 'Show'} ${dateLabel(report.start - days)} – ${dateLabel(report.start - 1)}`} onClick={() => setCompare(!compare)}><i/>Previous period</button>
    </div>
    <div className="gd-chart" style={{ '--axis': selected === 'revenue' ? '53px' : '39px' } as CSSProperties}>
      <div className="gd-plot" tabIndex={0} role="slider" aria-label={`Inspect daily ${label.toLowerCase()}`} aria-valuemin={1} aria-valuemax={days} aria-valuenow={mark + 1} aria-valuetext={pointLabel(mark)}
        onPointerMove={locate} onPointerDown={locate} onPointerLeave={e => { if (e.pointerType !== 'touch') setCursor(null); }}
        onBlur={() => setCursor(null)} onKeyDown={e => {
          if (e.key === 'Escape') return setCursor(null);
          const positions: Record<string, number> = { ArrowLeft: mark - 1, ArrowRight: mark + 1, Home: 0, End: days - 1 };
          if (e.key in positions) { e.preventDefault(); setCursor(Math.max(0, Math.min(days - 1, positions[e.key]))); }
        }}>
        {[0, 1, 2, 3, 4].map(tick => <span key={tick} className="gd-axis-row" style={{ bottom: `${25 * tick}%` }}><span>{axisText(max * tick / 4, selected)}</span></span>)}
        <div className="gd-axis-dates">{Array.from({ length: 7 }, (_, i) => {
          const idx = Math.round((days - 1) * i / 6);
          return <span key={i} style={{ left: `${x(idx)}%` }}>{dateLabel(report.current[idx].day)}</span>;
        })}</div>
        <svg key={`${selected}-${days}-${view}-${bar}`} viewBox="0 0 800 200" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={id} x2="0" y2="1"><stop stopColor="#237ff5" stopOpacity=".45"/><stop offset="1" stopColor="#237ff5" stopOpacity=".015"/></linearGradient>
            <linearGradient id={id+'b'} x2="0" y2="1"><stop stopColor="#58a7ff"/><stop offset="1" stopColor="#237ff5" stopOpacity=".45"/></linearGradient>
          </defs>
          {bar ? values.map((v, i) => {
            const width = Math.min(52, 585 / days), center = x(i) * 8;
            return <g key={i} className="gd-bar" style={{ animationDelay: `${i * 420 / days}ms` }} opacity={cursor == null || i === mark ? 1 : .65}>
              {compare && <rect x={center - width / 2} y={y(older[i])} width={width * .44} height={200 - y(older[i])} rx={Math.min(3, width / 6)} fill="#29c7a6" opacity=".7"/>}
              <rect x={center + (compare ? .06 : -.5) * width} y={y(v)} width={compare ? width * .44 : width} height={200 - y(v)} rx={Math.min(3, width / 6)} fill={`url(#${id}b)`}/>
            </g>;
          }) : <g className="gd-lines">
            <path d={`${line} V200 H0 Z`} fill={`url(#${id})`}/>
            {compare && <path d={curve(older.map(y), 800)} fill="none" stroke="#29c7a6" strokeWidth="1.8" vectorEffect="non-scaling-stroke" strokeDasharray="5 5" strokeLinecap="round"/>}
            <path d={line} fill="none" stroke="#3793ff" strokeWidth="2.8" vectorEffect="non-scaling-stroke" strokeLinecap="round"/>
          </g>}
        </svg>
        {!bar && <span className="gd-chart-dot" style={{ left: `${x(mark)}%`, top: `${y(values[mark]) / 2}%` }}/>}
        {!report.selected.length && <span className="gd-empty">No {view} data for this period</span>}
        {cursor !== null && <>
          <div className="gd-cursor" style={{ left: `${x(mark)}%` }}/>
          <div className="gd-tooltip" style={{ left: `clamp(77px, ${x(mark)}%, 100% - 77px)` }}>
            <b>{label}</b><span>{dateLabel(report.current[mark].day)}<strong>{formatMetric(values[mark], selected)}</strong></span>
            {compare && <span>{dateLabel(report.previous[mark].day)}<strong>{formatMetric(older[mark], selected)}</strong></span>}
          </div>
        </>}
      </div>
    </div>
  </section>;
}

const mixColors = ['#237ff5', '#29c7a6', '#87c5ff', '#4161b0', '#9ae8dc'];
export function ChannelMix({ report, view, change }: { report: Report; view: View; change: (view: View) => void }) {
  const [hover, setHover] = useState<View | null>(null);
  const total = report.mix.reduce((n, row) => n + row.visits, 0);
  const focus = hover ?? view;
  const shown = report.mix.find(s => s.channel === focus)?.visits ?? total;
  const segments = report.mix.map((item, i) => ({ ...item, color: mixColors[i], amount: percent(item.visits, total) }));
  const choose = (channel: View) => { setHover(null); change(channel === view ? 'Overview' : channel); };
  return <section className="gd-card gd-mix">
    <div className="gd-panel-head"><h3>Traffic sources</h3>{view !== 'Overview' && <button className="gd-link" onClick={() => change('Overview')}>Reset</button>}</div>
    <div className="gd-split">
      <div className="gd-donut" onPointerLeave={() => setHover(null)}>
        <svg aria-hidden="true" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="49" fill="none" stroke="#1e2938" strokeWidth="15"/>
          {segments.map((s, i) => <circle key={s.channel} cx="60" cy="60" r="49" pathLength="100" fill="none" stroke={s.color}
            strokeWidth={focus === s.channel ? 18 : 15} strokeDasharray={`${Math.max(0, s.amount - .55)} 100`}
            strokeDashoffset={-segments.slice(0, i).reduce((sum, r) => sum + r.amount, 0)} opacity={focus === 'Overview' || s.channel === focus ? 1 : .39}
            onPointerEnter={() => setHover(s.channel)} onClick={() => choose(s.channel)}/>)}
        </svg>
        <div><strong>{compact(shown)}</strong><small>{focus === 'Overview' ? 'Visits' : focus}</small></div>
      </div>
      <div className="gd-list" onPointerLeave={() => setHover(null)}>
        {segments.map(s => <button key={s.channel} onPointerEnter={() => setHover(s.channel)} onClick={() => choose(s.channel)} aria-pressed={s.channel === view} title={`${count(s.visits)} visits · filter ${s.channel}`}>
          <i style={{ background: s.color }}/><span>{s.channel}</span><b>{Number(s.amount.toFixed(1))}%</b>
        </button>)}
      </div>
    </div>
  </section>;
}

export function Funnel({ totals, details }: { totals: Totals; details: () => void }) {
  const id = useId();
  return <section className="gd-card gd-funnel">
    <div className="gd-panel-head"><h3>Conversion funnel</h3><button className="gd-icon" aria-label="View funnel details" title="View funnel details" onClick={details}><ArrowUpRight/></button></div>
    <div className="gd-split">
      <svg aria-hidden="true" viewBox="-87 0 174 149">
        {stages.map(([key,, color], i) => {
          const w = 83 - 17 * i, bottom = w - 14;
          return <g key={key} transform={`translate(0 ${15 + 35 * i})`}>
            <g className="gd-slice" style={{ animationDelay: `${i * .11}s` }}>
              <defs><linearGradient id={id + key}><stop stopColor={color} stopOpacity=".47"/><stop offset=".39" stopColor={color}/><stop offset="1" stopColor={color} stopOpacity=".53"/></linearGradient></defs>
              <path d={`M${-w} 0L${-bottom} 22Q0 43 ${bottom} 22L${w} 0Z`} fill={`url(#${id + key})`}/>
              <ellipse cx="0" cy="0" rx={w} ry={12 - i * 1.3} fill={color} stroke={color} strokeWidth="1.5"/>
              <ellipse cx="0" cy="0" rx={w - 1} ry={11 - i * 1.3} fill="#061120" opacity=".3"/>
              <path d={`M${-w} 0Q0 ${24 - i * 2.6} ${w} 0`} stroke="#ffffff62" fill="none"/>
            </g>
          </g>;
        })}
      </svg>
      <div className="gd-list">{stages.map(([key, label, color]) => <div key={key}><i style={{ background: color }}/><span>{label}</span><b title={count(totals[key])}>{totals[key] >= 1e6 ? compact(totals[key]) : count(totals[key])}</b></div>)}</div>
    </div>
  </section>;
}
