import { useCallback, useEffect, useRef, useState } from 'react';

type Reading = { at: number; status: number; duration: number };
const ok = (r: Reading) => r.status >= 200 && r.status < 400;

// This monitor is independent of the illustrative campaign data. It tests only this site's homepage.
export function useMonitor(visible: boolean) {
  const [readings, setReadings] = useState<Reading[]>([]);
  const [busy, setBusy] = useState(false);
  const [auto, setAuto] = useState(true);
  const request = useRef<AbortController | null>(null);

  const check = useCallback(async () => {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    const began = performance.now();
    const timer = window.setTimeout(() => controller.abort(), 8000);
    let status = 0;
    try {
      const response = await fetch('/', { method: 'HEAD', cache: 'no-store', signal: controller.signal });
      status = response.status;
    } catch {
      // Offline and timed out requests are recorded as failed checks, not HTTP responses.
    } finally {
      window.clearTimeout(timer);
    }
    if (request.current !== controller) return;
    const duration = Math.max(1, Math.round(performance.now() - began));
    const reading = { at: Date.now(), duration, status };
    setReadings(old => [reading, ...old].slice(0, 20));
    request.current = null;
    setBusy(false);
  }, []);

  useEffect(() => {
    if (!visible || !auto) return;
    void check();
    const timer = window.setInterval(check, 30000);
    return () => window.clearInterval(timer);
  }, [visible, auto, check]);

  useEffect(() => () => {
    request.current?.abort();
    request.current = null;
  }, []);

  return { latest: readings[0], readings, busy, auto, check, setAuto, ok };
}
