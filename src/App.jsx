
import { useState, useRef, useEffect, useCallback } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --bg: #08080f; --bg2: #0f0f1a; --bg3: #161624; --bg4: #1c1c2e;
  --bdr: #222236; --bdr2: #2e2e48; --bdr3: #3e3e5e;
  --t1: #e8e8f4; --t2: #9090aa; --t3: #606078; --t4: #3a3a52;
  --acc: #6c3fff; --acc2: #8b5cf6; --acc-bg: #1a1538; --acc-t: #a78bfa;
  --gold: #f59e0b; --blue: #3b82f6; --green: #22c55e; --red: #f87171;
  --r1:4px; --r2:8px; --r3:12px; --r4:16px; --r5:20px;
}
html,body { background:var(--bg); color:var(--t1); font-family:'Inter',sans-serif; -webkit-font-smoothing:antialiased; min-height:100vh; }
::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:var(--bg)} ::-webkit-scrollbar-thumb{background:var(--bdr2);border-radius:2px}
button{font-family:inherit;cursor:pointer;border:none;background:none;}
img{display:block;max-width:100%;}

/* NAV */
.nav{position:sticky;top:0;z-index:100;background:rgba(8,8,15,0.95);backdrop-filter:blur(16px);border-bottom:1px solid var(--bdr);}
.nav-in{max-width:1280px;margin:0 auto;padding:0 20px;height:56px;display:flex;align-items:center;gap:16px;}
.logo{display:flex;align-items:center;gap:8px;cursor:pointer;flex-shrink:0;}
.logo-icon{width:28px;height:28px;background:linear-gradient(135deg,#6c3fff,#a855f7);border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:14px;}
.logo-text{font-weight:800;font-size:16px;letter-spacing:.1em;background:linear-gradient(90deg,#a78bfa,#60a5fa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.nav-links{display:flex;gap:2px;flex:1;}
.nl{color:var(--t3);font-size:13px;font-weight:500;padding:6px 12px;border-radius:var(--r2);transition:all .15s;cursor:pointer;}
.nl:hover{color:var(--t2);background:var(--bg3);}
.nl.on{color:var(--acc-t);background:var(--acc-bg);}
.nav-user{margin-left:auto;display:flex;align-items:center;gap:8px;}
.btn-si{background:linear-gradient(135deg,#6c3fff,#a855f7);color:#fff;border-radius:var(--r2);padding:7px 16px;font-size:13px;font-weight:600;transition:opacity .15s;}
.btn-si:hover{opacity:.85;}
.btn-so{background:var(--bg3);border:1px solid var(--bdr2);color:var(--t2);border-radius:var(--r2);padding:7px 14px;font-size:13px;font-weight:500;transition:background .15s;}
.btn-so:hover{background:var(--bdr);}

/* HERO */
.hero{position:relative;height:440px;overflow:hidden;display:flex;align-items:flex-end;}
.hero-bg{position:absolute;inset:0;background-size:cover;background-position:center;filter:blur(3px) saturate(.6);transform:scale(1.08);}
.hero-ov{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(8,8,15,.2) 0%,rgba(8,8,15,.98) 100%);}
.hero-c{position:relative;z-index:1;padding:0 28px 36px;max-width:600px;}
.hero-tag{display:inline-block;background:linear-gradient(135deg,#6c3fff,#a855f7);color:#fff;border-radius:var(--r1);font-size:10px;font-weight:700;padding:3px 10px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:10px;}
.hero-title{font-size:36px;font-weight:800;color:#fff;line-height:1.1;margin-bottom:8px;text-shadow:0 2px 20px rgba(0,0,0,.5);}
.hero-desc{color:#aaa;font-size:13px;line-height:1.7;margin-bottom:12px;}
.hero-meta{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:18px;}
.hero-meta span{color:var(--t3);font-size:12px;}
.hero-btns{display:flex;gap:8px;}
.btn-hd{background:linear-gradient(135deg,#6c3fff,#a855f7);color:#fff;border-radius:var(--r2);padding:10px 22px;font-size:13px;font-weight:700;transition:opacity .15s;}
.btn-hd:hover{opacity:.85;}
.btn-hi{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);color:var(--t1);border-radius:var(--r2);padding:10px 18px;font-size:13px;font-weight:600;transition:background .15s;}
.btn-hi:hover{background:rgba(255,255,255,.12);}

/* MAIN */
.main{max-width:1280px;margin:0 auto;padding:28px 20px 60px;}
.controls{display:flex;flex-direction:column;gap:10px;margin-bottom:24px;}
.search{background:var(--bg2);border:1px solid var(--bdr2);border-radius:var(--r3);padding:9px 14px;color:var(--t1);font-size:13px;width:100%;max-width:340px;outline:none;transition:border-color .15s;}
.search:focus{border-color:var(--acc);}
.search::placeholder{color:var(--t4);}
.genres{display:flex;gap:6px;flex-wrap:wrap;}
.gb{background:var(--bg3);border:1px solid var(--bdr);color:var(--t3);border-radius:20px;padding:4px 13px;font-size:11px;font-weight:500;transition:all .15s;cursor:pointer;}
.gb:hover{border-color:var(--bdr3);color:var(--t2);}
.gb.on{background:var(--acc-bg);border-color:var(--acc);color:var(--acc-t);}
.sec-hdr{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:18px;}
.sec-title{font-size:18px;font-weight:700;}
.sec-cnt{font-size:12px;color:var(--t3);}

/* GRID */
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px;}
.card{background:var(--bg2);border-radius:var(--r4);border:1px solid var(--bdr);overflow:hidden;cursor:pointer;transition:transform .22s,border-color .15s,box-shadow .22s;}
.card:hover{transform:translateY(-4px);border-color:var(--bdr3);box-shadow:0 16px 48px rgba(0,0,0,.55);}
.card.saved{border-color:rgba(34,197,94,.35);}
.card.dling{border-color:rgba(59,130,246,.35);}
.poster{position:relative;aspect-ratio:2/3;overflow:hidden;}
.poster img{width:100%;height:100%;object-fit:cover;transition:transform .4s;}
.card:hover .poster img{transform:scale(1.05);}
.poster-g{position:absolute;inset:0;background:linear-gradient(to top,rgba(8,8,15,.9) 0%,transparent 55%);}
.badges{position:absolute;top:7px;left:7px;display:flex;gap:3px;flex-wrap:wrap;}
.qb{display:inline-block;font-size:10px;font-weight:700;letter-spacing:.04em;padding:1px 6px;border-radius:3px;border:1px solid;}
.q4k{color:var(--gold);background:rgba(245,158,11,.1);border-color:rgba(245,158,11,.3);}
.q1080{color:var(--blue);background:rgba(59,130,246,.1);border-color:rgba(59,130,246,.3);}
.q720{color:var(--t3);background:rgba(96,96,120,.1);border-color:rgba(96,96,120,.3);}
.status-chip{position:absolute;bottom:9px;left:9px;font-size:10px;font-weight:700;padding:2px 7px;border-radius:3px;}
.cs{background:rgba(34,197,94,.9);color:#fff;}
.cd{background:rgba(59,130,246,.9);color:#fff;}
.play-hint{position:absolute;bottom:9px;right:9px;background:linear-gradient(135deg,#6c3fff,#a855f7);color:#fff;border-radius:var(--r2);padding:3px 9px;font-size:10px;font-weight:700;opacity:0;transform:translateY(3px);transition:all .15s;}
.card:hover .play-hint{opacity:1;transform:translateY(0);}
.card-body{padding:10px;}
.card-meta{display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;}
.gtag{font-size:10px;font-weight:600;color:var(--acc-t);background:var(--acc-bg);padding:2px 7px;border-radius:20px;}
.cyear{font-size:10px;color:var(--t3);}
.card-title{font-size:13px;font-weight:700;margin:3px 0;color:var(--t1);}
.card-desc{font-size:11px;color:var(--t3);line-height:1.5;margin:4px 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
.card-foot{display:flex;justify-content:space-between;align-items:center;margin-top:7px;}
.finfo{font-size:10px;color:var(--t3);}
.btn-dl{background:linear-gradient(135deg,#6c3fff,#a855f7);color:#fff;border-radius:var(--r2);padding:3px 9px;font-size:10px;font-weight:700;transition:opacity .15s;}
.btn-dl:hover{opacity:.8;}
.stars{display:flex;align-items:center;gap:2px;}
.star{font-size:11px;color:var(--bg4);}
.star.f{color:var(--gold);}
.rv{font-size:11px;font-weight:600;color:var(--gold);margin-left:3px;}

/* MODAL */
.mbk{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.8);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;animation:fi .2s ease;}
@keyframes fi{from{opacity:0}to{opacity:1}}
.mbox{background:var(--bg2);border:1px solid var(--bdr2);border-radius:var(--r5);width:100%;max-width:580px;max-height:92vh;overflow-y:auto;animation:su .25s cubic-bezier(.22,1,.36,1);}
@keyframes su{from{transform:translateY(18px);opacity:0}to{transform:translateY(0);opacity:1}}
.m-inner{display:flex;}
.m-poster{width:150px;flex-shrink:0;}
.m-poster img{width:100%;height:100%;object-fit:cover;border-radius:var(--r5) 0 0 0;}
.m-info{flex:1;padding:16px;min-width:0;}
.m-hdr{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;}
.m-title{font-size:17px;font-weight:800;}
.m-close{width:26px;height:26px;border-radius:50%;background:var(--bg3);border:1px solid var(--bdr2);color:var(--t3);font-size:13px;display:flex;align-items:center;justify-content:center;transition:all .15s;flex-shrink:0;cursor:pointer;}
.m-close:hover{background:var(--bdr);color:var(--t1);}
.m-specs{display:flex;gap:10px;font-size:11px;color:var(--t3);margin:8px 0;flex-wrap:wrap;}
.m-desc{color:var(--t2);font-size:12px;line-height:1.6;margin:6px 0 12px;}
.ql{font-size:10px;font-weight:700;letter-spacing:.07em;color:var(--t3);text-transform:uppercase;margin-bottom:6px;}
.qopts{display:flex;gap:6px;margin-bottom:14px;}
.qbtn{background:transparent;border:1.5px solid var(--bdr2);color:var(--t3);border-radius:var(--r2);padding:4px 13px;font-size:12px;font-weight:700;transition:all .15s;cursor:pointer;}
.qbtn:hover{border-color:var(--bdr3);color:var(--t2);}
.qbtn.a4k{background:rgba(245,158,11,.1);border-color:var(--gold);color:var(--gold);}
.qbtn.a1080{background:rgba(59,130,246,.1);border-color:var(--blue);color:var(--blue);}
.qbtn.a720{background:rgba(96,96,120,.1);border-color:var(--t3);color:var(--t3);}
.m-dl{border-top:1px solid var(--bdr);padding:14px 16px 18px;background:rgba(8,8,15,.5);border-radius:0 0 var(--r5) var(--r5);}
.slbl{font-size:10px;font-weight:700;letter-spacing:.07em;color:var(--t3);text-transform:uppercase;margin-bottom:7px;}
.folder-row{display:flex;gap:7px;margin-bottom:12px;align-items:center;}
.fdisp{flex:1;background:var(--bg);border:1px solid var(--bdr2);border-radius:var(--r2);padding:7px 11px;display:flex;align-items:center;gap:7px;overflow:hidden;}
.fpath{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;color:var(--t2);}
.fpath.empty{color:var(--t4);}
.btn-br{background:var(--bg3);border:1px solid var(--bdr2);color:var(--t2);border-radius:var(--r2);padding:7px 12px;font-size:12px;font-weight:500;white-space:nowrap;transition:all .15s;cursor:pointer;}
.btn-br:hover{background:var(--bdr);color:var(--t1);}
.outrow{background:var(--bg);border:1px solid var(--bdr);border-radius:var(--r2);padding:9px 12px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;}
.olbl{font-size:10px;color:var(--t4);margin-bottom:2px;}
.opath{font-size:11px;color:var(--t3);font-family:monospace;word-break:break-all;}
.osize{font-size:12px;color:var(--gold);font-weight:600;white-space:nowrap;}
.prog-wrap{margin-bottom:10px;}
.prog-meta{display:flex;justify-content:space-between;font-size:11px;color:var(--t3);margin-bottom:5px;}
.prog-track{height:3px;background:var(--bdr);border-radius:3px;overflow:hidden;}
.prog-fill{height:100%;border-radius:3px;transition:width .1s linear;}
.prog-fill.ip{background:linear-gradient(90deg,#3b82f6,#8b5cf6);}
.prog-fill.done{background:var(--green);}
.dl-acts{display:flex;gap:8px;}
.btn-dlm{flex:1;background:linear-gradient(135deg,#6c3fff,#a855f7);border:none;color:#fff;border-radius:var(--r2);padding:10px 0;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:7px;transition:opacity .15s;cursor:pointer;}
.btn-dlm:hover{opacity:.85;}
.btn-dlm.saved{background:rgba(34,197,94,.15);color:var(--green);border:1px solid rgba(34,197,94,.3);cursor:default;pointer-events:none;}
.btn-can{flex:1;background:transparent;border:1px solid var(--red);color:var(--red);border-radius:var(--r2);padding:10px 0;font-size:13px;font-weight:600;transition:background .15s;cursor:pointer;}
.btn-can:hover{background:rgba(248,113,113,.07);}
.btn-again{background:var(--bg3);border:1px solid var(--bdr2);color:var(--t2);border-radius:var(--r2);padding:10px 16px;font-size:12px;cursor:pointer;transition:all .15s;}
.btn-again:hover{background:var(--bdr);}
.disc{text-align:center;color:var(--t4);font-size:10px;margin-top:8px;}
.spin{display:inline-block;width:12px;height:12px;border:2px solid rgba(255,255,255,.2);border-top-color:#fff;border-radius:50%;animation:sp .7s linear infinite;flex-shrink:0;}
@keyframes sp{to{transform:rotate(360deg)}}

/* TV */
.page{max-width:1280px;margin:0 auto;padding:36px 20px 60px;}
.page h1{font-size:26px;font-weight:800;margin-bottom:6px;}
.page-sub{color:var(--t3);margin-bottom:28px;font-size:13px;}
.tv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:16px;}
.tv-card{background:var(--bg2);border-radius:var(--r4);border:1px solid var(--bdr);overflow:hidden;cursor:pointer;transition:transform .22s,border-color .15s,box-shadow .22s;}
.tv-card:hover{transform:translateY(-4px);border-color:var(--bdr3);box-shadow:0 16px 48px rgba(0,0,0,.55);}
.tv-img{position:relative;aspect-ratio:16/9;overflow:hidden;}
.tv-img img{width:100%;height:100%;object-fit:cover;transition:transform .4s;}
.tv-card:hover .tv-img img{transform:scale(1.06);}
.tv-img-ov{position:absolute;inset:0;background:linear-gradient(to top,rgba(8,8,15,.8) 0%,transparent 60%);}
.tv-body{padding:12px;}
.tv-meta{display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;}
.tv-tag{font-size:10px;font-weight:600;color:var(--acc-t);background:var(--acc-bg);padding:2px 7px;border-radius:20px;}
.tv-title{font-size:14px;font-weight:700;margin-bottom:5px;}
.tv-desc{font-size:11px;color:var(--t3);line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
.tv-foot{display:flex;justify-content:space-between;align-items:center;margin-top:8px;}
.tv-seas{font-size:10px;color:var(--t3);}
.btn-watch{background:var(--bg3);border:1px solid var(--bdr2);color:var(--acc-t);border-radius:var(--r2);padding:3px 11px;font-size:10px;font-weight:600;transition:all .15s;cursor:pointer;}
.btn-watch:hover{background:var(--acc-bg);border-color:var(--acc);}

/* DOWNLOADS PAGE */
.dl-stats{display:flex;gap:12px;margin-bottom:28px;flex-wrap:wrap;}
.dl-stat{background:var(--bg2);border:1px solid var(--bdr);border-radius:var(--r3);padding:14px 20px;flex:1;min-width:120px;}
.dl-stat-v{font-size:22px;font-weight:800;color:var(--acc-t);}
.dl-stat-l{font-size:11px;color:var(--t3);margin-top:2px;}
.dl-empty{text-align:center;padding:70px 20px;}
.dl-empty-icon{font-size:48px;display:block;margin-bottom:14px;}
.dl-empty h3{font-size:18px;font-weight:700;margin-bottom:6px;}
.dl-empty p{color:var(--t3);font-size:13px;}
.dl-list{display:flex;flex-direction:column;gap:10px;}
.dl-item{background:var(--bg2);border:1px solid var(--bdr);border-radius:var(--r4);padding:14px 16px;display:flex;align-items:center;gap:14px;cursor:pointer;transition:border-color .15s;}
.dl-item:hover{border-color:var(--bdr3);}
.dl-poster{width:46px;height:64px;border-radius:var(--r2);object-fit:cover;flex-shrink:0;}
.dl-info{flex:1;min-width:0;}
.dl-title{font-size:14px;font-weight:700;margin-bottom:3px;}
.dl-meta{display:flex;gap:10px;align-items:center;flex-wrap:wrap;}
.dl-meta span{font-size:11px;color:var(--t3);}
.dl-q{margin-top:5px;display:flex;gap:5px;flex-wrap:wrap;}
.dl-saved{display:inline-flex;align-items:center;gap:5px;background:rgba(34,197,94,.1);border:1px solid rgba(34,197,94,.25);color:var(--green);border-radius:var(--r2);padding:4px 12px;font-size:12px;font-weight:600;white-space:nowrap;}
.btn-play-dl{background:linear-gradient(135deg,#6c3fff,#a855f7);color:#fff;border-radius:var(--r2);padding:6px 14px;font-size:12px;font-weight:700;transition:opacity .15s;cursor:pointer;flex-shrink:0;}
.btn-play-dl:hover{opacity:.85;}

/* VIDEO PLAYER */
.player-page{background:var(--bg);min-height:calc(100vh - 56px);}
.player-wrap{max-width:1100px;margin:0 auto;padding:24px 20px 60px;}
.player-back{display:flex;align-items:center;gap:8px;color:var(--t3);font-size:13px;cursor:pointer;margin-bottom:20px;transition:color .15s;background:none;border:none;}
.player-back:hover{color:var(--t1);}
.player-back span{font-size:18px;}
.player-container{position:relative;background:#000;border-radius:var(--r4);overflow:hidden;aspect-ratio:16/9;group cursor:none;}
.player-video-area{width:100%;height:100%;position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer;}
.player-thumbnail{width:100%;height:100%;object-fit:cover;position:absolute;inset:0;}
.player-center-btn{position:absolute;width:72px;height:72px;border-radius:50%;background:rgba(108,63,255,.85);border:3px solid rgba(255,255,255,.3);display:flex;align-items:center;justify-content:center;font-size:28px;color:#fff;transition:transform .18s,background .15s;z-index:2;}
.player-video-area:hover .player-center-btn{transform:scale(1.08);background:rgba(108,63,255,1);}
.player-center-btn.playing{background:rgba(0,0,0,.65);border-color:rgba(255,255,255,.2);}
.player-overlay{position:absolute;inset:0;background:linear-gradient(to bottom,transparent 60%,rgba(0,0,0,.85) 100%);pointer-events:none;}
.ctrl-bar{position:absolute;bottom:0;left:0;right:0;padding:8px 16px 14px;z-index:5;}
.progress-area{margin-bottom:8px;cursor:pointer;padding:6px 0;}
.prog-bg{height:4px;background:rgba(255,255,255,.15);border-radius:4px;position:relative;}
.prog-buf{position:absolute;top:0;left:0;height:100%;background:rgba(255,255,255,.25);border-radius:4px;transition:width .5s;}
.prog-curr{position:absolute;top:0;left:0;height:100%;background:linear-gradient(90deg,#6c3fff,#a855f7);border-radius:4px;transition:width .1s linear;}
.prog-thumb{position:absolute;top:50%;width:14px;height:14px;background:#fff;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 6px rgba(0,0,0,.5);transition:left .1s linear;}
.ctrl-row{display:flex;align-items:center;gap:8px;}
.ctrl-btn{width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.1);border:none;color:#fff;font-size:14px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background .15s;flex-shrink:0;}
.ctrl-btn:hover{background:rgba(255,255,255,.2);}
.ctrl-btn.lg{width:38px;height:38px;font-size:18px;}
.time-display{font-size:12px;color:rgba(255,255,255,.8);font-weight:500;margin-left:2px;white-space:nowrap;}
.vol-wrap{display:flex;align-items:center;gap:6px;}
.vol-slider{width:70px;height:3px;appearance:none;background:rgba(255,255,255,.2);border-radius:3px;outline:none;cursor:pointer;}
.vol-slider::-webkit-slider-thumb{appearance:none;width:12px;height:12px;border-radius:50%;background:#fff;cursor:pointer;}
.spacer{flex:1;}
.ctrl-right{display:flex;align-items:center;gap:6px;}
.qbadge{font-size:10px;font-weight:700;color:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.2);border-radius:3px;padding:1px 6px;}
.speed-btn{font-size:11px;font-weight:700;color:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.2);border-radius:var(--r1);padding:3px 7px;cursor:pointer;background:transparent;transition:all .15s;}
.speed-btn:hover{background:rgba(255,255,255,.1);color:#fff;}
.fullscreen-btn{width:32px;height:32px;border-radius:var(--r1);background:rgba(255,255,255,.1);border:none;color:#fff;font-size:14px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background .15s;}
.fullscreen-btn:hover{background:rgba(255,255,255,.2);}
.player-info{padding:20px 0 0;}
.pi-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;}
.pi-title{font-size:22px;font-weight:800;}
.pi-right{display:flex;align-items:center;gap:10px;}
.pi-meta{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-bottom:10px;}
.pi-meta span{font-size:13px;color:var(--t3);}
.pi-desc{color:var(--t2);font-size:14px;line-height:1.65;}
.up-next{margin-top:32px;}
.un-title{font-size:16px;font-weight:700;margin-bottom:14px;}
.un-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;}
.un-card{cursor:pointer;border-radius:var(--r3);overflow:hidden;border:1px solid var(--bdr);background:var(--bg2);transition:transform .2s,border-color .15s;}
.un-card:hover{transform:translateY(-2px);border-color:var(--bdr3);}
.un-img{aspect-ratio:2/3;overflow:hidden;}
.un-img img{width:100%;height:100%;object-fit:cover;transition:transform .3s;}
.un-card:hover .un-img img{transform:scale(1.05);}
.un-info{padding:8px;}
.un-name{font-size:12px;font-weight:700;margin-bottom:2px;}
.un-year{font-size:10px;color:var(--t3);}

/* SIGNIN */
.si-page{min-height:calc(100vh - 56px);display:flex;align-items:center;justify-content:center;padding:40px 20px;}
.si-card{background:var(--bg2);border:1px solid var(--bdr);border-radius:var(--r5);padding:36px;width:100%;max-width:380px;animation:su .3s cubic-bezier(.22,1,.36,1);}
.si-logo{display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:24px;}
.si-logo-icon{width:36px;height:36px;background:linear-gradient(135deg,#6c3fff,#a855f7);border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:18px;}
.si-logo-text{font-weight:800;font-size:20px;letter-spacing:.1em;background:linear-gradient(90deg,#a78bfa,#60a5fa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.si-hl{text-align:center;margin-bottom:24px;}
.si-hl h2{font-size:20px;font-weight:800;margin-bottom:5px;}
.si-hl p{color:var(--t3);font-size:13px;}
.si-field{margin-bottom:12px;}
.si-field label{display:block;font-size:11px;font-weight:600;color:var(--t2);margin-bottom:5px;letter-spacing:.04em;text-transform:uppercase;}
.si-input{width:100%;background:var(--bg);border:1px solid var(--bdr2);border-radius:var(--r2);padding:10px 12px;color:var(--t1);font-size:13px;outline:none;transition:border-color .15s;}
.si-input:focus{border-color:var(--acc);}
.si-input::placeholder{color:var(--t4);}
.si-forgot{text-align:right;margin-bottom:18px;}
.si-forgot a{font-size:11px;color:var(--acc-t);cursor:pointer;}
.btn-si-sub{width:100%;background:linear-gradient(135deg,#6c3fff,#a855f7);color:#fff;border-radius:var(--r2);padding:12px;font-size:14px;font-weight:700;transition:opacity .15s;margin-bottom:14px;cursor:pointer;}
.btn-si-sub:hover{opacity:.85;}
.si-div{display:flex;align-items:center;gap:10px;margin-bottom:14px;}
.si-div::before,.si-div::after{content:'';flex:1;height:1px;background:var(--bdr);}
.si-div span{font-size:11px;color:var(--t3);}
.btn-gg{width:100%;background:var(--bg3);border:1px solid var(--bdr2);color:var(--t2);border-radius:var(--r2);padding:10px;font-size:13px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:9px;transition:all .15s;margin-bottom:18px;cursor:pointer;}
.btn-gg:hover{background:var(--bdr);color:var(--t1);}
.si-foot{text-align:center;font-size:12px;color:var(--t3);}
.si-foot a{color:var(--acc-t);cursor:pointer;}
.si-success{text-align:center;padding:36px 16px;}
.si-success-icon{font-size:48px;margin-bottom:14px;}
.si-success h3{font-size:20px;font-weight:800;margin-bottom:6px;}
.si-success p{color:var(--t3);margin-bottom:20px;font-size:13px;}
.btn-cont{background:linear-gradient(135deg,#6c3fff,#a855f7);color:#fff;border-radius:var(--r2);padding:10px 26px;font-size:13px;font-weight:700;transition:opacity .15s;cursor:pointer;}
.btn-cont:hover{opacity:.85;}

/* FOOTER */
.footer{background:var(--bg2);border-top:1px solid var(--bdr);margin-top:40px;}
.footer-in{max-width:1280px;margin:0 auto;padding:24px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;}
.footer-copy{color:var(--t3);font-size:11px;}
.footer-links{display:flex;gap:16px;}
.footer-links a{color:var(--t3);font-size:11px;cursor:pointer;transition:color .15s;}
.footer-links a:hover{color:var(--t2);}

/* EMPTY */
.empty{text-align:center;padding:70px 20px;}
.empty span{font-size:44px;display:block;margin-bottom:14px;}
.empty p{color:var(--t3);font-size:13px;}

@media(max-width:768px){
  .m-inner{flex-direction:column;}
  .m-poster{width:100%;}
  .m-poster img{height:180px;}
  .grid{grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:10px;}
  .hero{height:320px;}
  .hero-title{font-size:24px;}
  .hero-c{padding:0 16px 24px;}
  .dl-acts{flex-direction:column;}
}
@media(max-width:480px){
  .grid{grid-template-columns:1fr 1fr;}
  .tv-grid{grid-template-columns:1fr 1fr;}
  .hero-title{font-size:20px;}
  .si-card{padding:26px 18px;}
}
`;

const GENRES = ["All","Action","Drama","Sci-Fi","Comedy","Thriller","Horror"];

const MOVIES = [
  { id:1, title:"Jana Nayagan", genre:"Action", year:2026, rating:9.0, duration:"2h 44m", size:"4.2 GB", quality:["4K","1080p","720p"], poster:"https://lk-aps.bmscdn.com/iedb/movies/images/mobile/listing/xxlarge/jana-nayagan-et00005900-23-10-2025-10-14-10.jpg", desc:"Clash of ideologies — one fights for the people, the other prospers through control. Years later, a child's silent fear reignites the conflict.", featured:true, lang:"Tamil" },
  { id:2, title:"With Love", genre:"Drama", year:2026, rating:7.6, duration:"2h 20m", size:"2.8 GB", quality:["1080p","720p"], poster:"https://moviekoop.com/Images/Cover_Photos/With-love-Tamil-2026.jpg", desc:"A seasoned detective must unravel a conspiracy buried beneath decades of lies before the city tears itself apart.", featured:false, lang:"Tamil" },
  { id:3, title:"Parasakthi", genre:"Drama", year:2026, rating:8.7, duration:"2h 42m", size:"3.1 GB", quality:["4K","1080p","720p"], poster:"https://th.bing.com/th/id/OIP.t7Lt6NMRpOo8mcYi1aBapwHaEM?w=262&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3", desc:"The filmmaker depicts the 1965 Anti-Hindi Imposition agitations in Tamil Nadu, bringing to life a significant historical event.", featured:false, lang:"Tamil" },
  { id:4, title:"LIK", genre:"Sci-Fi", year:2024, rating:7.5, duration:"3h 00m", size:"5.1 GB", quality:["4K","1080p"], poster:"https://tse3.mm.bing.net/th/id/OIP.YvSsUP_dyyIBKusSK38AYgHaDt?rs=1&pid=ImgDetMain&o=7&rm=3", desc:"A man who believes in old-school romance meets a woman embracing tech-driven dating. Their growing relationship challenges modern love norms.", featured:false, lang:"Tamil" },
  { id:5, title:"Youth", genre:"Comedy", year:2026, rating:8.2, duration:"2h 21m", size:"2.2 GB", quality:["1080p","720p"], poster:"https://assets-in.bmscdn.com/discovery-catalog/events/et00492178-wtbtzjgsvd-landscape.jpg", desc:"Fifteen-year-old Praveen enters adolescence determined to find true love before school ends. Through heartbreaks, he discovers love's real meaning.", featured:false, lang:"Tamil" },
  { id:6, title:"Kaithi", genre:"Thriller", year:2024, rating:7.8, duration:"1h 58m", size:"2.6 GB", quality:["1080p","720p"], poster:"https://indianewengland.com/wp-content/uploads/2020/02/Kaithi.jpg", desc:"A family moves into a smart home that seems to know their deepest fears — and it's learning how to use them.", featured:false, lang:"Tamil" },
];

const TV_SHOWS = [
  { id:1, title:"Stranger Things", genre:"Sci-Fi", seasons:4, rating:8.7, desc:"A group of kids in 1980s Indiana uncover supernatural mysteries connected to a terrifying alternate dimension.", poster:"https://images.unsplash.com/photo-1517602302552-471fe67acf66?w=600" },
  { id:2, title:"Money Heist", genre:"Thriller", seasons:5, rating:8.2, desc:"A criminal mastermind orchestrates two of the most daring heists ever attempted, gathering a crew of thieves.", poster:"https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600" },
  { id:3, title:"Dark", genre:"Sci-Fi", seasons:3, rating:8.8, desc:"A family saga with a supernatural twist, set in a German town where the disappearance of children reveals a time travel conspiracy.", poster:"https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600" },
  { id:4, title:"Breaking Bad", genre:"Drama", seasons:5, rating:9.5, desc:"A chemistry teacher diagnosed with cancer turns to producing methamphetamine with a former student to secure his family's future.", poster:"https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=600" },
  { id:5, title:"The Crown", genre:"Drama", seasons:6, rating:8.1, desc:"The story of Queen Elizabeth II's reign, the events that shaped the second half of the twentieth century.", poster:"https://images.unsplash.com/photo-1564596823821-79b3d0e49903?w=600" },
  { id:6, title:"Squid Game", genre:"Thriller", seasons:2, rating:8.0, desc:"Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a deadly game unfolds.", poster:"https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=600" },
];

function Stars({ r }) {
  const f = Math.round(r/2);
  return <span className="stars">{[1,2,3,4,5].map(s=><span key={s} className={`star${s<=f?" f":""}`}>★</span>)}<span className="rv">{r.toFixed(1)}</span></span>;
}

function QB({ q }) {
  const cls = q==="4K"?"q4k":q==="1080p"?"q1080":"q720";
  return <span className={`qb ${cls}`}>{q}</span>;
}

function useDownloads() {
  const [dls, setDls] = useState({});
  const upd = (k, p) => setDls(prev => ({...prev, [k]:{...(prev[k]||{}),...p}}));
  return { dls, upd };
}

/* ── DOWNLOAD MODAL ── */
function DlModal({ movie, onClose, dls, upd }) {
  const [selQ, setSelQ] = useState(movie.quality[0]);
  const [folder, setFolder] = useState("E:\\CineLoad\\Downloads");
  const key = `${movie.id}-${selQ}`;
  const dl = dls[key] || {status:"idle",progress:0};
  const iRef = useRef(null);

  const pickFolder = async () => {
    if (window.showDirectoryPicker) {
      try { const d = await window.showDirectoryPicker({mode:"readwrite"}); setFolder(d.name); } catch {}
    }
  };

  const start = () => {
    upd(key, {status:"dl",progress:0});
    let p=0;
    iRef.current = setInterval(()=>{
      p += Math.random()*4+1;
      if(p>=100){p=100;clearInterval(iRef.current);upd(key,{status:"done",progress:100});}
      else upd(key,{progress:Math.round(p)});
    },100);
  };

  useEffect(()=>()=>clearInterval(iRef.current),[]);

  const fname = movie.title.replace(/\s+/g,"_").toLowerCase()+`_${selQ.replace("p","")}.mkv`;
  const qcls = q => selQ!==q?"":q==="4K"?"a4k":q==="1080p"?"a1080":"a720";

  return (
    <div className="mbk" onClick={onClose}>
      <div className="mbox" onClick={e=>e.stopPropagation()}>
        <div className="m-inner">
          <div className="m-poster"><img src={movie.poster} alt={movie.title}/></div>
          <div style={{flex:1,minWidth:0}}>
            <div className="m-info">
              <div className="m-hdr">
                <div><div className="m-title">{movie.title}</div><Stars r={movie.rating}/></div>
                <button className="m-close" onClick={onClose}>✕</button>
              </div>
              <div className="m-specs"><span>📅 {movie.year}</span><span>⏱ {movie.duration}</span><span>🌐 {movie.lang}</span><span>🎭 {movie.genre}</span></div>
              <p className="m-desc">{movie.desc}</p>
              <div className="ql">Quality</div>
              <div className="qopts">{movie.quality.map(q=><button key={q} className={`qbtn ${qcls(q)}`} onClick={()=>setSelQ(q)}>{q}</button>)}</div>
            </div>
          </div>
        </div>
        <div className="m-dl">
          <div className="slbl">Save Location</div>
          <div className="folder-row">
            <div className="fdisp"><span>📁</span><span className={`fpath ${folder?"":"empty"}`}>{folder||"No folder selected"}</span></div>
            <button className="btn-br" onClick={pickFolder}>Browse</button>
          </div>
          <div className="outrow">
            <div><div className="olbl">Output File</div><div className="opath">{folder}\\{fname}</div></div>
            <div className="osize">{movie.size}</div>
          </div>
          {(dl.status==="dl"||dl.status==="done") && (
            <div className="prog-wrap">
              <div className="prog-meta"><span>{dl.status==="done"?"Complete ✓":"Downloading…"}</span><span>{dl.progress}%</span></div>
              <div className="prog-track"><div className={`prog-fill ${dl.status==="done"?"done":"ip"}`} style={{width:`${dl.progress}%`}}/></div>
            </div>
          )}
          <div className="dl-acts">
            {dl.status==="done" ? (
              <><button className="btn-dlm saved">✓ Saved to Device</button><button className="btn-again" onClick={()=>upd(key,{status:"idle",progress:0})}>Again</button></>
            ) : dl.status==="dl" ? (
              <button className="btn-can" onClick={()=>{clearInterval(iRef.current);upd(key,{status:"idle",progress:0});}}>✕ Cancel</button>
            ) : (
              <button className="btn-dlm" onClick={start}>↓ Download {selQ} · {movie.size}</button>
            )}
          </div>
          <p className="disc">✓ Official release · ✓ No malware · ✓ Personal use only</p>
        </div>
      </div>
    </div>
  );
}

/* ── VIDEO PLAYER ── */
function VideoPlayer({ movie, onBack, dls }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [buffered, setBuffered] = useState(30);
  const [vol, setVol] = useState(80);
  const [speed, setSpeed] = useState(1);
  const [muted, setMuted] = useState(false);
  const iRef = useRef(null);
  const SPEEDS = [0.5,0.75,1,1.25,1.5,2];
  const DURATION = 164; // minutes sim
  const current = Math.floor((progress/100)*DURATION*60);
  const total = DURATION*60;

  const fmt = s => {
    const h = Math.floor(s/3600), m = Math.floor((s%3600)/60), sec = s%60;
    if(h>0) return `${h}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
    return `${m}:${String(sec).padStart(2,'0')}`;
  };

  const savedQ = movie.quality.find(q=>dls[`${movie.id}-${q}`]?.status==="done") || movie.quality[0];

  useEffect(()=>{
    if(playing) {
      iRef.current = setInterval(()=>{
        setProgress(p=>{ if(p>=100){clearInterval(iRef.current);setPlaying(false);return 100;} return p + (0.05*speed); });
        setBuffered(b=>Math.min(b+0.3,100));
      },100);
    } else clearInterval(iRef.current);
    return ()=>clearInterval(iRef.current);
  },[playing,speed]);

  const seek = e => {
    const r = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100));
    setProgress(pct);
  };

  const cycleSpeed = () => {
    const i = SPEEDS.indexOf(speed);
    setSpeed(SPEEDS[(i+1)%SPEEDS.length]);
  };

  const otherMovies = MOVIES.filter(m=>m.id!==movie.id);

  return (
    <div className="player-page">
      <div className="player-wrap">
        <button className="player-back" onClick={onBack}><span>←</span> Back to Downloads</button>
        <div className="player-container">
          <div className="player-video-area" onClick={()=>setPlaying(p=>!p)}>
            <img className="player-thumbnail" src={movie.poster} alt={movie.title}/>
            <div className="player-overlay"/>
            <div className={`player-center-btn${playing?" playing":""}`}>
              {playing ? "⏸" : "▶"}
            </div>
          </div>

          {/* CONTROLS */}
          <div className="ctrl-bar" onClick={e=>e.stopPropagation()}>
            <div className="progress-area" onClick={seek}>
              <div className="prog-bg">
                <div className="prog-buf" style={{width:`${buffered}%`}}/>
                <div className="prog-curr" style={{width:`${progress}%`}}/>
                <div className="prog-thumb" style={{left:`${progress}%`}}/>
              </div>
            </div>
            <div className="ctrl-row">
              <button className="ctrl-btn lg" onClick={()=>setPlaying(p=>!p)}>{playing?"⏸":"▶"}</button>
              <button className="ctrl-btn" onClick={()=>setProgress(p=>Math.max(0,p-1.5))} title="Rewind 10s">⏮</button>
              <button className="ctrl-btn" onClick={()=>setProgress(p=>Math.min(100,p+1.5))} title="Forward 10s">⏭</button>
              <div className="vol-wrap">
                <button className="ctrl-btn" onClick={()=>setMuted(m=>!m)}>{muted||vol===0?"🔇":vol<50?"🔉":"🔊"}</button>
                <input className="vol-slider" type="range" min="0" max="100" value={muted?0:vol} onChange={e=>{setVol(+e.target.value);setMuted(false);}}/>
              </div>
              <span className="time-display">{fmt(current)} / {fmt(total)}</span>
              <div className="spacer"/>
              <div className="ctrl-right">
                <span className="qbadge">{savedQ}</span>
                <button className="speed-btn" onClick={cycleSpeed}>{speed}x</button>
                <button className="fullscreen-btn" title="Fullscreen">⛶</button>
              </div>
            </div>
          </div>
        </div>

        {/* INFO */}
        <div className="player-info">
          <div className="pi-top">
            <h2 className="pi-title">{movie.title}</h2>
            <div className="pi-right"><Stars r={movie.rating}/>{movie.quality.map(q=><QB key={q} q={q}/>)}</div>
          </div>
          <div className="pi-meta">
            <span>📅 {movie.year}</span><span>⏱ {movie.duration}</span>
            <span>🎭 {movie.genre}</span><span>🌐 {movie.lang}</span>
            <span style={{color:"var(--green)"}}>✓ Downloaded · {movie.size}</span>
          </div>
          <p className="pi-desc">{movie.desc}</p>
        </div>

        {/* UP NEXT */}
        <div className="up-next">
          <div className="un-title">More Movies</div>
          <div className="un-grid">
            {otherMovies.slice(0,5).map(m=>(
              <div key={m.id} className="un-card" onClick={()=>onBack(m)}>
                <div className="un-img"><img src={m.poster} alt={m.title}/></div>
                <div className="un-info">
                  <div className="un-name">{m.title}</div>
                  <div className="un-year">{m.year}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── MOVIE CARD ── */
function MovieCard({ movie, onDl, dls }) {
  const active = movie.quality.some(q=>dls[`${movie.id}-${q}`]?.status==="dl");
  const done   = movie.quality.some(q=>dls[`${movie.id}-${q}`]?.status==="done");
  return (
    <div className={`card${done?" saved":active?" dling":""}`} onClick={()=>onDl(movie)}>
      <div className="poster">
        <img src={movie.poster} alt={movie.title}/>
        <div className="poster-g"/>
        <div className="badges">{movie.quality.map(q=><QB key={q} q={q}/>)}</div>
        {done && <span className="status-chip cs">✓ Saved</span>}
        {active && !done && <span className="status-chip cd">↓ Downloading</span>}
        <span className="play-hint">▶ Details</span>
      </div>
      <div className="card-body">
        <div className="card-meta"><span className="gtag">{movie.genre}</span><span className="cyear">{movie.year}</span></div>
        <h3 className="card-title">{movie.title}</h3>
        <Stars r={movie.rating}/>
        <p className="card-desc">{movie.desc}</p>
        <div className="card-foot">
          <span className="finfo">⏱ {movie.duration} · 💾 {movie.size}</span>
          <button className="btn-dl" onClick={e=>{e.stopPropagation();onDl(movie);}}>↓ Save</button>
        </div>
      </div>
    </div>
  );
}

/* ── MOVIES PAGE ── */
function MoviesPage({ dls, upd, onDl }) {
  const [genre, setGenre] = useState("All");
  const [search, setSearch] = useState("");
  const feat = MOVIES.find(m=>m.featured);
  const filtered = MOVIES.filter(m=>{
    const g = genre==="All"||m.genre===genre;
    const s = m.title.toLowerCase().includes(search.toLowerCase());
    return g&&s;
  });
  return (
    <>
      {feat && (
        <section className="hero">
          <div className="hero-bg" style={{backgroundImage:`url(${feat.poster})`}}/>
          <div className="hero-ov"/>
          <div className="hero-c">
            <span className="hero-tag">Featured Release</span>
            <h1 className="hero-title">{feat.title}</h1>
            <p className="hero-desc">{feat.desc}</p>
            <div className="hero-meta">
              <Stars r={feat.rating}/><span>{feat.year}</span><span>{feat.duration}</span>
              {feat.quality.map(q=><QB key={q} q={q}/>)}
            </div>
            <div className="hero-btns">
              <button className="btn-hd" onClick={()=>onDl(feat)}>↓ Download Now</button>
              <button className="btn-hi" onClick={()=>onDl(feat)}>More Info</button>
            </div>
          </div>
        </section>
      )}
      <main className="main">
        <div className="controls">
          <input className="search" placeholder="Search movies…" value={search} onChange={e=>setSearch(e.target.value)}/>
          <div className="genres">{GENRES.map(g=><button key={g} className={`gb${genre===g?" on":""}`} onClick={()=>setGenre(g)}>{g}</button>)}</div>
        </div>
        <div className="sec-hdr"><h2 className="sec-title">Available Downloads</h2><span className="sec-cnt">{filtered.length} titles</span></div>
        <div className="grid">{filtered.map(m=><MovieCard key={m.id} movie={m} onDl={onDl} dls={dls}/>)}</div>
        {filtered.length===0 && <div className="empty"><span>🎞️</span><p>No movies found. Try a different search or genre.</p></div>}
      </main>
    </>
  );
}

/* ── TV PAGE ── */
function TVPage() {
  return (
    <div className="page">
      <h1>TV Shows</h1><p className="page-sub">Top international series — stream & download</p>
      <div className="tv-grid">
        {TV_SHOWS.map(s=>(
          <div key={s.id} className="tv-card">
            <div className="tv-img"><img src={s.poster} alt={s.title}/><div className="tv-img-ov"/></div>
            <div className="tv-body">
              <div className="tv-meta"><span className="tv-tag">{s.genre}</span><Stars r={s.rating}/></div>
              <h3 className="tv-title">{s.title}</h3>
              <p className="tv-desc">{s.desc}</p>
              <div className="tv-foot"><span className="tv-seas">{s.seasons} Seasons</span><button className="btn-watch">▶ Watch</button></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── DOWNLOADS PAGE ── */
function DownloadsPage({ dls, onPlay }) {
  const saved = MOVIES.filter(m=>m.quality.some(q=>dls[`${m.id}-${q}`]?.status==="done"));
  const savedQ = m => m.quality.filter(q=>dls[`${m.id}-${q}`]?.status==="done");
  const totalGB = saved.reduce((a,m)=>a+parseFloat(m.size),0).toFixed(1);
  return (
    <div className="page">
      <h1>My Downloads</h1><p className="page-sub">Saved movies — watch offline anytime</p>
      <div className="dl-stats">
        <div className="dl-stat"><div className="dl-stat-v">{saved.length}</div><div className="dl-stat-l">Movies Saved</div></div>
        <div className="dl-stat"><div className="dl-stat-v">{totalGB} GB</div><div className="dl-stat-l">Storage Used</div></div>
        <div className="dl-stat"><div className="dl-stat-v">HD</div><div className="dl-stat-l">Avg Quality</div></div>
      </div>
      {saved.length===0 ? (
        <div className="dl-empty"><span className="dl-empty-icon">📥</span><h3>No downloads yet</h3><p>Head to Movies and download a title to watch offline.</p></div>
      ) : (
        <div className="dl-list">
          {saved.map(m=>(
            <div key={m.id} className="dl-item" onClick={()=>onPlay(m)}>
              <img className="dl-poster" src={m.poster} alt={m.title}/>
              <div className="dl-info">
                <div className="dl-title">{m.title}</div>
                <div className="dl-meta"><span>📅 {m.year}</span><span>⏱ {m.duration}</span><span>💾 {m.size}</span><span>🌐 {m.lang}</span></div>
                <div className="dl-q">{savedQ(m).map(q=><QB key={q} q={q}/>)}</div>
              </div>
              <span className="dl-saved">✓ Saved</span>
              <button className="btn-play-dl" onClick={e=>{e.stopPropagation();onPlay(m);}}>▶ Play</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── SIGN IN ── */
function SignIn({ onSignIn }) {
  const [email,setEmail] = useState("");
  const [pw,setPw] = useState("");
  const [ok,setOk] = useState(false);
  const go = () => { if(email&&pw){setOk(true);setTimeout(()=>onSignIn(email),1400);} };
  if(ok) return (
    <div className="si-page"><div className="si-card"><div className="si-success">
      <div className="si-success-icon">🎬</div>
      <h3>Welcome back!</h3><p>Signed in as {email}</p>
      <button className="btn-cont" onClick={()=>onSignIn(email)}>Start Watching →</button>
    </div></div></div>
  );
  return (
    <div className="si-page"><div className="si-card">
      <div className="si-logo"><div className="si-logo-icon">🎬</div><span className="si-logo-text">CINELOAD</span></div>
      <div className="si-hl"><h2>Welcome back</h2><p>Sign in to access your downloads</p></div>
      <div className="si-field"><label>Email</label><input className="si-input" type="email" placeholder="you@email.com" value={email} onChange={e=>setEmail(e.target.value)}/></div>
      <div className="si-field"><label>Password</label><input className="si-input" type="password" placeholder="••••••••" value={pw} onChange={e=>setPw(e.target.value)} onKeyDown={e=>e.key==="Enter"&&go()}/></div>
      <div className="si-forgot"><a>Forgot password?</a></div>
      <button className="btn-si-sub" onClick={go}>Sign In</button>
      <div className="si-div"><span>or</span></div>
      <button className="btn-gg">
        <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
        Continue with Google
      </button>
      <p className="si-foot">No account? <a>Create one free</a></p>
    </div></div>
  );
}

/* ── ROOT ── */
export default function App() {
  const [page, setPage] = useState("movies");
  const [user, setUser] = useState(null);
  const [modal, setModal] = useState(null);
  const [playerMovie, setPlayerMovie] = useState(null);
  const { dls, upd } = useDownloads();

  const saved = MOVIES.filter(m=>m.quality.some(q=>dls[`${m.id}-${q}`]?.status==="done")).length;

  const handleSignIn = e => { setUser(e); setPage("movies"); };

  const openDl = m => setModal(m);

  const openPlayer = m => {
    setPlayerMovie(m);
    setPage("player");
  };

  const navItems = [
    {id:"movies",label:"Movies"},
    {id:"tvshows",label:"TV Shows"},
    {id:"downloads",label:`Downloads${saved>0?` (${saved})`:""}`},
  ];

  if(page==="player"&&playerMovie) {
    return (
      <>
        <style>{CSS}</style>
        <header className="nav">
          <div className="nav-in">
            <div className="logo" onClick={()=>{setPage("movies");setPlayerMovie(null);}}>
              <div className="logo-icon">🎬</div>
              <span className="logo-text">CINELOAD</span>
            </div>
            <nav className="nav-links">
              {navItems.map(n=><button key={n.id} className="nl" onClick={()=>{setPage(n.id);setPlayerMovie(null);}}>{n.label}</button>)}
            </nav>
            <div className="nav-user">
              {user ? <button className="btn-so" onClick={()=>setUser(null)}>👤 {user.split("@")[0]}</button>
                    : <button className="btn-si" onClick={()=>setPage("signin")}>Sign In</button>}
            </div>
          </div>
        </header>
        <VideoPlayer movie={playerMovie} onBack={(m)=>{
          if(m&&m.id){setPlayerMovie(m);}
          else{setPage("downloads");setPlayerMovie(null);}
        }} dls={dls}/>
      </>
    );
  }

  return (
    <>
      <style>{CSS}</style>
      <header className="nav">
        <div className="nav-in">
          <div className="logo" onClick={()=>setPage("movies")}>
            <div className="logo-icon">🎬</div>
            <span className="logo-text">CINELOAD</span>
          </div>
          <nav className="nav-links">
            {navItems.map(n=><button key={n.id} className={`nl${page===n.id?" on":""}`} onClick={()=>setPage(n.id)}>{n.label}</button>)}
          </nav>
          <div className="nav-user">
            {user ? <button className="btn-so" onClick={()=>setUser(null)}>👤 {user.split("@")[0]}</button>
                  : <button className="btn-si" onClick={()=>setPage("signin")}>Sign In</button>}
          </div>
        </div>
      </header>

      {page==="movies"    && <MoviesPage dls={dls} upd={upd} onDl={openDl}/>}
      {page==="tvshows"   && <TVPage/>}
      {page==="downloads" && <DownloadsPage dls={dls} onPlay={openPlayer}/>}
      {page==="signin"    && <SignIn onSignIn={handleSignIn}/>}

      <footer className="footer">
        <div className="footer-in">
          <div className="logo"><div className="logo-icon">🎬</div><span className="logo-text">CINELOAD</span></div>
          <p className="footer-copy">© 2026 CineLoad. Licensed for personal offline use only.</p>
          <div className="footer-links">{["Terms","Privacy","DMCA","Support"].map(l=><a key={l}>{l}</a>)}</div>
        </div>
      </footer>

      {modal && <DlModal movie={modal} onClose={()=>setModal(null)} dls={dls} upd={upd}/>}
    </>
  );
}