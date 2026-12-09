import type { PostHog } from 'posthog-js/dist/module.slim';

const key = 'phc_nnZWKx4BPuNm8zR47yxcudMJhtz7VUkbTiaxrh4sfqL4';
const apiHost = 'https://eu.i.posthog.com';
const site = 'vexlang.org';

/// The properties each event takes, shared with vexlang.org.
export type Events = {
  $pageview: Record<string, never>;
  install_os_selected: { os: string };
  install_command_copied: { os: string; page: string };
  get_started_clicked: { from: string };
  docs_search: { query: string; results: number };
  code_copied: { page: string; lang: string };
  playground_run: { ok: boolean };
  outbound_click: { url: string; label: string };
};

type Pending = { name: string; props: Record<string, unknown>; at: Date };

let client: PostHog | null = null;
let loading = false;
let startNow: (() => Promise<void>) | null = null;
const queue: Pending[] = [];

/// Whether the visitor allows tracking: off with Do Not Track, Global Privacy Control or outside a production build.
export function enabled(): boolean {
  if (typeof window === 'undefined' || process.env.NODE_ENV !== 'production') return false;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean; msDoNotTrack?: string };
  const win = window as Window & { doNotTrack?: string };
  if (nav.globalPrivacyControl === true) return false;
  return ![nav.doNotTrack, nav.msDoNotTrack, win.doNotTrack].some((v) => v === '1' || v === 'yes');
}

/// Sends the event [name] with [props], loading the client the first time.
export function track<E extends keyof Events>(name: E, props: Events[E]): void {
  if (!enabled()) return;
  const event: Pending = { name, props: { ...props, site, $current_url: location.href, $pathname: location.pathname }, at: new Date() };
  if (client) send(client, event);
  else {
    queue.push(event);
    load();
  }
}

function send(ph: PostHog, { name, props, at }: Pending, beacon = false) {
  ph.capture(name, props, beacon ? { timestamp: at, transport: 'sendBeacon', send_instantly: true } : { timestamp: at });
}

/// Sends the event [name] with [props] before the page is left, then calls [leave].
///
/// Waits up to 800 ms for the client when it hasn't loaded yet, so the event isn't lost with the page.
export async function trackBeforeLeaving<E extends keyof Events>(name: E, props: Events[E], leave: () => void): Promise<void> {
  if (enabled()) {
    load();
    const event: Pending = { name, props: { ...props, site, $current_url: location.href, $pathname: location.pathname }, at: new Date() };
    if (!client && startNow) await Promise.race([startNow(), new Promise((r) => setTimeout(r, 800))]);
    if (client) send(client, event, true);
  }
  leave();
}

/// Imports and starts the client on the visitor's first interaction, or a few seconds after the page loads, so it stays off the load path.
function load() {
  if (loading) return;
  loading = true;
  const start = async () => {
    const { posthog } = await import('posthog-js/dist/module.slim');
    posthog.init(key, {
      api_host: apiHost,
      cookieless_mode: 'always',
      person_profiles: 'identified_only',
      persistence: 'memory',
      autocapture: false,
      capture_pageview: false,
      capture_pageleave: false,
      capture_dead_clicks: false,
      capture_heatmaps: false,
      capture_exceptions: false,
      capture_performance: false,
      rageclick: false,
      disable_session_recording: true,
      disable_surveys: true,
      disable_product_tours: true,
      disable_conversations: true,
      disable_web_experiments: true,
      disable_external_dependency_loading: true,
      advanced_disable_flags: true,
      save_referrer: false,
    });
    posthog.register({ site });
    client = posthog;
    for (const event of queue.splice(0)) send(posthog, event);
  };
  let started: Promise<void> | null = null;
  const go = () => {
    if (!started) {
      for (const type of interactions) window.removeEventListener(type, go);
      started = start();
    }
    return started;
  };
  startNow = go;
  const interactions = ['pointerdown', 'keydown', 'scroll', 'visibilitychange'] as const;
  for (const type of interactions) window.addEventListener(type, go, { once: true, passive: true });
  const later = () => setTimeout(go, 6000);
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later, { once: true });
}
