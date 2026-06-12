import { useState, useRef, useEffect } from "react";

/* ============================================================
   CINELOAD — Full Website (Movies, TV Shows, Downloads, Sign In)
   ============================================================ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg-base:       #0a0a12;
  --bg-surface:    #12121a;
  --bg-elevated:   #1a1a28;
  --bg-inset:      #0e0e18;
  --bg-subtle:     #161622;
  --bg-badge:      #1e1e2e;
  --border-default:#1e1e2e;
  --border-muted:  #2a2a3a;
  --border-strong: #3a3a5a;
  --text-primary:  #e8e8f0;
  --text-secondary:#9a9aaa;
  --text-muted:    #666672;
  --text-dim:      #44444e;
  --accent:        #7c3fff;
  --accent-start:  #4e3fcf;
  --accent-end:    #7c3fff;
  --accent-bg:     #1e1a4a;
  --accent-text:   #a78bfa;
  --accent-border: #4e3fcf;
  --q-4k:    #e5a100;
  --q-1080p: #4e9bff;
  --q-720p:  #7a7a8a;
  --success:     #22c55e;
  --success-bg:  #16a34a;
  --danger:      #f87171;
  --grad-accent: linear-gradient(135deg, #4e3fcf 0%, #7c3fff 100%);
  --grad-logo:   linear-gradient(135deg, #a78bfa, #60a5fa);
  --grad-progress: linear-gradient(90deg, #4e9bff, #a066ff);
  --r-sm: 5px; --r-md: 8px; --r-lg: 12px; --r-xl: 16px;
  --dur-fast: 0.15s; --dur-mid: 0.25s;
  --ease-out: cubic-bezier(0.22,1,0.36,1);
}

html { font-size: 16px; scroll-behavior: smooth; }
body {
  font-family: 'Inter', -apple-system, sans-serif;
  background: var(--bg-base);
  color: var(--text-primary);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  min-height: 100vh;
}
a { text-decoration: none; }
img { display: block; max-width: 100%; }
button { font-family: inherit; cursor: pointer; border: none; background: transparent; }

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg-base); }
::-webkit-scrollbar-thumb { background: var(--border-muted); border-radius: 3px; }

/* ── HEADER ── */
.cl-header {
  position: sticky; top: 0; z-index: 200;
  background: rgba(10,10,18,0.96);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border-default);
}
.cl-header-inner {
  max-width: 1200px; margin: 0 auto; padding: 0 24px;
  height: 60px; display: flex; align-items: center;
  justify-content: space-between; gap: 20px;
}
.cl-logo { display: flex; align-items: center; gap: 8px; cursor: pointer; }
.cl-logo-icon { font-size: 20px; }
.cl-logo-text {
  font-weight: 800; font-size: 18px; letter-spacing: 0.12em;
  background: var(--grad-logo);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.cl-nav { display: flex; align-items: center; gap: 4px; }
.cl-nav-btn {
  color: var(--text-muted); font-size: 13px; font-weight: 500;
  padding: 6px 12px; border-radius: var(--r-md);
  transition: color var(--dur-fast), background var(--dur-fast);
  cursor: pointer;
}
.cl-nav-btn:hover { color: var(--text-secondary); background: var(--bg-elevated); }
.cl-nav-btn.active { color: var(--accent-text); background: var(--accent-bg); }
.cl-nav-downloads { color: var(--accent-text); }
.cl-btn-signin {
  background: var(--grad-accent); color: #fff;
  border-radius: var(--r-md); padding: 7px 16px;
  font-size: 13px; font-weight: 600; letter-spacing: 0.01em;
  transition: opacity var(--dur-fast), transform var(--dur-fast);
}
.cl-btn-signin:hover { opacity: 0.88; }
.cl-btn-signout {
  background: var(--bg-elevated); border: 1px solid var(--border-strong);
  color: var(--text-secondary); border-radius: var(--r-md); padding: 7px 16px;
  font-size: 13px; font-weight: 500;
  transition: background var(--dur-fast);
}
.cl-btn-signout:hover { background: var(--border-muted); }

/* ── STAR RATING ── */
.star-rating { display: flex; align-items: center; gap: 3px; }
.star { font-size: 13px; color: var(--bg-badge); line-height: 1; }
.star.filled { color: var(--q-4k); }
.rating-value { font-size: 13px; font-weight: 600; color: var(--q-4k); margin-left: 4px; }

/* ── QUALITY BADGE ── */
.quality-badge {
  display: inline-block; font-size: 11px; font-weight: 700;
  letter-spacing: 0.04em; padding: 2px 7px; border-radius: var(--r-sm); border: 1px solid;
}
.badge-4k    { color: var(--q-4k);   background: rgba(229,161,0,0.1);  border-color: rgba(229,161,0,0.3); }
.badge-1080p { color: var(--q-1080p); background: rgba(78,155,255,0.1); border-color: rgba(78,155,255,0.3); }
.badge-720p  { color: var(--q-720p);  background: rgba(122,122,138,0.1);border-color: rgba(122,122,138,0.3); }

/* ── HERO ── */
.cl-hero {
  position: relative; height: 420px; overflow: hidden;
  display: flex; align-items: flex-end;
}
.cl-hero-bg {
  position: absolute; inset: 0; background-size: cover; background-position: center top;
  filter: blur(2px) saturate(0.7); transform: scale(1.05);
}
.cl-hero-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to bottom, rgba(10,10,18,0.25) 0%, rgba(10,10,18,0.97) 100%);
}
.cl-hero-content { position: relative; z-index: 1; padding: 0 32px 40px; max-width: 640px; }
.cl-hero-eyebrow {
  display: inline-block; background: var(--grad-accent); color: #fff;
  border-radius: var(--r-sm); font-size: 11px; font-weight: 700;
  padding: 3px 10px; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 12px;
}
.cl-hero-title {
  font-size: 38px; font-weight: 800; color: #fff; line-height: 1.1;
  margin: 0 0 10px; text-shadow: 0 2px 24px rgba(0,0,0,0.55);
}
.cl-hero-desc { color: #aaa; font-size: 14px; line-height: 1.65; margin-bottom: 14px; }
.cl-hero-meta {
  display: flex; align-items: center; gap: 14px; flex-wrap: wrap; margin-bottom: 20px;
}
.cl-hero-meta span { color: var(--text-muted); font-size: 13px; }
.cl-hero-actions { display: flex; gap: 10px; flex-wrap: wrap; }
.btn-hero-download {
  background: var(--grad-accent); color: #fff; border-radius: var(--r-md);
  padding: 11px 24px; font-size: 14px; font-weight: 700;
  transition: opacity var(--dur-fast), transform var(--dur-fast);
}
.btn-hero-download:hover { opacity: 0.88; }
.btn-hero-info {
  background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18);
  color: var(--text-primary); border-radius: var(--r-md); padding: 11px 20px;
  font-size: 14px; font-weight: 600;
  transition: background var(--dur-fast);
}
.btn-hero-info:hover { background: rgba(255,255,255,0.13); }

