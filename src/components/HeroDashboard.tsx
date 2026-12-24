import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Activity, ArrowDownToLine, ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown,
  FileSpreadsheet, Globe2, LayoutGrid, MapPin, Maximize, Megaphone, MessageCircle,
  Minimize, Pause, Play, RefreshCw, Search, Share2, ShoppingBag, Upload, UserRoundPlus, X,
} from 'lucide-react';
import { useQuote } from './QuoteContext';
import { useMonitor } from '../lib/useMonitor';
import { inr, wa } from '../lib/format';
import { BRAND } from '../data/site';
import { advanceDemo, channels, count, dateLabel, formatMetric, getReport, isoDate, metricValue, percent, readCSV, saveCSV, stages, timeLabel, type Metric, type Report, type Row, type View, type Visit } from '../lib/growth';
import { AnimatedValue, ChannelMix, Funnel, Metrics, PerformanceChart } from './GrowthCharts';
import { TrafficGlobe } from './TrafficGlobe';
import './HeroDashboard.css';

const tabs = ['Overview', ...channels] as const;
const icons = [LayoutGrid, Globe2, Search, Share2, Megaphone, MessageCircle];
const services = ['Digital Marketing', 'Website Development', 'SEO', 'Social Media Marketing', 'Meta Ads', 'WhatsApp Marketing'];
const panelTitles = { data: 'Dashboard data', monitor: 'Site monitor', daily: 'Daily performance', funnel: 'Conversion funnel', activity: 'Live activity', locations: 'Visitor locations' };
type Panel = keyof typeof panelTitles;

function Monitor({ state }: { state: ReturnType<typeof useMonitor> }) {
  const { latest, readings, busy, auto, setAuto, check, ok } = state;
  const good = readings.filter(ok);
  return <>
    <p className="gd-body-text">Real homepage checks from this browser, separate from campaign analytics. Automatic checks run every 30 seconds while the dashboard is visible.</p>
    <div className="gd-health-numbers">
      <div>Homepage<strong className={latest && !ok(latest) ? 'gd-negative' : ''}>{!latest ? 'Checking' : ok(latest) ? 'Online' : 'Failed'}</strong></div>
      <div>Response<strong>{latest && latest.status ? `${latest.duration} ms` : '—'}</strong></div>
      <div>Successful<strong>{readings.length ? `${good.length}/${readings.length}` : '—'}</strong></div>
    </div>
    <div className="gd-dialog-actions">
      <button className="gd-button gd-primary" onClick={check} disabled={busy}><RefreshCw className={busy ? 'gd-spin' : ''}/>{busy ? 'Checking' : 'Check now'}</button>
      <button className="gd-button" onClick={() => setAuto(!auto)}>{auto ? <Pause/> : <Play/>}{auto ? 'Pause auto checks' : 'Resume auto checks'}</button>
    </div>
    <h4>Recent checks · IST</h4>
    <div className="gd-log">{readings.map(r => <div key={r.at}><span>{timeLabel(r.at)}</span><b className={ok(r) ? 'gd-positive' : 'gd-negative'}>{r.status ? `HTTP ${r.status}` : 'No response'}</b><span>{r.duration} ms</span></div>)}</div>
  </>;
}

