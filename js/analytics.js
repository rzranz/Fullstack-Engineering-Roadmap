/**
 * Engineering Academy Analytics & Learning Telemetry
 * Integrates:
 *  1. Vercel Web Analytics (/_vercel/insights/script.js)
 *  2. Google Analytics 4 (gtag.js — configurable GA4 Measurement ID G-XXXXXXXXXX)
 *  3. Privacy-friendly local learning telemetry for the hidden /analytics page (0 fake data)
 */
(function (window, document) {
  'use strict';

  const GA_STORAGE_KEY = 'ea_ga4_measurement_id';
  const TELEMETRY_KEY = 'ea_telemetry_v1';
  const MAX_EVENTS = 250;

  // Set your production GA4 Measurement ID here (e.g. 'G-XXXXXXXXXX') or configure via /analytics
  const DEFAULT_GA4_ID = '';

  function getConfiguredGaId() {
    try {
      const saved = window.localStorage.getItem(GA_STORAGE_KEY);
      if (saved && /^G-[A-Z0-9]+$/i.test(saved.trim())) return saved.trim().toUpperCase();
    } catch (_) {}
    return DEFAULT_GA4_ID;
  }

  function setConfiguredGaId(id) {
    const clean = String(id || '').trim().toUpperCase();
    if (clean && !/^G-[A-Z0-9]{4,}$/i.test(clean)) {
      return { ok: false, error: 'Format Measurement ID harus seperti G-XXXXXXXXXX.' };
    }
    try {
      if (clean) window.localStorage.setItem(GA_STORAGE_KEY, clean);
      else window.localStorage.removeItem(GA_STORAGE_KEY);
    } catch (_) {
      return { ok: false, error: 'LocalStorage tidak tersedia di browser ini.' };
    }
    if (clean) initGA4(clean);
    return { ok: true, id: clean };
  }

  // --- 1. Vercel Web Analytics (Official Static Script) ---
  let vercelLoaded = false;
  function initVercelAnalytics() {
    if (vercelLoaded) return;
    window.va = window.va || function () {
      (window.vaq = window.vaq || []).push(arguments);
    };
    const isLocal = ['localhost', '127.0.0.1', ''].includes(window.location.hostname);
    if (!isLocal) {
      const s = document.createElement('script');
      s.defer = true;
      s.src = '/_vercel/insights/script.js';
      s.dataset.eaVercelAnalytics = 'true';
      document.head.appendChild(s);
      vercelLoaded = true;
    }
  }

  // --- 2. Google Analytics 4 (gtag.js) ---
  let gaInitializedId = null;
  function initGA4(measurementId) {
    const id = measurementId || getConfiguredGaId();
    if (!id || gaInitializedId === id) return false;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, { send_page_view: true });

    const existing = document.querySelector(`script[data-ea-ga4="${id}"]`);
    if (!existing) {
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      s.dataset.eaGa4 = id;
      document.head.appendChild(s);
    }
    gaInitializedId = id;
    return true;
  }

  // --- 3. Local Learning Telemetry (Real Events Only) ---
  function loadTelemetry() {
    try {
      const raw = window.localStorage.getItem(TELEMETRY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            sessions: Number(parsed.sessions) || 0,
            pageViews: Number(parsed.pageViews) || 0,
            modeCounts: parsed.modeCounts || {},
            moduleCounts: parsed.moduleCounts || {},
            events: Array.isArray(parsed.events) ? parsed.events : [],
            firstSeenAt: parsed.firstSeenAt || new Date().toISOString(),
            lastSeenAt: parsed.lastSeenAt || new Date().toISOString()
          };
        }
      }
    } catch (_) {}
    return {
      sessions: 0,
      pageViews: 0,
      modeCounts: {},
      moduleCounts: {},
      events: [],
      firstSeenAt: new Date().toISOString(),
      lastSeenAt: new Date().toISOString()
    };
  }

  function saveTelemetry(data) {
    try {
      window.localStorage.setItem(TELEMETRY_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function recordSessionIfNeeded() {
    try {
      if (window.sessionStorage.getItem('ea_session_counted')) return;
      window.sessionStorage.setItem('ea_session_counted', '1');
    } catch (_) {}
    const data = loadTelemetry();
    data.sessions += 1;
    data.lastSeenAt = new Date().toISOString();
    saveTelemetry(data);
  }

  function trackEvent(eventName, params = {}) {
    const cleanParams = params && typeof params === 'object' ? params : {};

    // Forward to Google Analytics 4 if configured
    if (typeof window.gtag === 'function' && getConfiguredGaId()) {
      try {
        window.gtag('event', eventName, cleanParams);
      } catch (_) {}
    }

    // Forward to Vercel Web Analytics custom events
    if (typeof window.va === 'function') {
      try {
        window.va('event', { name: eventName, data: cleanParams });
      } catch (_) {}
    }

    // Record in local telemetry log (skip recording /analytics self-visits)
    if (window.location.pathname.includes('/analytics')) return;

    const data = loadTelemetry();
    const now = new Date().toISOString();
    data.lastSeenAt = now;

    if (eventName === 'page_view') {
      data.pageViews += 1;
    }
    if (cleanParams.mode) {
      data.modeCounts[cleanParams.mode] = (data.modeCounts[cleanParams.mode] || 0) + 1;
    }
    if (eventName === 'module_open' && cleanParams.module_id) {
      const key = cleanParams.module_id;
      const existing = data.moduleCounts[key] || { id: key, title: cleanParams.module_title || key, mode: cleanParams.mode || 'fullstack', views: 0 };
      existing.views += 1;
      if (cleanParams.module_title) existing.title = cleanParams.module_title;
      data.moduleCounts[key] = existing;
    }

    data.events.unshift({
      ts: now,
      name: eventName,
      path: window.location.pathname + (window.location.hash || ''),
      params: cleanParams
    });
    if (data.events.length > MAX_EVENTS) {
      data.events = data.events.slice(0, MAX_EVENTS);
    }
    saveTelemetry(data);
  }

  function resetTelemetry() {
    try {
      window.localStorage.removeItem(TELEMETRY_KEY);
    } catch (_) {}
  }

  function getStatus() {
    const gaId = getConfiguredGaId();
    const isLocal = ['localhost', '127.0.0.1', ''].includes(window.location.hostname);
    return {
      ga4Id: gaId,
      ga4Active: Boolean(gaId),
      vercelActive: !isLocal,
      isLocalhost: isLocal,
      hostname: window.location.hostname || 'local-file'
    };
  }

  // Auto-init on load
  initVercelAnalytics();
  initGA4();
  recordSessionIfNeeded();

  window.eaAnalytics = {
    trackEvent,
    loadTelemetry,
    resetTelemetry,
    getConfiguredGaId,
    setConfiguredGaId,
    getStatus
  };
})(window, document);