/* ── MAIN CONTENT ── */
.cl-main { max-width: 1200px; margin: 0 auto; padding: 32px 24px 60px; }

/* ── CONTROLS ── */
.cl-controls { display: flex; flex-direction: column; gap: 14px; margin-bottom: 28px; }
.cl-search {
  background: var(--bg-surface); border: 1px solid var(--border-muted);
  border-radius: var(--r-lg); padding: 10px 16px; color: var(--text-primary);
  font-size: 14px; width: 100%; max-width: 360px; outline: none;
  transition: border-color var(--dur-fast);
}
.cl-search:focus { border-color: var(--accent-border); }
.cl-search::placeholder { color: var(--text-dim); }
.cl-genre-row { display: flex; gap: 8px; flex-wrap: wrap; }
.genre-btn {
  background: var(--bg-elevated); border: 1px solid var(--border-default);
  color: var(--text-muted); border-radius: 20px; padding: 5px 14px;
  font-size: 12px; font-weight: 500; transition: all var(--dur-fast);
}
.genre-btn:hover { border-color: var(--border-strong); color: var(--text-secondary); }
.genre-btn.active {
  background: var(--accent-bg); border-color: var(--accent-border); color: var(--accent-text);
}

/* ── SECTION HEADER ── */
.cl-section-header {
  display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 20px;
}
.cl-section-title { font-size: 20px; font-weight: 700; color: var(--text-primary); }
.cl-section-count { font-size: 12px; color: var(--text-muted); }