function Dialog({ panel, close, children }: { panel: Panel; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const trigger = document.activeElement;
    const prior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    el.showModal();
    return () => {
      el.close();
      document.body.style.overflow = prior;
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);
  return <dialog ref={ref} className={`gd-dialog gd-dialog-${panel}`} aria-labelledby="gd-dialog-title" onCancel={e => { e.preventDefault(); close(); }} onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <div><div className="gd-panel-head"><h3 id="gd-dialog-title">{panelTitles[panel]}</h3><button className="gd-icon" aria-label="Close panel" onClick={close}><X/></button></div>{children}</div>
  </dialog>;
}

function SourcePanel({ filename, apply }: { filename?: string; apply: (rows: Row[] | null, filename?: string) => void }) {
  const [error, setError] = useState('');
  async function upload(file: File) {
    try {
      if (file.size > 2000000) throw new Error('Choose a CSV smaller than 2 MB.');
      apply(readCSV(await file.text()), file.name);
    } catch (e) { setError(e instanceof Error ? e.message : 'This file could not be read.'); }
  }
  return <>
    <div className="gd-source-card"><FileSpreadsheet/><div><strong>{filename || 'Live demo'}</strong><p>{filename ? 'Showing your local report. Ranges end on the last date in your CSV.' : 'The demo uses sample client metrics and a simulated visitor stream. Only the site monitor measures this website.'}</p></div></div>
    <h4>{filename ? 'Replace report' : 'Use your own data'}</h4>
    <p className="gd-body-text">Import a CSV with one row per date and channel. Use YYYY-MM-DD dates and revenue in rupees. Missing days count as zero. Files stay in this tab and clear when you leave the page.</p>
    <div className="gd-code">date, channel, visits, engaged, leads, customers, revenue</div>
    <p className="gd-body-text">Channels: {channels.join(', ')}.</p>
    <div className="gd-dialog-actions">
      <label className="gd-button gd-primary gd-file"><Upload/>Import CSV<input type="file" accept=".csv,text/csv" onChange={e => { const f = e.target.files?.[0]; if (f) void upload(f); e.target.value = ''; }}/></label>
      <button className="gd-button" onClick={() => saveCSV(advanceDemo().rows.slice(-300), 'template')}><ArrowDownToLine/>CSV template</button>
    </div>
    {error && <p role="alert" className="gd-negative gd-body-text">{error}</p>}
    {filename && <button className="gd-link mt-5" onClick={() => apply(null)}>Return to live demo <ArrowRight/></button>}
  </>;
}

function ActivityList({ events, now, full = false }: { events: Visit[]; now: number; full?: boolean }) {
  const [filter, setFilter] = useState('All');
  const matches = filter === 'All' ? events : events.filter(e => e.stage === filter);
  return <>
    {full && <div className="gd-filter" role="group" aria-label="Activity type">{[['All', 'All events'], ['leads', 'Enquiries'], ['customers', 'Sales']].map(([key, label]) => <button className="gd-button" key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>)}</div>}
    <ul className="gd-events">
      {(full ? matches : matches.slice(0, 3)).map(e => {
        const ago = Math.max(0, Math.floor((now - e.at) / 1000));
        const EventIcon = e.stage === 'customers' ? ShoppingBag : e.stage === 'leads' ? UserRoundPlus : icons[tabs.indexOf(e.channel)];
        return <li key={e.at}><span className={`gd-event-icon gd-event-${e.stage}`}><EventIcon size={16}/></span><div><b>{e.action}</b><small>{e.channel} · {e.city}</small></div><time>{full ? timeLabel(e.at) : ago < 5 ? 'Just now' : ago < 60 ? `${ago}s ago` : `${Math.floor(ago / 60)}m ago`}</time></li>;
      })}
      {!matches.length && <li className="gd-muted">No matching activity in the last five minutes.</li>}
    </ul>
  </>;
}

function Locations({ events }: { events: Visit[] }) {
  const counts = new Map<string, number>();
  for (const e of events) counts.set(e.city, (counts.get(e.city) ?? 0) + 1);
  return <div className="gd-breakdown">{[...counts].sort((a,b) => b[1] - a[1]).map(([city, n]) => <div key={city}>
    <span><MapPin/>{city}</span><div><i style={{ width: `${percent(n, events.length)}%` }}/></div><b>{n}</b>
  </div>)}{!events.length && <p>No visitors in the last five minutes.</p>}</div>;
}

function DailyTable({ report }: { report: Report }) {
  return <div className="gd-table-wrap" tabIndex={0}>
    <table><thead><tr><th>Date</th><th>Visits</th><th>Leads</th><th>Conv. rate</th><th>Customers</th><th>Revenue</th></tr></thead>
      <tbody>{[...report.current].reverse().map(r => <tr key={r.day}><td>{dateLabel(r.day)}</td><td>{count(r.visits)}</td><td>{count(r.leads)}</td><td>{formatMetric(metricValue(r, 'rate'), 'rate')}</td><td>{count(r.customers)}</td><td>{inr(r.revenue)}</td></tr>)}</tbody>
    </table>
  </div>;
}

export const HeroDashboard = () => {
  const anchor = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const toggleButton = useRef<HTMLButtonElement>(null);
  const { openQuote } = useQuote();
  const reduce = useReducedMotion();
  const inView = useInView(anchor);
  const { scrollYProgress } = useScroll({ target: anchor, offset: ['start end', 'start 10%'] });
  const scale = useTransform(scrollYProgress, [0, 1], [.86, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [11, 0]);
  const [view, setView] = useState<View>('Overview');
  const [selected, setSelected] = useState<Metric>('visits');
  const [days, setDays] = useState(30);
  const [demo, setDemo] = useState(() => advanceDemo());
  const [file, setFile] = useState<{ name: string; rows: Row[] } | null>(null);
  const [paused, setPaused] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(!document.hidden);
  const [saved, setSaved] = useState(false);
  const active = (inView || expanded) && visible;
  const monitor = useMonitor(active);
  const playing = active && !file && !paused;
  const rows = file?.rows ?? demo.rows;
  const report = useMemo(() => getReport(rows, view, days), [rows, view, days]);
  const events = demo.recent.filter(e => view === 'Overview' || e.channel === view);
  const bars = file ? report.current.slice(-20).map(r => r.customers) : Array.from({ length: 20 }, (_, i) => events.filter(e => Math.floor((demo.at - e.at) / 15000) === 19 - i).length);
  const peak = Math.max(1, ...bars);
  const last = monitor.latest;
  const range = `${isoDate(report.start)} – ${isoDate(report.end)}`;

  useEffect(() => {
    const change = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', change);
    return () => document.removeEventListener('visibilitychange', change);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const tick = () => setDemo(previous => advanceDemo(previous));
    const timer = window.setInterval(tick, 5000);
    tick();
    return () => window.clearInterval(timer);
  }, [playing]);
  useEffect(() => {
    if (!saved) return;
    const timer = window.setTimeout(() => setSaved(false), 1700);
    return () => window.clearTimeout(timer);
  }, [saved]);

  const exitScreen = useCallback(() => {
    if (document.fullscreenElement === screen.current) void document.exitFullscreen();
    setExpanded(false);
  }, []);
  const fullscreen = () => {
    if (expanded) return exitScreen();
    // In embedded browsers without native fullscreen, the same dashboard fills the viewport.
    setExpanded(true);
    screen.current?.requestFullscreen?.().catch(() => undefined);
  };
  useEffect(() => {
    if (!expanded) return;
    const html = document.documentElement;
    const button = toggleButton.current;
    const scroll = html.style.overflow;
    html.style.overflow = 'hidden';
    const change = () => { if (document.fullscreenElement !== screen.current) setExpanded(false); };
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !screen.current?.querySelector('dialog[open]')) exitScreen();
    };
    document.addEventListener('fullscreenchange', change);
    document.addEventListener('keydown', escape);
    return () => {
      html.style.overflow = scroll;
      document.removeEventListener('fullscreenchange', change);
      document.removeEventListener('keydown', escape);
      button?.focus({ preventScroll: true });
    };
  }, [expanded, exitScreen]);

  const download = () => {
    saveCSV(report.selected, `${view.toLowerCase()}-${isoDate(report.end)}-${days}d`);
    setSaved(true);
  };
  const pause = <button className="gd-icon gd-pause" title={paused ? 'Resume live updates' : 'Pause live updates'} aria-label={paused ? 'Resume live updates' : 'Pause live updates'} onClick={() => setPaused(!paused)}>{paused ? <Play/> : <Pause/>}</button>;
  const sourceLabel = file ? 'Local CSV' : paused ? 'Demo paused' : 'Live demo';
  const monitorButton = <button className={`gd-health${last && !monitor.ok(last) ? ' gd-fail' : ''}`} onClick={() => setPanel('monitor')} aria-label="Open site monitor" title="Real homepage response time">
    <Activity/><span>Site monitor</span><b>{!last ? 'Checking' : monitor.ok(last) ? `${last.duration} ms` : 'Failed'}</b><ArrowUpRight/>
  </button>;

  return <div ref={anchor} className="gd-anchor">
    <div className="gd" ref={screen} data-full={expanded} data-active={active} data-paused={paused}>
      <motion.div className="gd-content" style={reduce || expanded ? undefined : { scale, rotateX, transformPerspective: 1800 }}>
        <div className="gd-top">
          <div className="gd-title"><img src={BRAND.logoMark} alt="Grow Karoo"/><h2>Client Growth <span className="serif-italic">Dashboard</span></h2></div>
          <button title="Change data source or import CSV" className="gd-source" data-demo={!file && !paused} onClick={() => setPanel('data')}>{file ? <FileSpreadsheet/> : <i/>}{sourceLabel}<ChevronDown/></button>
          <div className="gd-tools">
            <label className="gd-button gd-period" title={range}><CalendarDays/><select aria-label="Date range" value={days} onChange={e => setDays(Number(e.target.value))}>{[7, 14, 30, 90].map(n => <option key={n} value={n}>Last {n} days</option>)}</select><ChevronDown/></label>
            <button className="gd-button gd-primary gd-export" disabled={!report.selected.length} aria-label="Export CSV" title="Download selected report as CSV" onClick={download}>{saved ? <Check/> : <ArrowDownToLine/>}<span>{saved ? 'Exported' : 'Export CSV'}</span></button>
          </div>
          <button className="gd-button gd-full" ref={toggleButton} title={expanded ? 'Exit full screen' : 'Enter full screen'} aria-label={expanded ? 'Exit full screen' : 'Enter full screen'} onClick={fullscreen}>{expanded ? <Minimize/> : <Maximize/>}</button>
        </div>
        <div className="gd-nav">
          <div role="tablist" aria-label="Client growth dashboard">
            {tabs.map((tab, index) => {
              const Symbol = icons[index];
              return <button key={tab} id={`gd-${tab}`} role="tab" aria-selected={tab === view} aria-controls="gd-report" tabIndex={tab === view ? 0 : -1} onClick={() => setView(tab)} onKeyDown={e => {
                if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
                e.preventDefault();
                const next = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (index + (e.key === 'ArrowLeft' ? -1 : 1) + tabs.length) % tabs.length;
                setView(tabs[next]); document.getElementById(`gd-${tabs[next]}`)?.focus();
              }}><Symbol/>{tab}{view === tab && <motion.i layoutId="gd-selection" transition={{ duration: reduce ? 0 : .26 }}/>}</button>;
            })}
          </div>
          {monitorButton}
        </div>
        <div className="gd-report" id="gd-report" role="tabpanel" aria-labelledby={`gd-${view}`}>
          <Metrics report={report} view={view} selected={selected} change={setSelected} visible={active}/>
          <PerformanceChart report={report} selected={selected} view={view} details={() => setPanel('daily')}/>
          <section className="gd-card gd-audience">
            <TrafficGlobe running={active && !paused && !reduce}/>
            <div className="gd-panel-head"><h3>{!file && <i className="gd-beacon"/>}{file ? 'Customers' : paused ? 'Visitors · paused' : 'Live visitors'}</h3>{!file && pause}</div>
            <div className="gd-live-number"><strong><AnimatedValue value={file ? report.totals.customers : events.length} visible={active}/></strong><span>{file ? `Last ${days} days` : 'In the last 5 minutes'}</span></div>
            <div className="gd-levels" aria-hidden="true">{bars.map((n, i) => <i key={i} style={{ height: `${100 * n / peak}%` }}/>)}</div>
            <button className="gd-link" onClick={() => setPanel(file ? 'daily' : 'locations')}>{file ? 'View by day' : 'View locations'}<ArrowRight/></button>
          </section>
          <ChannelMix report={report} view={view} change={setView}/>
          <Funnel totals={report.totals} details={() => setPanel('funnel')}/>
          <section className="gd-card gd-feed">
            <div className="gd-panel-head"><h3>{file ? 'Recent performance' : 'Recent activity'}</h3><button className="gd-link" onClick={() => setPanel(file ? 'daily' : 'activity')}>View all <ArrowUpRight/></button></div>
            {file ? <ul className="gd-events">{report.current.slice(-3).reverse().map(r => <li key={r.day}><span className="gd-event-icon"><CalendarDays/></span><div><b>{dateLabel(r.day)} · {count(r.visits)} visits</b><small>{count(r.leads)} leads</small></div><time>{inr(r.revenue)}</time></li>)}</ul> : <ActivityList events={events} now={demo.at}/>}
          </section>
        </div>
      </motion.div>
      {panel && <Dialog panel={panel} close={() => setPanel(null)}>
        {panel === 'data' && <SourcePanel filename={file?.name} apply={(records, name) => {
          setFile(records ? { name: name!, rows: records } : null); setView('Overview'); setPaused(false); setPanel(null);
        }}/>}
        {panel === 'monitor' && <Monitor state={monitor}/>}
        {(panel === 'daily' || panel === 'funnel') && <p className="gd-body-text">{sourceLabel} · {view} · {range}</p>}
        {panel === 'daily' && <><DailyTable report={report}/><button disabled={!report.selected.length} onClick={download} className="gd-button gd-primary mt-5"><ArrowDownToLine/>{saved ? 'Exported' : 'Export CSV'}</button></>}
        {panel === 'funnel' && <>
          <div className="gd-breakdown">{stages.map(([k,label,color]) => <div key={k}><span><i style={{ background: color }}/>{label}</span><div><i style={{ width: `${percent(report.totals[k], report.totals.visits)}%`, background: color }}/></div><b>{count(report.totals[k])} · {percent(report.totals[k], report.totals.visits).toFixed(1)}%</b></div>)}</div>
          <p className="gd-body-text">Conversion rate is the share of visits that became leads. {percent(report.totals.customers, report.totals.leads).toFixed(1)}% of leads became customers.</p>
          <div className="gd-dialog-actions"><button className="gd-button gd-primary" onClick={() => { setPanel(null); if (expanded) exitScreen(); openQuote({ service: services[tabs.indexOf(view)] }); }}>Get quote <ArrowUpRight/></button><a className="gd-button" target="_blank" rel="noopener noreferrer" href={wa(`Hi Grow Karoo, I'd like to discuss ${services[tabs.indexOf(view)]} for my business.`)}><MessageCircle/>WhatsApp</a></div>
        </>}
        {(panel === 'activity' || panel === 'locations') && <>
          <div className="gd-panel-head"><p className="gd-body-text">{sourceLabel} · {view} · Last 5 minutes (IST)</p>{pause}</div>
          {panel === 'activity' ? <ActivityList events={events} now={demo.at} full/> : <Locations events={events}/>}
        </>}
      </Dialog>}
    </div>
  </div>;
};