/* ── MOVIE GRID ── */
.cl-movie-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px;
}
.movie-card {
  background: var(--bg-surface); border-radius: var(--r-xl);
  border: 1px solid var(--border-default); overflow: hidden; cursor: pointer;
  transition: transform var(--dur-mid) var(--ease-out), border-color var(--dur-fast), box-shadow var(--dur-mid);
}
.movie-card:hover {
  transform: translateY(-4px);
  border-color: var(--border-strong);
  box-shadow: 0 12px 40px rgba(0,0,0,0.5);
}
.movie-card.status-saved { border-color: rgba(34,197,94,0.4); }
.movie-card.status-downloading { border-color: rgba(78,155,255,0.4); }
.card-poster { position: relative; aspect-ratio: 2/3; overflow: hidden; }
.card-poster img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s var(--ease-out); }
.movie-card:hover .card-poster img { transform: scale(1.05); }
.card-poster-gradient {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(10,10,18,0.9) 0%, transparent 60%);
}
.card-badges { position: absolute; top: 8px; left: 8px; display: flex; gap: 4px; flex-wrap: wrap; }
.card-play-btn {
  position: absolute; bottom: 10px; right: 10px;
  background: var(--grad-accent); color: #fff; border-radius: var(--r-md);
  padding: 4px 10px; font-size: 11px; font-weight: 700;
  opacity: 0; transform: translateY(4px); transition: all var(--dur-fast);
}
.movie-card:hover .card-play-btn { opacity: 1; transform: translateY(0); }
.card-status-chip {
  position: absolute; bottom: 10px; left: 10px;
  font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: var(--r-sm);
}
.chip-saved { background: var(--success-bg); color: #fff; }
.chip-downloading { background: #1d4ed8; color: #fff; }
.card-body { padding: 12px; }
.card-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
.genre-tag {
  font-size: 11px; font-weight: 600; color: var(--accent-text);
  background: var(--accent-bg); padding: 2px 8px; border-radius: 20px;
}
.card-year { font-size: 11px; color: var(--text-muted); }
.card-title { font-size: 14px; font-weight: 700; margin: 4px 0; color: var(--text-primary); }
.card-desc { font-size: 12px; color: var(--text-muted); line-height: 1.5; margin: 6px 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.card-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; }
.file-info { font-size: 11px; color: var(--text-muted); display: flex; align-items: center; gap: 4px; }
.btn-download {
  background: var(--grad-accent); color: #fff; border-radius: var(--r-md);
  padding: 4px 10px; font-size: 11px; font-weight: 700;
  transition: opacity var(--dur-fast);
}
.btn-download:hover { opacity: 0.85; }

/* ── EMPTY STATE ── */
.cl-empty { text-align: center; padding: 80px 20px; }
.cl-empty span { font-size: 48px; display: block; margin-bottom: 16px; }
.cl-empty p { color: var(--text-muted); font-size: 15px; }

/* ── DOWNLOAD MODAL ── */
.modal-backdrop {
  position: fixed; inset: 0; z-index: 300;
  background: rgba(0,0,0,0.75); backdrop-filter: blur(4px);
  display: flex; align-items: center; justify-content: center; padding: 20px;
  animation: fade-in 0.2s ease both;
}
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
.modal-box {
  background: var(--bg-surface); border: 1px solid var(--border-muted);
  border-radius: var(--r-xl); width: 100%; max-width: 600px;
  max-height: 90vh; overflow-y: auto;
  animation: slide-up 0.25s var(--ease-out) both;
}
@keyframes slide-up { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
.modal-inner { display: flex; flex-direction: row; }
.modal-poster { width: 160px; flex-shrink: 0; }
.modal-poster img { width: 100%; height: 100%; object-fit: cover; border-radius: var(--r-xl) 0 0 0; }
.modal-header {
  display: flex; justify-content: space-between; align-items: flex-start;
  padding: 16px 18px 0; margin-bottom: 6px;
}
.modal-title { font-size: 18px; font-weight: 800; color: var(--text-primary); }
.modal-close {
  width: 28px; height: 28px; border-radius: 50%;
  background: var(--bg-elevated); border: 1px solid var(--border-muted);
  color: var(--text-muted); font-size: 14px; display: flex; align-items: center; justify-content: center;
  transition: all var(--dur-fast); flex-shrink: 0;
}
.modal-close:hover { background: var(--border-strong); color: var(--text-primary); }
.modal-info { flex: 1; padding: 16px 18px; min-width: 0; }
.modal-desc { color: var(--text-secondary); font-size: 13px; line-height: 1.65; margin: 8px 0 14px; }
.modal-specs { display: flex; gap: 14px; font-size: 12px; color: var(--text-muted); margin-bottom: 14px; flex-wrap: wrap; }
.quality-label { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; color: var(--text-muted); text-transform: uppercase; margin-bottom: 8px; }
.quality-options { display: flex; gap: 8px; margin-bottom: 18px; flex-wrap: wrap; }
.quality-btn {
  background: transparent; border: 1.5px solid var(--border-muted);
  color: var(--text-muted); border-radius: var(--r-md); padding: 5px 14px;
  font-size: 13px; font-weight: 700; transition: all var(--dur-fast);
}
.quality-btn:hover { border-color: var(--border-strong); color: var(--text-secondary); }
.quality-btn.active-4k    { background: rgba(229,161,0,0.1);  border-color: var(--q-4k);    color: var(--q-4k); }
.quality-btn.active-1080p { background: rgba(78,155,255,0.1); border-color: var(--q-1080p); color: var(--q-1080p); }
.quality-btn.active-720p  { background: rgba(122,122,138,0.1);border-color: var(--q-720p);  color: var(--q-720p); }
.modal-download-section {
  border-top: 1px solid var(--border-default); padding: 16px 18px 20px;
  background: var(--bg-inset); border-radius: 0 0 var(--r-xl) var(--r-xl);
}
.section-label { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; color: var(--text-muted); text-transform: uppercase; margin-bottom: 8px; }
.folder-row { display: flex; gap: 8px; margin-bottom: 16px; align-items: center; }
.folder-display {
  flex: 1; background: var(--bg-subtle); border: 1px solid var(--border-muted);
  border-radius: var(--r-md); padding: 8px 12px; display: flex; align-items: center; gap: 8px; overflow: hidden;
}
.folder-path { font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; }
.folder-path.empty { color: #4a4a6a; } .folder-path.set { color: #c8c8e0; }
.btn-browse {
  background: var(--bg-elevated); border: 1px solid var(--border-strong);
  color: #9090c0; border-radius: var(--r-md); padding: 8px 14px;
  font-size: 13px; font-weight: 500; white-space: nowrap; transition: all var(--dur-fast);
}
.btn-browse:hover { background: var(--border-muted); color: var(--text-secondary); }
.output-row {
  background: var(--bg-subtle); border: 1px solid var(--border-default);
  border-radius: var(--r-md); padding: 10px 14px; margin-bottom: 14px;
  display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;
}
.output-label { font-size: 11px; color: var(--text-dim); margin-bottom: 2px; }
.output-path { font-size: 12px; color: #8080a0; font-family: monospace; word-break: break-all; }
.output-size { font-size: 13px; color: var(--q-4k); font-weight: 600; white-space: nowrap; }
.progress-wrapper { margin-bottom: 12px; }
.progress-meta { display: flex; justify-content: space-between; font-size: 12px; color: var(--text-muted); margin-bottom: 6px; }
.progress-track { height: 4px; background: var(--border-default); border-radius: 4px; overflow: hidden; }
.progress-fill { height: 100%; border-radius: 4px; transition: width 0.1s linear; }
.progress-fill.in-progress { background: var(--grad-progress); }
.progress-fill.complete { background: var(--success); }
.download-actions { display: flex; gap: 10px; }
.btn-download-main {
  flex: 1; background: var(--grad-accent); border: none; color: #fff;
  border-radius: var(--r-md); padding: 11px 0; font-size: 14px; font-weight: 700;
  display: flex; align-items: center; justify-content: center; gap: 8px;
  transition: opacity var(--dur-fast), transform var(--dur-fast);
}
.btn-download-main:hover { opacity: 0.88; }
.btn-download-main.saved { background: var(--success-bg); cursor: default; pointer-events: none; }
.btn-cancel {
  flex: 1; background: transparent; border: 1px solid var(--danger);
  color: var(--danger); border-radius: var(--r-md); padding: 11px 0;
  font-size: 14px; font-weight: 600; transition: background var(--dur-fast);
}
.btn-cancel:hover { background: rgba(248,113,113,0.08); }
.btn-download-again {
  background: var(--bg-elevated); border: 1px solid var(--border-strong);
  color: #9090c0; border-radius: var(--r-md); padding: 11px 18px;
  font-size: 13px; transition: all var(--dur-fast);
}
.btn-download-again:hover { background: var(--border-muted); color: var(--text-secondary); }
.spinner {
  display: inline-block; width: 14px; height: 14px;
  border: 2px solid rgba(255,255,255,0.25); border-top-color: #fff;
  border-radius: 50%; animation: spin 0.7s linear infinite; flex-shrink: 0;
}
@keyframes spin { to { transform: rotate(360deg); } }
.modal-disclaimer { text-align: center; color: var(--text-dim); font-size: 11px; margin-top: 10px; }

/* ── TV SHOWS PAGE ── */
.tv-page { max-width: 1200px; margin: 0 auto; padding: 40px 24px 60px; }
.tv-page h1 { font-size: 28px; font-weight: 800; margin-bottom: 8px; }
.tv-subtitle { color: var(--text-muted); margin-bottom: 32px; font-size: 14px; }
.tv-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 20px; }
.tv-card {
  background: var(--bg-surface); border-radius: var(--r-xl);
  border: 1px solid var(--border-default); overflow: hidden; cursor: pointer;
  transition: transform var(--dur-mid) var(--ease-out), border-color var(--dur-fast), box-shadow var(--dur-mid);
}
.tv-card:hover { transform: translateY(-4px); border-color: var(--border-strong); box-shadow: 0 12px 40px rgba(0,0,0,0.5); }
.tv-card-img { position: relative; aspect-ratio: 16/9; overflow: hidden; }
.tv-card-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s var(--ease-out); }
.tv-card:hover .tv-card-img img { transform: scale(1.06); }
.tv-card-img-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(10,10,18,0.85) 0%, transparent 60%);
}
.tv-card-body { padding: 14px; }
.tv-card-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
.tv-tag {
  font-size: 11px; font-weight: 600; color: var(--accent-text);
  background: var(--accent-bg); padding: 2px 8px; border-radius: 20px;
}
.tv-card-title { font-size: 15px; font-weight: 700; margin-bottom: 6px; }
.tv-card-desc { font-size: 12px; color: var(--text-muted); line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.tv-card-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; }
.tv-seasons { font-size: 11px; color: var(--text-muted); }
.btn-watch {
  background: var(--bg-elevated); border: 1px solid var(--border-strong);
  color: var(--accent-text); border-radius: var(--r-md); padding: 4px 12px;
  font-size: 11px; font-weight: 600; transition: all var(--dur-fast);
}
.btn-watch:hover { background: var(--accent-bg); border-color: var(--accent-border); }

/* ── DOWNLOADS PAGE ── */
.dl-page { max-width: 1200px; margin: 0 auto; padding: 40px 24px 60px; }
.dl-page h1 { font-size: 28px; font-weight: 800; margin-bottom: 8px; }
.dl-subtitle { color: var(--text-muted); margin-bottom: 32px; font-size: 14px; }
.dl-stats { display: flex; gap: 16px; margin-bottom: 32px; flex-wrap: wrap; }
.dl-stat {
  background: var(--bg-surface); border: 1px solid var(--border-default);
  border-radius: var(--r-lg); padding: 16px 24px; flex: 1; min-width: 140px;
}
.dl-stat-val { font-size: 24px; font-weight: 800; color: var(--accent-text); }
.dl-stat-label { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
.dl-empty { text-align: center; padding: 80px 20px; }
.dl-empty-icon { font-size: 56px; display: block; margin-bottom: 16px; }
.dl-empty h3 { font-size: 20px; font-weight: 700; margin-bottom: 8px; }
.dl-empty p { color: var(--text-muted); font-size: 14px; }
.dl-list { display: flex; flex-direction: column; gap: 12px; }
.dl-item {
  background: var(--bg-surface); border: 1px solid var(--border-default);
  border-radius: var(--r-xl); padding: 16px 20px;
  display: flex; align-items: center; gap: 16px;
}
.dl-item-poster { width: 52px; height: 72px; border-radius: var(--r-md); object-fit: cover; flex-shrink: 0; }
.dl-item-info { flex: 1; min-width: 0; }
.dl-item-title { font-size: 15px; font-weight: 700; margin-bottom: 4px; }
.dl-item-meta { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
.dl-item-meta span { font-size: 12px; color: var(--text-muted); }
.dl-item-quality { margin-top: 6px; display: flex; gap: 6px; flex-wrap: wrap; }
.dl-badge-saved {
  display: inline-flex; align-items: center; gap: 6px;
  background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.3);
  color: var(--success); border-radius: var(--r-md); padding: 5px 14px;
  font-size: 13px; font-weight: 600; white-space: nowrap;
}

/* ── SIGN IN PAGE ── */
.signin-page {
  min-height: calc(100vh - 60px);
  display: flex; align-items: center; justify-content: center; padding: 40px 20px;
}
.signin-card {
  background: var(--bg-surface); border: 1px solid var(--border-default);
  border-radius: 20px; padding: 40px; width: 100%; max-width: 400px;
  animation: slide-up 0.3s var(--ease-out) both;
}
.signin-logo { display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 28px; }
.signin-logo-icon { font-size: 28px; }
.signin-logo-text {
  font-weight: 800; font-size: 22px; letter-spacing: 0.12em;
  background: var(--grad-logo);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.signin-headline { text-align: center; margin-bottom: 28px; }
.signin-headline h2 { font-size: 22px; font-weight: 800; margin-bottom: 6px; }
.signin-headline p { color: var(--text-muted); font-size: 14px; }
.signin-field { margin-bottom: 14px; }
.signin-field label { display: block; font-size: 12px; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px; letter-spacing: 0.04em; text-transform: uppercase; }
.signin-input {
  width: 100%; background: var(--bg-inset); border: 1px solid var(--border-muted);
  border-radius: var(--r-md); padding: 11px 14px; color: var(--text-primary);
  font-size: 14px; outline: none; transition: border-color var(--dur-fast);
}
.signin-input:focus { border-color: var(--accent-border); }
.signin-input::placeholder { color: var(--text-dim); }
.signin-forgot { text-align: right; margin-bottom: 20px; }
.signin-forgot a { font-size: 12px; color: var(--accent-text); cursor: pointer; }
.signin-forgot a:hover { text-decoration: underline; }
.btn-signin-submit {
  width: 100%; background: var(--grad-accent); color: #fff;
  border-radius: var(--r-md); padding: 13px; font-size: 15px; font-weight: 700;
  transition: opacity var(--dur-fast), transform var(--dur-fast); margin-bottom: 16px;
}
.btn-signin-submit:hover { opacity: 0.88; }
.btn-signin-submit:active { transform: scale(0.98); }
.signin-divider { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
.signin-divider::before, .signin-divider::after { content: ''; flex: 1; height: 1px; background: var(--border-default); }
.signin-divider span { font-size: 12px; color: var(--text-muted); }
.btn-google {
  width: 100%; background: var(--bg-elevated); border: 1px solid var(--border-strong);
  color: var(--text-secondary); border-radius: var(--r-md); padding: 11px;
  font-size: 14px; font-weight: 500; display: flex; align-items: center; justify-content: center; gap: 10px;
  transition: all var(--dur-fast); margin-bottom: 20px;
}
.btn-google:hover { background: var(--border-muted); color: var(--text-primary); }
.signin-footer { text-align: center; font-size: 13px; color: var(--text-muted); }
.signin-footer a { color: var(--accent-text); cursor: pointer; }
.signin-footer a:hover { text-decoration: underline; }
.signin-success {
  text-align: center; padding: 40px 20px;
  animation: slide-up 0.3s var(--ease-out) both;
}
.signin-success-icon { font-size: 56px; margin-bottom: 16px; }
.signin-success h3 { font-size: 22px; font-weight: 800; margin-bottom: 8px; }
.signin-success p { color: var(--text-muted); margin-bottom: 24px; font-size: 14px; }
.btn-continue {
  background: var(--grad-accent); color: #fff; border-radius: var(--r-md);
  padding: 11px 28px; font-size: 14px; font-weight: 700;
  transition: opacity var(--dur-fast);
}
.btn-continue:hover { opacity: 0.88; }

/* ── FOOTER ── */
.cl-footer {
  background: var(--bg-surface); border-top: 1px solid var(--border-default); margin-top: 40px;
}
.cl-footer-inner {
  max-width: 1200px; margin: 0 auto; padding: 28px 24px;
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;
}
.cl-footer-copy { color: var(--text-muted); font-size: 12px; }
.cl-footer-links { display: flex; gap: 20px; }
.cl-footer-links a { color: var(--text-muted); font-size: 12px; }
.cl-footer-links a:hover { color: var(--text-secondary); }

/* ── RESPONSIVE ── */
@media (max-width: 768px) {
  .cl-header-inner { padding: 0 16px; }
  .cl-nav { display: none; }
  .cl-hero { height: 340px; }
  .cl-hero-title { font-size: 26px; }
  .cl-hero-content { padding: 0 18px 28px; }
  .cl-main { padding: 20px 16px 40px; }
  .cl-search { max-width: 100%; }
  .cl-movie-grid { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
  .modal-inner { flex-direction: column; }
  .modal-poster { width: 100%; }
  .modal-poster img { height: 200px; }
  .tv-grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 12px; }
  .cl-footer-inner { flex-direction: column; text-align: center; }
  .download-actions { flex-direction: column; }
}
@media (max-width: 480px) {
  .cl-hero-title { font-size: 20px; }
  .cl-hero-actions { flex-direction: column; }
  .cl-movie-grid { grid-template-columns: 1fr 1fr; }
  .tv-grid { grid-template-columns: 1fr 1fr; }
  .signin-card { padding: 28px 20px; }
  .dl-stats { flex-direction: column; }
}
`;

/* ─── DATA ─── */
const genres = ["All","Action","Drama","Sci-Fi","Comedy","Thriller","Horror"];

const movies = [
  { id:1, title:"Jana Nayagan", genre:"Action", year:2026, rating:9.0, duration:"2h 44m", size:"4.2 GB", quality:["4K","1080p","720p"], poster:"https://lk-aps.bmscdn.com/iedb/movies/images/mobile/listing/xxlarge/jana-nayagan-et00005900-23-10-2025-10-14-10.jpg", description:"Clash of ideologies — one fights for the people, the other prospers through control. Years later, a child's silent fear reignites the conflict.", featured:true, language:"Tamil" },
  { id:2, title:"With Love", genre:"Drama", year:2026, rating:7.6, duration:"2h 20m", size:"2.8 GB", quality:["1080p","720p"], poster:"https://moviekoop.com/Images/Cover_Photos/With-love-Tamil-2026.jpg", description:"A seasoned detective must unravel a conspiracy buried beneath decades of lies before the city tears itself apart.", featured:false, language:"Tamil" },
  { id:3, title:"Parasakthi", genre:"Drama", year:2026, rating:8.7, duration:"2h 42m", size:"3.1 GB", quality:["4K","1080p","720p"], poster:"https://th.bing.com/th/id/OIP.t7Lt6NMRpOo8mcYi1aBapwHaEM?w=262&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3", description:"The filmmaker depicts the 1965 Anti-Hindi Imposition agitations in Tamil Nadu, bringing to life a significant historical event.", featured:false, language:"Tamil" },
  { id:4, title:"LIK", genre:"Sci-Fi", year:2024, rating:7.5, duration:"3h 00m", size:"5.1 GB", quality:["4K","1080p"], poster:"https://tse3.mm.bing.net/th/id/OIP.YvSsUP_dyyIBKusSK38AYgHaDt?rs=1&pid=ImgDetMain&o=7&rm=3", description:"A man who believes in old-school romance meets a woman embracing tech-driven dating. Their growing relationship challenges modern love norms.", featured:false, language:"Tamil" },
  { id:5, title:"Youth", genre:"Comedy", year:2026, rating:8.2, duration:"2h 21m", size:"2.2 GB", quality:["1080p","720p"], poster:"https://assets-in.bmscdn.com/discovery-catalog/events/et00492178-wtbtzjgsvd-landscape.jpg", description:"Fifteen-year-old Praveen enters adolescence determined to find true love before school ends. Through heartbreaks, he discovers love's real meaning.", featured:false, language:"Tamil" },
  { id:6, title:"Kaithi", genre:"Thriller", year:2024, rating:7.8, duration:"1h 58m", size:"2.6 GB", quality:["1080p","720p"], poster:"https://indianewengland.com/wp-content/uploads/2020/02/Kaithi.jpg", description:"A family moves into a smart home that seems to know their deepest fears — and it's learning how to use them.", featured:false, language:"Tamil" },
];

const tvShows = [
  { id:1, title:"Stranger Things", genre:"Sci-Fi", seasons:4, rating:8.7, desc:"A group of kids in 1980s Indiana uncover supernatural mysteries connected to a terrifying alternate dimension.", poster:"https://images.unsplash.com/photo-1517602302552-471fe67acf66?w=600" },
  { id:2, title:"Money Heist", genre:"Thriller", seasons:5, rating:8.2, desc:"A criminal mastermind orchestrates two of the most daring heists ever attempted, gathering a crew of thieves.", poster:"https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600" },
  { id:3, title:"Dark", genre:"Sci-Fi", seasons:3, rating:8.8, desc:"A family saga with a supernatural twist, set in a German town where the disappearance of children reveals a time travel conspiracy.", poster:"https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600" },
  { id:4, title:"Breaking Bad", genre:"Drama", seasons:5, rating:9.5, desc:"A chemistry teacher diagnosed with cancer turns to producing methamphetamine with a former student to secure his family's future.", poster:"https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=600" },
  { id:5, title:"The Crown", genre:"Drama", seasons:6, rating:8.1, desc:"The story of Queen Elizabeth II's reign, the events that shaped the second half of the twentieth century.", poster:"https://images.unsplash.com/photo-1564596823821-79b3d0e49903?w=600" },
  { id:6, title:"Squid Game", genre:"Thriller", seasons:2, rating:8.0, desc:"Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a deadly game unfolds.", poster:"https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=600" },
];

/* ─── HELPERS ─── */
function StarRating({ rating }) {
  const filled = Math.round(rating / 2);
  return (
    <span className="star-rating">
      {[1,2,3,4,5].map(s => <span key={s} className={`star${s<=filled?" filled":""}`}>★</span>)}
      <span className="rating-value">{rating.toFixed(1)}</span>
    </span>
  );
}

function QualityBadge({ label }) {
  const cls = label==="4K"?"badge-4k":label==="1080p"?"badge-1080p":"badge-720p";
  return <span className={`quality-badge ${cls}`}>{label}</span>;
}

function useDownloadState() {
  const [downloads, setDownloads] = useState({});
  const update = (id, patch) =>
    setDownloads(prev => ({ ...prev, [id]: { ...(prev[id]||{}), ...patch } }));
  return { downloads, update };
}

/* ─── DOWNLOAD MODAL ─── */
function DownloadModal({ movie, onClose, downloads, update }) {
  const [selectedQuality, setSelectedQuality] = useState(movie.quality[0]);
  const [folderPath, setFolderPath] = useState("E:\\CineLoad\\Downloads");
  const downloadKey = `${movie.id}-${selectedQuality}`;
  const dl = downloads[downloadKey] || { status:"idle", progress:0 };
  const intervalRef = useRef(null);

  const selectFolder = async () => {
    if (window.showDirectoryPicker) {
      try {
        const dir = await window.showDirectoryPicker({ mode:"readwrite" });
        setFolderPath(dir.name);
      } catch {}
    }
  };

  const startDownload = () => {
    update(downloadKey, { status:"downloading", progress:0 });
    let p = 0;
    intervalRef.current = setInterval(() => {
      p += Math.random()*4+1;
      if (p >= 100) { p=100; clearInterval(intervalRef.current); update(downloadKey,{status:"done",progress:100}); }
      else update(downloadKey,{progress:Math.round(p)});
    }, 120);
  };

  useEffect(() => () => clearInterval(intervalRef.current), []);

  const fileName = movie.title.replace(/\s+/g,"_").toLowerCase()+`_${selectedQuality.replace("p","")}.mkv`;
  const qualityCls = (q) => {
    if (selectedQuality!==q) return "";
    return q==="4K"?"active-4k":q==="1080p"?"active-1080p":"active-720p";
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={e=>e.stopPropagation()}>
        <div className="modal-inner">
          <div className="modal-poster">
            <img src={movie.poster} alt={movie.title} />
          </div>
          <div style={{flex:1,minWidth:0}}>
            <div className="modal-header">
              <div>
                <div className="modal-title">{movie.title}</div>
                <StarRating rating={movie.rating} />
              </div>
              <button className="modal-close" onClick={onClose}>✕</button>
            </div>
            <div className="modal-info">
              <div className="modal-specs">
                <span>📅 {movie.year}</span>
                <span>⏱ {movie.duration}</span>
                <span>🌐 {movie.language}</span>
                <span>🎭 {movie.genre}</span>
              </div>
              <p className="modal-desc">{movie.description}</p>
              <div className="quality-label">Select Quality</div>
              <div className="quality-options">
                {movie.quality.map(q => (
                  <button key={q} className={`quality-btn ${qualityCls(q)}`} onClick={()=>setSelectedQuality(q)}>{q}</button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="modal-download-section">
          <div className="section-label">Save Location</div>
          <div className="folder-row">
            <div className="folder-display">
              <span>📁</span>
              <span className={`folder-path ${folderPath?"set":"empty"}`}>{folderPath||"No folder selected"}</span>
            </div>
            <button className="btn-browse" onClick={selectFolder}>Browse</button>
          </div>
          <div className="output-row">
            <div>
              <div className="output-label">Output File</div>
              <div className="output-path">{folderPath}\\{fileName}</div>
            </div>
            <div className="output-size">{movie.size}</div>
          </div>

          {(dl.status==="downloading"||dl.status==="done") && (
            <div className="progress-wrapper">
              <div className="progress-meta">
                <span>{dl.status==="done"?"Complete":"Downloading…"}</span>
                <span>{dl.progress}%</span>
              </div>
              <div className="progress-track">
                <div className={`progress-fill ${dl.status==="done"?"complete":"in-progress"}`} style={{width:`${dl.progress}%`}} />
              </div>
            </div>
          )}

          <div className="download-actions">
            {dl.status==="done" ? (
              <>
                <button className="btn-download-main saved">✓ Saved to Device</button>
                <button className="btn-download-again" onClick={()=>update(downloadKey,{status:"idle",progress:0})}>Again</button>
              </>
            ) : dl.status==="downloading" ? (
              <button className="btn-cancel" onClick={()=>{clearInterval(intervalRef.current);update(downloadKey,{status:"idle",progress:0});}}>✕ Cancel</button>
            ) : (
              <button className="btn-download-main" onClick={startDownload}>
                ↓ Download {selectedQuality} · {movie.size}
              </button>
            )}
          </div>
          <p className="modal-disclaimer">✓ Official release &nbsp;·&nbsp; ✓ No malware &nbsp;·&nbsp; ✓ Personal use only</p>
        </div>
      </div>
    </div>
  );
}

/* ─── MOVIE CARD ─── */
function MovieCard({ movie, onClick, downloads }) {
  const hasActive = movie.quality.some(q=>downloads[`${movie.id}-${q}`]?.status==="downloading");
  const hasDone   = movie.quality.some(q=>downloads[`${movie.id}-${q}`]?.status==="done");
  const statusClass = hasDone?"status-saved":hasActive?"status-downloading":"";

  return (
    <div className={`movie-card ${statusClass}`} onClick={()=>onClick(movie)}>
      <div className="card-poster">
        <img src={movie.poster} alt={movie.title} />
        <div className="card-poster-gradient" />
        <div className="card-badges">{movie.quality.map(q=><QualityBadge key={q} label={q}/>)}</div>
        {hasDone && <span className="card-status-chip chip-saved">✓ Saved</span>}
        {hasActive && !hasDone && <span className="card-status-chip chip-downloading">↓ Downloading</span>}
        <span className="card-play-btn">▶ Details</span>
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span className="genre-tag">{movie.genre}</span>
          <span className="card-year">{movie.year}</span>
        </div>
        <h3 className="card-title">{movie.title}</h3>
        <StarRating rating={movie.rating} />
        <p className="card-desc">{movie.description}</p>
        <div className="card-footer">
          <span className="file-info">⏱ {movie.duration} · 💾 {movie.size}</span>
          <button className="btn-download" onClick={e=>{e.stopPropagation();onClick(movie);}}>↓ Save</button>
        </div>
      </div>
    </div>
  );
}

/* ─── MOVIES PAGE ─── */
function MoviesPage({ downloads, update, onDownload }) {
  const [activeGenre, setActiveGenre] = useState("All");
  const [search, setSearch] = useState("");
  const featured = movies.find(m=>m.featured);
  const filtered = movies.filter(m=>{
    const g = activeGenre==="All"||m.genre===activeGenre;
    const s = m.title.toLowerCase().includes(search.toLowerCase());
    return g&&s;
  });

  return (
    <>
      {featured && (
        <section className="cl-hero">
          <div className="cl-hero-bg" style={{backgroundImage:`url(${featured.poster})`}} />
          <div className="cl-hero-overlay" />
          <div className="cl-hero-content">
            <span className="cl-hero-eyebrow">Featured Release</span>
            <h1 className="cl-hero-title">{featured.title}</h1>
            <p className="cl-hero-desc">{featured.description}</p>
            <div className="cl-hero-meta">
              <StarRating rating={featured.rating} />
              <span>{featured.year}</span>
              <span>{featured.duration}</span>
              {featured.quality.map(q=><QualityBadge key={q} label={q}/>)}
            </div>
            <div className="cl-hero-actions">
              <button className="btn-hero-download" onClick={()=>onDownload(featured)}>↓ Download Now</button>
              <button className="btn-hero-info" onClick={()=>onDownload(featured)}>More Info</button>
            </div>
          </div>
        </section>
      )}

      <main className="cl-main">
        <div className="cl-controls">
          <input className="cl-search" placeholder="Search movies…" value={search} onChange={e=>setSearch(e.target.value)} />
          <div className="cl-genre-row">
            {genres.map(g=>(
              <button key={g} className={`genre-btn${activeGenre===g?" active":""}`} onClick={()=>setActiveGenre(g)}>{g}</button>
            ))}
          </div>
        </div>
        <div className="cl-section-header">
          <h2 className="cl-section-title">Available Downloads</h2>
          <span className="cl-section-count">{filtered.length} titles</span>
        </div>
        <div className="cl-movie-grid">
          {filtered.map(movie=>(
            <MovieCard key={movie.id} movie={movie} onClick={onDownload} downloads={downloads} />
          ))}
        </div>
        {filtered.length===0 && (
          <div className="cl-empty">
            <span>🎞️</span>
            <p>No movies found. Try a different search or genre.</p>
          </div>
        )}
      </main>
    </>
  );
}

/* ─── TV SHOWS PAGE ─── */
function TVShowsPage() {
  return (
    <div className="tv-page">
      <h1>TV Shows</h1>
      <p className="tv-subtitle">Stream and download top international series</p>
      <div className="tv-grid">
        {tvShows.map(show=>(
          <div key={show.id} className="tv-card">
            <div className="tv-card-img">
              <img src={show.poster} alt={show.title} />
              <div className="tv-card-img-overlay" />
            </div>
            <div className="tv-card-body">
              <div className="tv-card-meta">
                <span className="tv-tag">{show.genre}</span>
                <StarRating rating={show.rating} />
              </div>
              <h3 className="tv-card-title">{show.title}</h3>
              <p className="tv-card-desc">{show.desc}</p>
              <div className="tv-card-footer">
                <span className="tv-seasons">{show.seasons} Seasons</span>
                <button className="btn-watch">▶ Watch</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── DOWNLOADS PAGE ─── */
function DownloadsPage({ downloads }) {
  const savedMovies = movies.filter(m=>m.quality.some(q=>downloads[`${m.id}-${q}`]?.status==="done"));
  const savedQualities = (movie) => movie.quality.filter(q=>downloads[`${movie.id}-${q}`]?.status==="done");
  const totalGB = savedMovies.reduce((acc,m)=>acc+parseFloat(m.size),0).toFixed(1);

  return (
    <div className="dl-page">
      <h1>My Downloads</h1>
      <p className="dl-subtitle">Your saved movies available for offline viewing</p>

      <div className="dl-stats">
        <div className="dl-stat">
          <div className="dl-stat-val">{savedMovies.length}</div>
          <div className="dl-stat-label">Movies Saved</div>
        </div>
        <div className="dl-stat">
          <div className="dl-stat-val">{totalGB} GB</div>
          <div className="dl-stat-label">Storage Used</div>
        </div>
        <div className="dl-stat">
          <div className="dl-stat-val">HD</div>
          <div className="dl-stat-label">Avg Quality</div>
        </div>
      </div>

      {savedMovies.length===0 ? (
        <div className="dl-empty">
          <span className="dl-empty-icon">📥</span>
          <h3>No downloads yet</h3>
          <p>Head to Movies and download your first title to watch offline.</p>
        </div>
      ) : (
        <div className="dl-list">
          {savedMovies.map(movie=>(
            <div key={movie.id} className="dl-item">
              <img className="dl-item-poster" src={movie.poster} alt={movie.title} />
              <div className="dl-item-info">
                <div className="dl-item-title">{movie.title}</div>
                <div className="dl-item-meta">
                  <span>📅 {movie.year}</span>
                  <span>⏱ {movie.duration}</span>
                  <span>💾 {movie.size}</span>
                  <span>🌐 {movie.language}</span>
                </div>
                <div className="dl-item-quality">
                  {savedQualities(movie).map(q=><QualityBadge key={q} label={q}/>)}
                </div>
              </div>
              <span className="dl-badge-saved">✓ Saved</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── SIGN IN PAGE ─── */
function SignInPage({ onSignIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);

  const handleLogin = () => {
    if (email && password) { setSuccess(true); setTimeout(()=>onSignIn(email),1500); }
  };

  if (success) {
    return (
      <div className="signin-page">
        <div className="signin-card">
          <div className="signin-success">
            <div className="signin-success-icon">🎬</div>
            <h3>Welcome back!</h3>
            <p>Signed in as {email}</p>
            <button className="btn-continue" onClick={()=>onSignIn(email)}>Start Watching →</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="signin-page">
      <div className="signin-card">
        <div className="signin-logo">
          <span className="signin-logo-icon">🎬</span>
          <span className="signin-logo-text">CINELOAD</span>
        </div>
        <div className="signin-headline">
          <h2>Welcome back</h2>
          <p>Sign in to access your downloads and watchlist</p>
        </div>

        <div className="signin-field">
          <label>Email</label>
          <input className="signin-input" type="email" placeholder="you@email.com" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="signin-field">
          <label>Password</label>
          <input className="signin-input" type="password" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleLogin()} />
        </div>
        <div className="signin-forgot"><a>Forgot password?</a></div>

        <button className="btn-signin-submit" onClick={handleLogin}>Sign In</button>

        <div className="signin-divider"><span>or</span></div>
        <button className="btn-google">
          <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          Continue with Google
        </button>

        <p className="signin-footer">Don't have an account? <a>Create one free</a></p>
      </div>
    </div>
  );
}

/* ─── ROOT APP ─── */
export default function App() {
  const [page, setPage] = useState("movies");
  const [user, setUser] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const { downloads, update } = useDownloadState();

  const totalSaved = movies.filter(m=>m.quality.some(q=>downloads[`${m.id}-${q}`]?.status==="done")).length;

  const handleSignIn = (email) => {
    setUser(email);
    setPage("movies");
  };

  const navItems = [
    { id:"movies",    label:"Movies" },
    { id:"tvshows",   label:"TV Shows" },
    { id:"downloads", label:`My Downloads${totalSaved>0?` (${totalSaved})`:""}`},
  ];

  return (
    <>
      <style>{CSS}</style>

      <header className="cl-header">
        <div className="cl-header-inner">
          <div className="cl-logo" onClick={()=>setPage("movies")}>
            <span className="cl-logo-icon">🎬</span>
            <span className="cl-logo-text">CINELOAD</span>
          </div>
          <nav className="cl-nav">
            {navItems.map(n=>(
              <button key={n.id} className={`cl-nav-btn${page===n.id?" active":""}`} onClick={()=>setPage(n.id)}>{n.label}</button>
            ))}
          </nav>
          {user ? (
            <button className="cl-btn-signout" onClick={()=>setUser(null)}>👤 {user.split("@")[0]}</button>
          ) : (
            <button className="cl-btn-signin" onClick={()=>setPage("signin")}>Sign In</button>
          )}
        </div>
      </header>

      {page==="movies"    && <MoviesPage downloads={downloads} update={update} onDownload={setSelectedMovie} />}
      {page==="tvshows"   && <TVShowsPage />}
      {page==="downloads" && <DownloadsPage downloads={downloads} />}
      {page==="signin"    && <SignInPage onSignIn={handleSignIn} />}

      <footer className="cl-footer">
        <div className="cl-footer-inner">
          <div className="cl-logo">
            <span className="cl-logo-icon">🎬</span>
            <span className="cl-logo-text">CINELOAD</span>
          </div>
          <p className="cl-footer-copy">© 2026 CineLoad. Content licensed for personal offline use only.</p>
          <div className="cl-footer-links">
            {["Terms","Privacy","DMCA","Support"].map(l=><a key={l} href="#">{l}</a>)}
          </div>
        </div>
      </footer>

      {selectedMovie && (
        <DownloadModal movie={selectedMovie} onClose={()=>setSelectedMovie(null)} downloads={downloads} update={update} />
      )}
    </>
  );
}
