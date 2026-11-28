import{i as ye,A as _,E as we,b as h,a as ke,c as $e,s as H,d as _e,f as Me,r as Se,e as Ce,g as Te,h as U,G as ae,j as re,k as le,l as De,m as Ae,V as ze,n as Re,o as Ie,p as Pe,q as Ee,t as Le,u as Fe,v as He,w as x,x as Be}from"./index-CpsGFRds.js";const je=ye`
  :host {
    --bg: #060A13;
    --bg2: #0A1120;
    --surface: #111A2B;
    --surface2: #172236;
    --line: rgba(255, 255, 255, 0.07);
    --text: #EEF1F8;
    --text2: #9AA6BD;
    --text3: #64708A;
    --primary: #7C8CFF;
    --primary2: #5B6CF0;
    --cyan: #38D5F5;
    --ok: #4CD7B0;
    --warn: #F6C76A;
    --bad: #FF7B7B;
    --amber: #FFB547;
    --tile-on: #F3F4FA;
    --tile-on-text: #121726;
    --tile-on-sub: #5B6275;
    --r: 22px;

    display: block;
    width: 100vw;
    height: 100vh;
    background: var(--bg);
    color: var(--text);
    font-family: "MiSans", "HarmonyOS Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
    overflow: hidden;
    user-select: none;
    -webkit-font-smoothing: antialiased;
  }

  :host([data-theme="light"]),
  :host(.theme-light) {
    --bg: #EEF1F7;
    --bg2: #E6EAF3;
    --surface: #FFFFFF;
    --surface2: #F4F6FB;
    --line: rgba(16, 24, 40, 0.07);
    --text: #141A2A;
    --text2: #5A6479;
    --text3: #8B94A8;
    --tile-on: #FFF6E4;
    --tile-on-text: #2B2210;
    --tile-on-sub: #8A7550;
  }

  * {
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
  }

  button {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    cursor: pointer;
    padding: 0;
  }

  .screen {
    position: relative;
    width: 100%;
    height: 100%;
    background:
      radial-gradient(900px 500px at 12% 0%, rgba(124, 140, 255, 0.13), transparent 60%),
      radial-gradient(700px 420px at 92% 100%, rgba(56, 213, 245, 0.08), transparent 60%),
      linear-gradient(180deg, var(--bg2), var(--bg));
    display: grid;
    grid-template-rows: 76px 1fr;
    grid-template-columns: 320px 1fr;
    overflow: hidden;
  }

  /* ===== Top Bar ===== */
  .top {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 0 22px;
    border-bottom: 1px solid var(--line);
    min-width: 0;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 298px;
    flex-shrink: 0;
  }
  .logo {
    width: 34px;
    height: 34px;
    border-radius: 11px;
    background: linear-gradient(135deg, var(--primary), var(--cyan));
    display: grid;
    place-items: center;
    color: #06101f;
    font-weight: 800;
    box-shadow: 0 6px 18px rgba(124, 140, 255, 0.35);
    flex-shrink: 0;
  }
  .brand .t1 {
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 0.2px;
  }
  .brand .t2 {
    font-size: 12px;
    color: var(--text2);
  }
  .tabs {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    flex: 1;
    padding: 4px 2px;
    scrollbar-width: none;
  }
  .tabs::-webkit-scrollbar {
    display: none;
  }
  .tab {
    height: 46px;
    padding: 0 18px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--text2);
    font-size: 15px;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
    transition: 0.16s;
    flex-shrink: 0;
  }
  .tab .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--ok);
  }
  .tab.active {
    background: var(--primary);
    color: #fff;
    border-color: transparent;
    box-shadow: 0 6px 18px rgba(124, 140, 255, 0.38);
  }
  .tab.active .dot {
    background: #fff;
  }
  .top-right {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }
  .net {
    height: 38px;
    padding: 0 13px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: var(--text2);
    cursor: pointer;
    white-space: nowrap;
  }
  .net i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--ok);
    box-shadow: 0 0 10px var(--ok);
    display: inline-block;
  }
  .net.warn i {
    background: var(--warn);
    box-shadow: 0 0 10px var(--warn);
  }
  .net.bad i {
    background: var(--bad);
    box-shadow: 0 0 10px var(--bad);
  }
  .ibtn {
    width: 42px;
    height: 42px;
    border-radius: 13px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: grid;
    place-items: center;
    color: var(--text2);
    flex-shrink: 0;
  }
  .ibtn:active {
    transform: scale(0.95);
  }
  .mus-pill {
    height: 46px;
    padding: 0 16px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: inline-flex;
    align-items: center;
    gap: 9px;
    font-size: 14px;
    font-weight: 600;
    color: var(--text2);
    transition: 0.16s;
    white-space: nowrap;
  }
  .mus-pill.on {
    color: var(--text);
    border-color: rgba(124, 140, 255, 0.45);
    background: linear-gradient(135deg, rgba(124, 140, 255, 0.22), rgba(56, 213, 245, 0.12));
  }
  .mus-pill.active {
    background: var(--primary);
    color: #fff;
    border-color: transparent;
    box-shadow: 0 6px 18px rgba(124, 140, 255, 0.38);
  }
  .eq {
    display: inline-flex;
    align-items: flex-end;
    gap: 2px;
    height: 14px;
  }
  .eq i {
    width: 3px;
    background: currentColor;
    border-radius: 2px;
    height: 4px;
    transition: 0.2s;
    display: inline-block;
  }
  .playing .eq i:nth-child(1) {
    animation: eq 0.7s infinite ease-in-out;
  }
  .playing .eq i:nth-child(2) {
    animation: eq 0.55s 0.15s infinite ease-in-out;
  }
  .playing .eq i:nth-child(3) {
    animation: eq 0.65s 0.3s infinite ease-in-out;
  }
  @keyframes eq {
    0%, 100% { height: 4px; }
    50% { height: 14px; }
  }

  /* ===== Left Column (Home Context) ===== */
  .side {
    padding: 18px 18px 18px 22px;
    border-right: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
  }
  .side::-webkit-scrollbar {
    display: none;
  }
  .clock-card {
    padding: 16px 18px;
    border-radius: var(--r);
    background: var(--surface);
    border: 1px solid var(--line);
    flex-shrink: 0;
  }
  .time-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
  }
  .time {
    font-size: 62px;
    font-weight: 300;
    letter-spacing: -2px;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  .date {
    font-size: 13px;
    color: var(--text2);
    margin-top: 6px;
  }
  .wx {
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid var(--line);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
    color: var(--text2);
  }
  .wx b {
    color: var(--text);
    font-size: 15px;
  }
  .env {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    flex-shrink: 0;
  }
  .env-c {
    padding: 10px 10px;
    border-radius: 16px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .env-c .k {
    font-size: 11px;
    color: var(--text2);
  }
  .env-c .v {
    font-size: 17px;
    font-weight: 700;
    margin-top: 3px;
    font-variant-numeric: tabular-nums;
  }
  .env-c .v.ok {
    color: var(--ok);
  }

  /* SmartAgent Feed & Question */
  .feed {
    padding: 13px 15px;
    border-radius: 18px;
    background: linear-gradient(160deg, rgba(124, 140, 255, 0.16), rgba(17, 26, 43, 0.92));
    border: 1px solid rgba(124, 140, 255, 0.28);
    display: flex;
    flex-direction: column;
    gap: 7px;
    flex-shrink: 0;
  }
  .feed .tag {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 11px;
    color: var(--primary);
    font-weight: 700;
    letter-spacing: 0.4px;
  }
  .feed .msg {
    font-size: 13px;
    line-height: 1.42;
    color: var(--text);
  }
  .feed .acts {
    display: flex;
    gap: 8px;
    margin-top: 2px;
  }
  .chip-btn {
    height: 32px;
    padding: 0 12px;
    border-radius: 10px;
    font-size: 12px;
    font-weight: 600;
    background: rgba(255, 255, 255, 0.08);
    color: var(--text);
    border: 1px solid var(--line);
  }
  .chip-btn.pri {
    background: var(--primary);
    color: #fff;
    border-color: transparent;
  }
  .chip-btn:active {
    transform: scale(0.97);
  }

  .q {
    padding: 13px 15px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid rgba(246, 199, 106, 0.35);
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex-shrink: 0;
  }
  .q .hd {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: var(--warn);
    font-weight: 700;
  }
  .q .qt {
    font-size: 13px;
    line-height: 1.4;
  }
  .q .acts {
    display: flex;
    gap: 6px;
  }

  /* Bottom Voice Trigger */
  .voice {
    margin-top: auto;
    height: 70px;
    border-radius: 20px;
    padding: 0 16px;
    background: linear-gradient(135deg, rgba(124, 140, 255, 0.24), rgba(56, 213, 245, 0.16));
    border: 1px solid rgba(124, 140, 255, 0.4);
    display: flex;
    align-items: center;
    gap: 14px;
    text-align: left;
    flex-shrink: 0;
  }
  .orb {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    flex-shrink: 0;
    background: radial-gradient(circle at 35% 30%, #fff, var(--cyan) 40%, var(--primary) 78%);
    box-shadow: 0 0 24px rgba(56, 213, 245, 0.55);
    animation: pulse 3s ease-in-out infinite;
  }
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.06); }
  }
  .voice .t1 {
    font-size: 15px;
    font-weight: 700;
  }
  .voice .t2 {
    font-size: 12px;
    color: var(--text2);
    margin-top: 2px;
  }

  /* ===== Right Main Control ===== */
  .main {
    padding: 18px 24px 18px 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }

  .rhead {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-shrink: 0;
  }
  .rhead h2 {
    margin: 0;
    font-size: 24px;
    font-weight: 700;
  }
  .rhead .meta {
    display: flex;
    gap: 8px;
    align-items: center;
    flex-wrap: wrap;
  }
  .pill {
    height: 32px;
    padding: 0 12px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    font-size: 12px;
    color: var(--text2);
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .pill.occ {
    color: var(--ok);
    border-color: rgba(76, 215, 176, 0.35);
    background: rgba(76, 215, 176, 0.1);
  }

  /* Scenes Row */
  .scenes {
    display: flex;
    gap: 10px;
    overflow-x: auto;
    padding-bottom: 2px;
    scrollbar-width: none;
    flex-shrink: 0;
  }
  .scenes::-webkit-scrollbar {
    display: none;
  }
  .scene {
    position: relative;
    overflow: hidden;
    min-width: 156px;
    height: 84px;
    padding: 12px 15px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: left;
    flex-shrink: 0;
  }
  .scene:active {
    transform: scale(0.98);
  }
  .scene .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .scene .nm {
    font-size: 15px;
    font-weight: 700;
  }
  .scene .ds {
    font-size: 11px;
    color: var(--text2);
  }
  .scene.hold {
    border-color: rgba(246, 199, 106, 0.32);
  }
  .scene .bar {
    position: absolute;
    left: 0;
    bottom: 0;
    height: 100%;
    width: 0%;
    background: rgba(246, 199, 106, 0.22);
    pointer-events: none;
    transition: width 0.05s linear;
  }

  /* Scrollable Content Area */
  .scroll {
    flex: 1;
    overflow-y: auto;
    padding-right: 4px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-height: 0;
  }
  .scroll::-webkit-scrollbar {
    width: 4px;
  }
  .scroll::-webkit-scrollbar-thumb {
    background: var(--line);
    border-radius: 4px;
  }

  .sec-t {
    font-size: 13px;
    color: var(--text2);
    font-weight: 600;
    margin: 2px 0 8px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  /* All-home Room Cards Grid */
  .rooms {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }
  .rcard {
    height: 150px;
    padding: 15px 16px;
    border-radius: 20px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: left;
    position: relative;
    overflow: hidden;
    cursor: pointer;
  }
  .rcard.has-on {
    background: linear-gradient(155deg, rgba(255, 181, 71, 0.16), var(--surface) 68%);
    border-color: rgba(255, 181, 71, 0.35);
  }
  .rcard .top-r {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }
  .rcard .rn {
    font-size: 18px;
    font-weight: 700;
  }
  .rcard .occ {
    font-size: 11px;
    color: var(--text3);
  }
  .rcard .occ.on {
    color: var(--ok);
    font-weight: 600;
  }
  .rcard .env-mini {
    font-size: 13px;
    color: var(--text2);
    font-variant-numeric: tabular-nums;
  }
  .rcard .quick {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .qpill {
    height: 34px;
    padding: 0 12px;
    border-radius: 11px;
    background: var(--surface2);
    border: 1px solid var(--line);
    font-size: 12px;
    font-weight: 600;
    color: var(--text2);
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .qpill.on {
    background: var(--amber);
    color: #1d1404;
    border-color: transparent;
  }

  /* Device Tile Grid */
  .grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
  }
  .tile {
    position: relative;
    overflow: hidden;
    height: 132px;
    padding: 14px 15px;
    border-radius: 20px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--text);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: left;
    transition: transform 0.12s, background 0.18s;
    touch-action: none;
    cursor: pointer;
  }
  .tile:active {
    transform: scale(0.985);
  }
  .tile.on {
    background: var(--tile-on);
    color: var(--tile-on-text);
    border-color: transparent;
    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.25);
  }
  .tile .fill {
    position: absolute;
    inset: 0 auto 0 0;
    width: 0%;
    background: linear-gradient(90deg, rgba(255, 181, 71, 0.38), rgba(255, 181, 71, 0.14));
    pointer-events: none;
    transition: width 0.08s;
  }
  .tile > * {
    position: relative;
    z-index: 1;
  }
  .tile .th {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .tile .ic {
    width: 38px;
    height: 38px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.07);
    display: grid;
    place-items: center;
    color: var(--text2);
  }
  .tile.on .ic {
    background: rgba(18, 23, 38, 0.09);
    color: #d98200;
  }
  .tile.on.cool .ic {
    color: #1677ff;
  }
  .tile .more {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    display: grid;
    place-items: center;
    color: var(--text3);
    font-size: 16px;
  }
  .tile.on .more {
    color: var(--tile-on-sub);
  }
  .tile .rm {
    font-size: 11px;
    color: var(--text2);
  }
  .tile.on .rm {
    color: var(--tile-on-sub);
  }
  .tile .nm {
    font-size: 15px;
    font-weight: 700;
    margin-top: 1px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tile .st {
    font-size: 12px;
    color: var(--text2);
    margin-top: 2px;
    font-variant-numeric: tabular-nums;
  }
  .tile.on .st {
    color: var(--tile-on-sub);
    font-weight: 600;
  }
  .tile.offline {
    opacity: 0.48;
  }

  /* Truthful command receipt badge on tile */
  .badge {
    height: 22px;
    padding: 0 8px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .badge.sending {
    background: rgba(56, 213, 245, 0.18);
    color: var(--cyan);
  }
  .badge.ok {
    background: rgba(76, 215, 176, 0.2);
    color: var(--ok);
  }
  .badge.unknown {
    background: rgba(246, 199, 106, 0.22);
    color: var(--warn);
  }
  .spin {
    width: 10px;
    height: 10px;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: sp 0.7s linear infinite;
    display: inline-block;
  }
  @keyframes sp {
    to { transform: rotate(360deg); }
  }

  /* ===== Background Music Page & Now Playing Dock ===== */
  .dock {
    height: 76px;
    padding: 10px 16px;
    border-radius: 20px;
    background: linear-gradient(135deg, rgba(124, 140, 255, 0.2), rgba(17, 26, 43, 0.96) 65%);
    border: 1px solid rgba(124, 140, 255, 0.35);
    display: flex;
    align-items: center;
    gap: 14px;
    flex-shrink: 0;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  .dock .cov {
    width: 52px;
    height: 52px;
    border-radius: 14px;
    flex-shrink: 0;
    display: grid;
    place-items: center;
    color: #fff;
    background: linear-gradient(135deg, #6b7cff, #38d5f5);
    box-shadow: 0 6px 16px rgba(56, 213, 245, 0.28);
  }
  .dock .meta {
    min-width: 0;
    flex: 1;
  }
  .dock .tt {
    font-size: 15px;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .dock .ar {
    font-size: 12px;
    color: var(--text2);
    margin-top: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .dock .zones {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }
  .dock .zchip {
    height: 26px;
    padding: 0 10px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    background: rgba(255, 255, 255, 0.08);
    color: var(--text);
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .dock .ctrls {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .dock .cbtn {
    width: 42px;
    height: 42px;
    border-radius: 13px;
    background: rgba(255, 255, 255, 0.08);
    display: grid;
    place-items: center;
    color: var(--text);
  }
  .dock .cbtn.pri {
    background: var(--primary);
    color: #fff;
  }
  .dock .p {
    position: absolute;
    left: 0;
    bottom: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--primary), var(--cyan));
  }

  .mpage {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 14px;
    flex: 1;
    min-height: 0;
  }
  .mcol {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-height: 0;
    overflow-y: auto;
    padding-right: 2px;
  }
  .mnow {
    padding: 20px;
    border-radius: 24px;
    background:
      radial-gradient(420px 240px at 15% 15%, rgba(124, 140, 255, 0.28), transparent 70%),
      radial-gradient(360px 220px at 90% 90%, rgba(56, 213, 245, 0.18), transparent 70%),
      var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .mhero {
    display: flex;
    gap: 18px;
    align-items: center;
  }
  .mcover {
    width: 132px;
    height: 132px;
    border-radius: 24px;
    flex-shrink: 0;
    background: linear-gradient(135deg, #7c8cff, #38d5f5 60%, #4cd7b0);
    box-shadow: 0 16px 34px rgba(0, 0, 0, 0.35);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 14px;
    color: #071224;
    font-weight: 800;
  }
  .mcover .tag {
    font-size: 11px;
    opacity: 0.78;
  }
  .mcover .big {
    font-size: 20px;
    line-height: 1.15;
  }
  .mmeta {
    min-width: 0;
    flex: 1;
  }
  .mmeta .src {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 26px;
    padding: 0 10px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.08);
    font-size: 11px;
    color: var(--text2);
  }
  .mmeta .tt {
    font-size: 24px;
    font-weight: 700;
    margin-top: 8px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mmeta .ar {
    font-size: 14px;
    color: var(--text2);
    margin-top: 4px;
  }
  .mmeta .sub {
    font-size: 12px;
    color: var(--ok);
    margin-top: 8px;
  }

  .seek {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .seek-bar {
    height: 10px;
    border-radius: 999px;
    background: var(--surface2);
    position: relative;
    overflow: hidden;
    cursor: pointer;
    touch-action: none;
  }
  .seek-fill {
    position: absolute;
    inset: 0 auto 0 0;
    background: linear-gradient(90deg, var(--primary), var(--cyan));
  }
  .seek-time {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: var(--text2);
    font-variant-numeric: tabular-nums;
  }

  .mctrl {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .mcbtn {
    width: 52px;
    height: 52px;
    border-radius: 16px;
    background: var(--surface2);
    border: 1px solid var(--line);
    display: grid;
    place-items: center;
    color: var(--text);
  }
  .mcbtn.on {
    color: var(--primary);
    border-color: var(--primary);
    background: rgba(124, 140, 255, 0.14);
  }
  .mcbtn.play {
    width: 72px;
    height: 60px;
    border-radius: 20px;
    background: var(--primary);
    color: #fff;
    border: 0;
    box-shadow: 0 10px 24px rgba(124, 140, 255, 0.4);
  }
  .mvol {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .mvol .bar {
    flex: 1;
    height: 36px;
    border-radius: 12px;
    background: var(--surface2);
    border: 1px solid var(--line);
    position: relative;
    overflow: hidden;
    cursor: pointer;
    touch-action: none;
  }
  .mvol .fill {
    position: absolute;
    inset: 0 auto 0 0;
    background: linear-gradient(90deg, var(--primary), var(--cyan));
    opacity: 0.55;
  }
  .mvol .lbl {
    position: relative;
    z-index: 1;
    height: 100%;
    padding: 0 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    font-weight: 600;
  }

  .pl-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  .plc {
    padding: 13px 14px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    align-items: center;
    gap: 12px;
    text-align: left;
    cursor: pointer;
  }
  .plc.on {
    border-color: var(--primary);
    background: linear-gradient(135deg, rgba(124, 140, 255, 0.2), var(--surface));
  }
  .plc .sw {
    width: 44px;
    height: 44px;
    border-radius: 13px;
    flex-shrink: 0;
    display: grid;
    place-items: center;
    color: #fff;
    font-weight: 800;
  }
  .plc .nm {
    font-size: 14px;
    font-weight: 700;
  }
  .plc .ds {
    font-size: 11px;
    color: var(--text2);
    margin-top: 2px;
  }

  .mzones {
    padding: 16px;
    border-radius: 22px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .zrow {
    padding: 11px 12px;
    border-radius: 16px;
    background: var(--surface2);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .zrow.on {
    border-color: rgba(124, 140, 255, 0.45);
    background: linear-gradient(135deg, rgba(124, 140, 255, 0.14), var(--surface2));
  }
  .zrow.offline {
    opacity: 0.45;
  }
  .ztop {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ztop .nm {
    font-size: 14px;
    font-weight: 700;
  }
  .ztop .st {
    font-size: 11px;
    color: var(--text2);
  }
  .tgl {
    width: 48px;
    height: 28px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.12);
    position: relative;
    transition: 0.18s;
  }
  .tgl::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #fff;
    transition: 0.18s;
  }
  .tgl.on {
    background: var(--primary);
  }
  .tgl.on::after {
    left: 23px;
  }
  .zvol {
    height: 28px;
    border-radius: 9px;
    background: rgba(0, 0, 0, 0.22);
    position: relative;
    overflow: hidden;
    cursor: pointer;
    touch-action: none;
  }
  .zvol .fill {
    position: absolute;
    inset: 0 auto 0 0;
    background: linear-gradient(90deg, var(--primary), var(--cyan));
    opacity: 0.55;
  }
  .zvol .lbl {
    position: relative;
    z-index: 1;
    height: 100%;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 11px;
    color: var(--text2);
  }

  /* Room Speaker Tile */
  .tile.spk.on {
    background: linear-gradient(145deg, #232b4e, #172236);
    color: #eef1f8;
    border-color: rgba(124, 140, 255, 0.5);
  }
  .tile.spk.on .rm,
  .tile.spk.on .st,
  .tile.spk.on .more {
    color: #9aa6bd;
  }
  .tile.spk.on .ic {
    background: rgba(124, 140, 255, 0.22);
    color: var(--cyan);
  }
  .tile.spk .fill {
    background: linear-gradient(90deg, rgba(124, 140, 255, 0.42), rgba(56, 213, 245, 0.16));
  }

  /* Environment Alert Banner */
  .alert {
    padding: 12px 16px;
    border-radius: 16px;
    background: rgba(246, 199, 106, 0.12);
    border: 1px solid rgba(246, 199, 106, 0.35);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
  }
  .alert b {
    color: var(--warn);
  }

  /* ===== Slide-out Detail Sheet ===== */
  .sheet-mask {
    position: absolute;
    inset: 0;
    background: rgba(4, 8, 16, 0.58);
    backdrop-filter: blur(8px);
    opacity: 0;
    pointer-events: none;
    transition: 0.22s;
    z-index: 30;
    display: flex;
    justify-content: flex-end;
  }
  .sheet-mask.open {
    opacity: 1;
    pointer-events: auto;
  }
  .sheet {
    width: 460px;
    height: 100%;
    background: var(--bg2);
    border-left: 1px solid var(--line);
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 18px;
    transform: translateX(100%);
    transition: 0.24s cubic-bezier(0.2, 0.9, 0.2, 1);
    overflow-y: auto;
  }
  .sheet-mask.open .sheet {
    transform: translateX(0);
  }
  .sheet-hd {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .sheet-hd .tt {
    font-size: 20px;
    font-weight: 700;
  }
  .sheet-hd .sub {
    font-size: 12px;
    color: var(--text2);
    margin-top: 2px;
  }

  /* Light vertical slider in sheet */
  .vslider-wrap {
    display: flex;
    gap: 22px;
    align-items: center;
    justify-content: center;
    margin: 10px 0;
  }
  .vslider {
    width: 150px;
    height: 330px;
    border-radius: 34px;
    background: var(--surface);
    border: 1px solid var(--line);
    position: relative;
    overflow: hidden;
    touch-action: none;
    cursor: pointer;
  }
  .vslider .vfill {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 50%;
    background: linear-gradient(180deg, #ffd27d, #ff9f2e);
    transition: height 0.06s;
  }
  .vslider .vlbl {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    padding: 22px 0;
    font-weight: 700;
    font-size: 22px;
    mix-blend-mode: difference;
    color: #fff;
  }
  .ct-row {
    display: flex;
    gap: 10px;
    justify-content: center;
  }
  .ct {
    width: 58px;
    height: 58px;
    border-radius: 18px;
    border: 2px solid transparent;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 700;
    color: #1b1b1b;
  }
  .ct.sel {
    border-color: var(--text);
  }

  /* Climate Dial in sheet */
  .dial {
    width: 270px;
    height: 270px;
    margin: 6px auto;
    position: relative;
    display: grid;
    place-items: center;
  }
  .dial svg {
    position: absolute;
    inset: 0;
  }
  .dial .temp {
    font-size: 56px;
    font-weight: 300;
    font-variant-numeric: tabular-nums;
  }
  .dial .sub {
    font-size: 13px;
    color: var(--text2);
    text-align: center;
  }
  .step-row {
    display: flex;
    justify-content: center;
    gap: 18px;
  }
  .rbtn {
    width: 64px;
    height: 64px;
    border-radius: 20px;
    background: var(--surface);
    border: 1px solid var(--line);
    font-size: 26px;
    font-weight: 600;
  }
  .seg {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
  }
  .seg button {
    height: 50px;
    border-radius: 14px;
    background: var(--surface);
    border: 1px solid var(--line);
    font-size: 13px;
    font-weight: 600;
    color: var(--text2);
  }
  .seg button.on {
    background: var(--primary);
    color: #fff;
    border-color: transparent;
  }

  /* Curtain visual */
  .curtain-vis {
    height: 200px;
    border-radius: 20px;
    background: linear-gradient(180deg, #6fa8dc, #1e2f4d);
    position: relative;
    overflow: hidden;
    border: 1px solid var(--line);
  }
  .pane {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 30%;
    background: repeating-linear-gradient(90deg, #263654 0 12px, #1c2942 12px 24px);
    transition: width 0.2s;
  }
  .pane.r {
    right: 0;
  }
  .hslider {
    height: 52px;
    border-radius: 16px;
    background: var(--surface);
    border: 1px solid var(--line);
    position: relative;
    overflow: hidden;
    touch-action: none;
    cursor: pointer;
  }
  .hslider .hfill {
    position: absolute;
    inset: 0 auto 0 0;
    background: linear-gradient(90deg, var(--primary), var(--cyan));
    opacity: 0.45;
  }
  .hslider .hlbl {
    position: relative;
    z-index: 1;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 18px;
    font-weight: 700;
  }

  .sheet-foot {
    margin-top: auto;
    padding: 14px;
    border-radius: 16px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    color: var(--text2);
  }

  /* ===== Voice Overlay ===== */
  .vo {
    position: absolute;
    inset: 0;
    z-index: 40;
    background: radial-gradient(600px 400px at 50% 42%, rgba(124, 140, 255, 0.28), rgba(6, 10, 19, 0.94) 70%);
    backdrop-filter: blur(14px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 22px;
    opacity: 0;
    pointer-events: none;
    transition: 0.22s;
  }
  .vo.open {
    opacity: 1;
    pointer-events: auto;
  }
  .vorb {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, #fff, var(--cyan) 42%, var(--primary) 78%);
    box-shadow: 0 0 80px rgba(56, 213, 245, 0.65);
    animation: pulse 1.8s ease-in-out infinite;
  }
  .vsteps {
    display: flex;
    gap: 10px;
  }
  .vstep {
    height: 34px;
    padding: 0 14px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    font-size: 13px;
    color: var(--text2);
    display: inline-flex;
    align-items: center;
  }
  .vstep.on {
    background: var(--primary);
    color: #fff;
    border-color: transparent;
  }
  .vtranscript {
    font-size: 26px;
    font-weight: 600;
    min-height: 36px;
    text-align: center;
    padding: 0 32px;
  }
  .vreply {
    font-size: 16px;
    color: var(--ok);
    min-height: 24px;
    text-align: center;
    padding: 0 32px;
  }

  /* ===== Ambient Screensaver ===== */
  .saver {
    position: absolute;
    inset: 0;
    z-index: 50;
    background: #020409;
    color: #dde3f0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 56px 64px;
    opacity: 0;
    pointer-events: none;
    transition: 0.35s;
    cursor: pointer;
  }
  .saver.open {
    opacity: 1;
    pointer-events: auto;
  }
  .saver .big-t {
    font-size: 168px;
    font-weight: 200;
    letter-spacing: -6px;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  .saver .big-d {
    font-size: 22px;
    color: #7d89a3;
    margin-top: 10px;
  }
  .saver .bot {
    display: flex;
    gap: 36px;
    font-size: 18px;
    color: #8b96ad;
  }
  .saver .bot b {
    color: #eef1f8;
  }

  /* ===== Settings / Pairing Drawer ===== */
  .settings-section {
    padding: 16px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .settings-section h4 {
    margin: 0;
    font-size: 14px;
    color: var(--text);
  }
  .settings-input {
    width: 100%;
    height: 42px;
    padding: 0 12px;
    border-radius: 12px;
    background: var(--surface2);
    border: 1px solid var(--line);
    color: var(--text);
    font-size: 13px;
    user-select: text;
  }

  /* ===== V5 Mobile Client Adaptive Mode (.screen.mobile-mode) ===== */
  .screen.mobile-mode {
    display: flex;
    flex-direction: column;
    max-width: 480px;
    margin: 0 auto;
    border-left: 1px solid var(--line);
    border-right: 1px solid var(--line);
    box-shadow: 0 0 60px rgba(0, 0, 0, 0.55);
  }
  @media (max-width: 820px) {
    .screen.mobile-mode {
      max-width: 100%;
      border-left: none;
      border-right: none;
    }
  }
  .m-shell {
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 100%;
    min-height: 0;
    position: relative;
    overflow: hidden;
  }
  .m-shell.elder {
    font-size: 112%;
  }
  .m-header {
    height: 60px;
    padding: 0 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--line);
    background: rgba(10, 17, 32, 0.78);
    backdrop-filter: blur(14px);
    flex-shrink: 0;
  }
  :host([data-theme='light']) .m-header {
    background: rgba(255, 255, 255, 0.85);
  }
  .m-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .m-brand .dot {
    background: linear-gradient(135deg, var(--primary), var(--cyan));
    color: #fff;
    display: grid;
    place-items: center;
    font-weight: 800;
    flex-shrink: 0;
  }
  .m-b-title {
    font-size: 15px;
    font-weight: 800;
    line-height: 1.15;
  }
  .m-b-sub {
    font-size: 11px;
    color: var(--text2);
    margin-top: 2px;
  }
  .m-hdr-right {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
  .status-pill {
    height: 28px;
    padding: 0 10px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text2);
  }
  .sdot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--ok);
    box-shadow: 0 0 8px var(--ok);
  }
  .sdot.warn {
    background: var(--warn);
    box-shadow: 0 0 8px var(--warn);
  }
  .sdot.bad {
    background: var(--bad);
    box-shadow: 0 0 8px var(--bad);
  }
  .m-ibtn {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    font-size: 14px;
  }

  .m-viewport {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 136px;
    scrollbar-width: none;
  }
  .m-viewport::-webkit-scrollbar {
    display: none;
  }
  .m-tab-body {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .m-room-pills {
    display: flex;
    gap: 7px;
    overflow-x: auto;
    scrollbar-width: none;
    padding-bottom: 2px;
  }
  .m-room-pills::-webkit-scrollbar {
    display: none;
  }
  .m-rpill {
    height: 34px;
    padding: 0 13px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--text2);
    font-size: 12px;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .m-rpill.active {
    background: var(--primary);
    color: #fff;
    border-color: transparent;
    box-shadow: 0 6px 14px rgba(124, 140, 255, 0.34);
  }
  .m-occ-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--ok);
    display: inline-block;
  }

  .m-env-strip {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 5px;
    padding: 8px 6px;
    border-radius: 16px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .m-env-cell {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 2px;
  }
  .m-env-cell .k {
    font-size: 10px;
    color: var(--text3);
  }
  .m-env-cell .v {
    font-size: 12px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  .m-env-cell .v.ok {
    color: var(--ok);
  }
  .m-env-cell .v.amber {
    color: var(--amber);
  }

  .m-sec-hd {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-top: 2px;
    font-size: 13px;
    font-weight: 700;
  }
  .m-sec-hd .sub {
    font-size: 11px;
    font-weight: 500;
    color: var(--text3);
  }

  .m-scenes .m-scene {
    min-width: 138px;
    height: 78px;
    padding: 10px 12px;
  }

  .m-room-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 9px;
  }
  .m-rcard {
    padding: 11px 12px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 9px;
    cursor: pointer;
  }
  .m-rcard.lit {
    border-color: rgba(255, 181, 71, 0.35);
    background: linear-gradient(160deg, rgba(255, 181, 71, 0.1), var(--surface) 75%);
  }
  .m-rcard.rest {
    border-color: rgba(124, 140, 255, 0.42);
    background: linear-gradient(160deg, rgba(124, 140, 255, 0.14), var(--surface) 80%);
  }
  .m-rc-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }
  .m-rc-name {
    font-size: 14px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .m-rc-env {
    font-size: 11px;
    color: var(--text2);
    margin-top: 2px;
  }
  .m-rc-cnt {
    font-size: 10px;
    color: var(--text3);
  }
  .m-rc-actions {
    display: flex;
    gap: 6px;
  }
  .m-mini-pill {
    flex: 1;
    height: 27px;
    border-radius: 8px;
    background: var(--surface2);
    border: 1px solid var(--line);
    color: var(--text2);
    font-size: 11px;
    font-weight: 600;
    padding: 0 6px;
    white-space: nowrap;
  }
  .m-mini-pill.lit {
    background: rgba(255, 181, 71, 0.2);
    color: var(--amber);
    border-color: rgba(255, 181, 71, 0.4);
  }
  .m-mini-pill.rest {
    background: rgba(124, 140, 255, 0.24);
    color: #c2cbff;
    border-color: rgba(124, 140, 255, 0.45);
  }

  .m-tile-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 9px;
  }
  .m-tile {
    min-height: 98px;
    padding: 11px 12px;
  }
  .m-tile .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    z-index: 1;
  }
  .m-tile .ico {
    width: 34px;
    height: 34px;
    border-radius: 11px;
    background: rgba(255, 255, 255, 0.07);
    display: grid;
    place-items: center;
    color: var(--text);
  }
  .m-tile.on .ico {
    background: rgba(18, 23, 38, 0.1);
    color: #121726;
  }
  .m-badge {
    font-size: 10px;
    font-weight: 700;
    padding: 2px 6px;
    border-radius: 6px;
  }
  .m-badge.ok {
    background: rgba(76, 215, 176, 0.2);
    color: var(--ok);
  }
  .m-badge.wait {
    background: rgba(56, 213, 245, 0.2);
    color: var(--cyan);
  }
  .m-badge.warn {
    background: rgba(246, 199, 106, 0.22);
    color: var(--warn);
  }
  .m-badge.off {
    background: rgba(255, 123, 123, 0.2);
    color: var(--bad);
  }
  .m-badge.lock {
    background: rgba(124, 140, 255, 0.18);
    color: var(--primary);
  }

  .m-room-hero {
    padding: 13px 14px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .m-rh-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
  }
  .m-rh-title {
    font-size: 16px;
    font-weight: 800;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .m-rh-sub {
    font-size: 11px;
    color: var(--text2);
    margin-top: 4px;
    line-height: 1.4;
  }
  .m-rh-Presets {
    display: flex;
    gap: 7px;
    flex-wrap: wrap;
  }

  /* Steward & Activity & Inbox */
  .m-sub-seg {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
    padding: 4px;
    border-radius: 14px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .m-sub-seg button {
    height: 34px;
    border-radius: 10px;
    font-size: 12px;
    font-weight: 700;
    color: var(--text2);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
  }
  .m-sub-seg button.on {
    background: var(--primary);
    color: #fff;
  }
  .m-cnt-dot {
    padding: 1px 6px;
    border-radius: 999px;
    background: var(--warn);
    color: #141824;
    font-size: 10px;
    font-weight: 800;
  }
  .m-filter-row {
    display: flex;
    gap: 6px;
  }
  .m-fpill {
    height: 28px;
    padding: 0 11px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    font-size: 11px;
    font-weight: 600;
    color: var(--text2);
  }
  .m-fpill.on {
    background: rgba(124, 140, 255, 0.22);
    color: var(--text);
    border-color: var(--primary);
  }
  .m-chain-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .m-chain-card {
    padding: 12px 13px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .m-chain-card.unknown {
    border-color: rgba(246, 199, 106, 0.4);
  }
  .m-chain-card.blocked {
    border-color: rgba(255, 123, 123, 0.4);
  }
  .m-cc-hd {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .m-cc-room {
    font-size: 10px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 6px;
    background: var(--surface2);
    color: var(--text2);
    margin-right: 6px;
  }
  .m-cc-title {
    font-size: 13px;
    font-weight: 700;
  }
  .m-cc-status {
    font-size: 11px;
    font-weight: 700;
  }
  .m-cc-status.ok {
    color: var(--ok);
  }
  .m-cc-status.unknown {
    color: var(--warn);
  }
  .m-cc-status.blocked {
    color: var(--bad);
  }
  .m-cc-time {
    font-size: 11px;
    color: var(--text3);
  }
  .m-ladder {
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 8px 10px;
    border-radius: 12px;
    background: var(--surface2);
    font-size: 11px;
  }
  .m-step {
    display: flex;
    justify-content: space-between;
    gap: 10px;
  }
  .m-step .k {
    color: var(--text3);
    flex-shrink: 0;
  }
  .m-step .v {
    color: var(--text);
    text-align: right;
    word-break: break-all;
  }
  .m-step .v.code {
    font-family: monospace;
    color: var(--cyan);
  }
  .m-step .v.ok {
    color: var(--ok);
    font-weight: 700;
  }
  .m-step .v.unknown {
    color: var(--warn);
    font-weight: 700;
  }
  .m-step .v.blocked {
    color: var(--bad);
    font-weight: 700;
  }

  .m-inbox-card {
    padding: 13px 14px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .m-inbox-card.resolved {
    opacity: 0.62;
  }
  .m-ic-top {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
  }
  .m-ic-tag {
    font-weight: 700;
    color: var(--primary);
  }
  .m-ic-tag.warn {
    color: var(--warn);
  }
  .m-ic-time {
    color: var(--text3);
  }
  .m-ic-title {
    font-size: 14px;
    font-weight: 700;
  }
  .m-ic-desc {
    font-size: 12px;
    color: var(--text2);
    line-height: 1.4;
  }
  .m-ic-done {
    font-size: 11px;
    color: var(--ok);
    font-weight: 700;
    margin-top: 4px;
  }

  /* Chat & NL Scene */
  .m-chat-box,
  .m-nl-card {
    padding: 13px 14px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .m-chat-msgs {
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-height: 250px;
    overflow-y: auto;
  }
  .m-cmsg {
    display: flex;
    flex-direction: column;
    max-width: 86%;
  }
  .m-cmsg.user {
    align-self: flex-end;
    align-items: flex-end;
  }
  .m-cbubble {
    padding: 9px 12px;
    border-radius: 14px;
    background: var(--surface2);
    font-size: 12px;
    line-height: 1.45;
  }
  .m-cmsg.user .m-cbubble {
    background: var(--primary);
    color: #fff;
  }
  .m-ctime {
    font-size: 10px;
    color: var(--text3);
    margin-top: 2px;
  }
  .m-chat-Prompts {
    display: flex;
    gap: 6px;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .m-cprompt {
    height: 28px;
    padding: 0 10px;
    border-radius: 999px;
    background: var(--surface2);
    border: 1px solid var(--line);
    font-size: 11px;
    color: var(--text2);
    white-space: nowrap;
  }
  .m-chat-input-row,
  .m-nl-input-row {
    display: flex;
    gap: 8px;
  }
  .m-nl-hd {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
    font-weight: 700;
  }
  .m-nl-desc {
    font-size: 12px;
    color: var(--text2);
    line-height: 1.4;
  }
  .m-scene-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 9px;
  }
  .m-scene-card {
    min-width: 0;
    width: 100%;
    height: 82px;
  }
  .m-strategy-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .m-strat-item {
    padding: 12px 14px;
    border-radius: 16px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }
  .m-st-title {
    font-size: 13px;
    font-weight: 700;
  }
  .m-st-desc {
    font-size: 11px;
    color: var(--text2);
    margin-top: 2px;
  }

  /* Guard & Music */
  .m-guard-banner {
    padding: 12px 14px;
    border-radius: 16px;
    background: linear-gradient(135deg, rgba(76, 215, 176, 0.14), rgba(17, 26, 43, 0.92));
    border: 1px solid rgba(76, 215, 176, 0.32);
    display: flex;
    gap: 10px;
    align-items: center;
  }
  .m-gb-ico {
    font-size: 24px;
  }
  .m-gb-title {
    font-size: 13px;
    font-weight: 700;
    color: var(--ok);
  }
  .m-gb-sub {
    font-size: 11px;
    color: var(--text2);
    margin-top: 2px;
    line-height: 1.38;
  }
  .m-guard-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 9px;
  }
  .m-gcard {
    padding: 12px;
    border-radius: 16px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .m-gc-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .m-gc-name {
    font-size: 12px;
    font-weight: 700;
  }
  .m-gc-val {
    font-size: 13px;
    font-weight: 800;
  }
  .m-gc-val.ok {
    color: var(--ok);
  }
  .m-gc-meta {
    font-size: 10px;
    color: var(--text3);
  }
  .m-music-card {
    padding: 13px 14px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .m-mc-top {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .m-mc-art {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    font-size: 22px;
    color: #fff;
    flex-shrink: 0;
  }
  .m-mc-tag {
    font-size: 10px;
    color: var(--primary);
    font-weight: 700;
  }
  .m-mc-title {
    font-size: 14px;
    font-weight: 800;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .m-mc-sub {
    font-size: 11px;
    color: var(--text2);
  }
  .m-mc-ctrls {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .m-zone-chips {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 7px;
  }
  .m-zchip {
    height: 34px;
    padding: 0 10px;
    border-radius: 10px;
    background: var(--surface2);
    border: 1px solid var(--line);
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 11px;
    color: var(--text2);
  }
  .m-zchip.on {
    border-color: var(--primary);
    background: rgba(124, 140, 255, 0.16);
    color: var(--text);
    font-weight: 700;
  }

  /* Floating Mini Music + Voice Bar & Bottom 4-Tab Nav */
  .m-float-dock {
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 68px;
    z-index: 20;
    display: flex;
    gap: 8px;
    align-items: center;
  }
  .m-mini-player {
    flex: 1;
    min-width: 0;
    height: 48px;
    padding: 0 12px;
    border-radius: 16px;
    background: rgba(17, 26, 43, 0.92);
    backdrop-filter: blur(16px);
    border: 1px solid var(--line2);
    display: flex;
    align-items: center;
    gap: 9px;
    cursor: pointer;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  }
  :host([data-theme='light']) .m-mini-player {
    background: rgba(255, 255, 255, 0.92);
  }
  .m-mp-info {
    flex: 1;
    min-width: 0;
  }
  .m-mp-title {
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .m-mp-sub {
    font-size: 10px;
    color: var(--text2);
  }
  .m-mp-btn {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    background: var(--surface2);
    color: var(--text);
    font-size: 12px;
    display: grid;
    place-items: center;
  }
  .m-voice-fab {
    height: 48px;
    padding: 0 13px;
    border-radius: 16px;
    background: linear-gradient(135deg, rgba(124, 140, 255, 0.32), rgba(56, 213, 245, 0.24));
    backdrop-filter: blur(16px);
    border: 1px solid rgba(124, 140, 255, 0.5);
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    font-weight: 700;
    color: var(--text);
    flex-shrink: 0;
    box-shadow: 0 8px 24px rgba(56, 213, 245, 0.25);
  }
  .m-tabbar {
    height: 60px;
    border-top: 1px solid var(--line);
    background: rgba(10, 17, 32, 0.92);
    backdrop-filter: blur(16px);
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    flex-shrink: 0;
    z-index: 22;
  }
  :host([data-theme='light']) .m-tabbar {
    background: rgba(255, 255, 255, 0.94);
  }
  .m-tab-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    color: var(--text3);
    font-size: 11px;
    font-weight: 600;
  }
  .m-tab-btn .ico {
    font-size: 17px;
    position: relative;
  }
  .m-tab-btn.active {
    color: var(--primary);
    font-weight: 700;
  }
  .m-nav-dot {
    position: absolute;
    top: -2px;
    right: -6px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--warn);
  }

  /* Bottom Sheet adaptation when in mobile-mode */
  .screen.mobile-mode .sheet-mask {
    align-items: flex-end;
    justify-content: center;
  }
  .screen.mobile-mode .sheet {
    width: 100%;
    max-width: 480px;
    height: auto;
    max-height: 86vh;
    border-left: none;
    border-top: 1px solid var(--line2);
    border-radius: 26px 26px 0 0;
    transform: translateY(100%);
  }
  .screen.mobile-mode .sheet-mask.open .sheet {
    transform: translateY(0);
  }
`,T={bulb:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2Z"/></svg>',ac:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="10" rx="3"/><path d="M6 19c1.5-1 1.5-3 0-4M12 19c1.5-1 1.5-3 0-4M18 19c1.5-1 1.5-3 0-4"/></svg>',curtain:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h18M5 4v16M9 4c0 6-2 10-4 12M19 4v16M15 4c0 6 2 10 4 12"/></svg>',tv:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',fan:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="2"/><path d="M12 10V4a4 4 0 0 1 4 4c0 1.5-1 2-4 2Zm2 2h6a4 4 0 0 1-4 4c-1.5 0-2-1-2-4Zm-2 2v6a4 4 0 0 1-4-4c0-1.5 1-2 4-2Zm-2-2H4a4 4 0 0 1 4-4c1.5 0 2 1 2 4Z"/></svg>',lock:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',plug:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-6 6v4"/></svg>',spark:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z"/></svg>',speaker:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="3"/><circle cx="12" cy="14" r="4"/><circle cx="12" cy="6.5" r="1"/></svg>',play:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7-12-7Z"/></svg>',pause:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',prev:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6V6Zm3.5 6 8.5 6V6l-8.5 6Z"/></svg>',next:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 6h2v12h-2V6ZM6 18l8.5-6L6 6v12Z"/></svg>',shuffle:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',timer:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg>',settings:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',sensor:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7"/></svg>',vacuum:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3"/></svg>'};function ce(){return{rooms:[{id:"living",name:"客厅",occ:!0,temp:24.5,hum:48},{id:"master",name:"主卧",occ:!0,temp:23.8,hum:50},{id:"second",name:"次卧",occ:!1,temp:24,hum:47},{id:"study",name:"书房",occ:!1,temp:24.2,hum:45},{id:"kitchen",name:"餐厨",occ:!1,temp:25.1,hum:52},{id:"bath",name:"卫生间",occ:!1,temp:24.8,hum:62},{id:"balcony",name:"阳台",occ:!1,temp:22.6,hum:55}],devs:[{id:"l_main",room:"living",name:"客厅主灯",type:"light",on:!0,bri:76,ct:4e3,dimmable:!0,supportsCt:!0,fav:!0},{id:"l_strip",room:"living",name:"沙发灯带",type:"light",on:!0,bri:45,ct:3e3,dimmable:!0,supportsCt:!0,fav:!0},{id:"l_spot",room:"living",name:"电视射灯",type:"light",on:!1,bri:60,ct:3500,dimmable:!0,supportsCt:!0},{id:"l_ac",room:"living",name:"客厅空调",type:"ac",on:!0,temp:25,mode:"制冷",fav:!0},{id:"l_cur",room:"living",name:"客厅纱帘",type:"curtain",on:!0,pos:70,fav:!0},{id:"l_tv",room:"living",name:"客厅电视",type:"tv",on:!1,sub:"待机"},{id:"l_air",room:"living",name:"新风净化器",type:"fan",on:!0,sub:"静音 · PM2.5 18"},{id:"l_lock",room:"living",name:"入户门锁",type:"lock",on:!0,sub:"已上锁 · 电量 86%",fav:!0},{id:"m_main",room:"master",name:"主卧吸顶灯",type:"light",on:!1,bri:70,ct:3500,dimmable:!1,supportsCt:!1},{id:"m_bed",room:"master",name:"床头壁灯",type:"light",on:!0,bri:28,ct:2700,dimmable:!1,supportsCt:!1,fav:!0},{id:"m_ac",room:"master",name:"主卧空调",type:"ac",on:!0,temp:24,mode:"睡眠",fav:!0},{id:"m_cur",room:"master",name:"主卧遮光帘",type:"curtain",on:!1,pos:0,fav:!0},{id:"s_main",room:"second",name:"次卧主灯",type:"light",on:!1,bri:80,ct:4e3,dimmable:!0,supportsCt:!0},{id:"s_ac",room:"second",name:"次卧空调",type:"ac",on:!1,temp:25,mode:"制冷"},{id:"s_cur",room:"second",name:"次卧窗帘",type:"curtain",on:!0,pos:100},{id:"st_lamp",room:"study",name:"书桌护眼灯",type:"light",on:!1,bri:85,ct:4500,dimmable:!0,supportsCt:!0},{id:"st_ac",room:"study",name:"书房空调",type:"ac",on:!1,temp:25,mode:"制冷"},{id:"st_plug",room:"study",name:"显示器插座",type:"plug",on:!0,sub:"功率 42W",failNext:!0},{id:"k_main",room:"kitchen",name:"餐厅吊灯",type:"light",on:!0,bri:65,ct:3e3,dimmable:!0,supportsCt:!0},{id:"k_cook",room:"kitchen",name:"操作台灯",type:"light",on:!1,bri:90,ct:4500,dimmable:!0,supportsCt:!0},{id:"k_Dish",room:"kitchen",name:"洗碗机",type:"plug",on:!1,sub:"已待机"},{id:"b_light",room:"bath",name:"镜前灯",type:"light",on:!1,bri:80,ct:4e3,dimmable:!1,supportsCt:!1},{id:"b_heat",room:"bath",name:"浴霸换气",type:"fan",on:!1,sub:"关闭",offline:!0},{id:"ba_light",room:"balcony",name:"阳台吸顶灯",type:"light",on:!1,bri:75,ct:4e3,dimmable:!1,supportsCt:!1},{id:"ba_win",room:"balcony",name:"电动晾衣架",type:"curtain",on:!0,pos:50}],scenes:[{id:"home",name:"回家",desc:"客厅开灯 · 空调 25° · 纱帘打开",room:"all"},{id:"away",name:"离家",desc:"全屋关灯 · 关闭空调 · 检查门窗",room:"all"},{id:"movie",name:"观影",desc:"主灯关闭 · 灯带 25% · 纱帘合上",room:"all"},{id:"sleep",name:"睡眠",desc:"主卧床头 15% · 遮光帘关闭 · 24°",room:"all"},{id:"night",name:"起夜",desc:"走廊与床头微光 12%",room:"all"},{id:"alloff",name:"全屋关灯",desc:"按住 1 秒确认执行",room:"all",hold:!0}],music:{linked:!0,source:"中控屏本机扬声器 · 内置环境音源",playing:!1,shuffle:!1,sleepMin:0,ducked:!1,receipt:null,playlistId:"jazz",trackIdx:0,pos:84,dur:228,masterVol:38,engineMode:"local_synth",streamUrl:"https://ice2.somafm.com/lush-128-mp3",searchQuery:"周杰伦",searching:!1,searchStatus:"无需厂家中转：输入歌手/歌名或对小智说「帮我播放周杰伦的晴天」即可直连在线曲库播放",haMediaEntities:[],selectedHaMediaId:"",zones:[{room:"screen",name:"中控屏本机扬声器",joined:!0,vol:38,online:!0}],playlists:[{id:"jazz",name:"傍晚爵士 · 暖光",desc:"慵懒萨克斯与钢琴 · 适合客厅与晚餐",color:"linear-gradient(135deg,#7C8CFF,#38D5F5)",tag:"JAZZ LOUNGE",tracks:[{t:"Blue in Green (Remastered)",a:"Miles Davis · Bill Evans",dur:228},{t:"Autumn Leaves · Live at Tokyo",a:"Chet Baker Quartet",dur:264},{t:"Waltz for Debby",a:"Bill Evans Trio",dur:242}]},{id:"morning",name:"清晨咖啡 · 轻快原声",desc:"木吉他与轻鼓点 · 唤醒全屋",color:"linear-gradient(135deg,#FFB547,#FF7B7B)",tag:"MORNING CAFE",tracks:[{t:"Sunday Coffee & Sunlight",a:"Norah & Acoustic Trio",dur:198},{t:"Bossa Nova Breeze",a:"Antonio Carlos",dur:215}]},{id:"focus",name:"书房专注 · 纯音乐",desc:"低干扰钢琴与环境弦乐",color:"linear-gradient(135deg,#4CD7B0,#38D5F5)",tag:"DEEP FOCUS",tracks:[{t:"Nuvole Bianche",a:"Ludovico Einaudi",dur:340},{t:"On the Nature of Daylight",a:"Max Richter",dur:372}]},{id:"sleep",name:"助眠白噪音 · 雨夜",desc:"细雨屋檐与远雷 · 可配合 30 分钟定时",color:"linear-gradient(135deg,#5B6CF0,#1E2F4D)",tag:"SLEEP SOUND",tracks:[{t:"森林细雨与壁炉微光",a:"SmartAgent Ambient",dur:600},{t:"海岸潮汐 · 低频放松",a:"SmartAgent Ambient",dur:600}]}]},questions:[{q:"你最近 4 天都在 23:15 左右关掉客厅主灯，以后需要我到点自动调暗吗？",eff:"已记住：每晚 23:15 自动调暗客厅主灯"},{q:"刚才把主卧空调从 26° 调到了 24°，要把 24° 设为睡眠默认温度吗？",eff:"已更新：主卧睡眠默认 24°"}],feed:{txt:"客厅有人且光线偏暗，已把沙发灯带调到 45%，未打扰主卧。",undone:!1,muted:!1}}}function Z(e){const t=Math.max(0,Math.floor(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}function q(e){return e.offline?e.type==="sensor"?"传感器离线":"设备离线 · 请检查电源":e.type==="sensor"?e.sub&&e.sub.trim()?e.sub:e.on?"已触发 · 活跃":"正常 · 待命":e.type==="vacuum"?e.sub&&e.sub.trim()?e.sub:e.on?"正在清扫":"已回充待命":e.on?e.type==="light"?e.dimmable?e.supportsCt?`亮度 ${e.bri??70}% · ${e.ct??4e3}K`:`亮度 ${e.bri??70}%`:"已开启":e.type==="ac"?`${e.mode??"制冷"} · ${e.temp??25}°`:e.type==="curtain"?`开启 ${e.pos??100}%`:e.sub||"开启中":e.type==="curtain"?"已关闭 · 0%":e.sub==="状态待回读"?"状态待回读":"已关闭"}function W(e){const t=String(e||"").trim().toLowerCase();return t==="ke_ting"||t==="客厅"||t==="living"?"living":t==="zhu_wo"||t==="主卧"||t==="master"?"master":t==="ci_wo"||t==="次卧"||t==="second"?"second":t==="shu_fang"||t==="书房"||t==="study"?"study":t==="chu_fang"||t==="厨房"||t==="餐厨"||t==="kitchen"?"kitchen":t==="can_ting"||t==="餐厅"||t==="dining"?"dining":t==="xuan_guan"||t==="玄关"||t==="entry"?"entry":t==="wo_shi"||t==="卧室"||t==="bedroom"?"bedroom":t==="chu_wu_shi"||t==="储物室"||t==="storage"?"storage":t.includes("卫生间")||t.includes("卫浴")||t==="bath"?"bath":t.includes("阳台")||t==="balcony"?"balcony":t||"living"}function Oe(e){var i,n;const t=Number(((i=e==null?void 0:e.attributes)==null?void 0:i.temperature)??((n=e==null?void 0:e.attributes)==null?void 0:n.current_temperature));return Number.isFinite(t)?t:void 0}function Ve(e,t){return t?"设备离线":e==="locked"?"已上锁":e==="unlocked"?"已解锁":"状态未知"}function Ge(e,t,i,n,s,o,p,a){var I,F,A,V,Y;const c=Array.isArray(t)?t.filter(r=>r&&(r.managed||r.in_sa||r.in_smartagent)):[],u=[],v=new Set,w=new Map,k=Array.isArray(e)?e:[],g=(r,...M)=>{w.set(r.toLowerCase(),r);for(const S of M){const L=String(S||"").trim().toLowerCase();L&&w.set(L,r)}},l=r=>{const M=[r==null?void 0:r.space_id,r==null?void 0:r.ha_area_id,r==null?void 0:r.area_id,r==null?void 0:r.room,r==null?void 0:r.area];for(const L of M){const D=String(L||"").trim().toLowerCase();if(!D)continue;const B=w.get(D);if(B)return B;const j=W(D),O=w.get(j.toLowerCase());if(O)return O}const S=String((r==null?void 0:r.room)||(r==null?void 0:r.area)||(r==null?void 0:r.space_id)||(r==null?void 0:r.ha_area_id)||"").trim();return S?W(S):"unassigned"};for(const r of k){const M=String((r==null?void 0:r.name)||(r==null?void 0:r.id)||"").trim();if((!M||M==="默认房间"||(r==null?void 0:r.id)==="mo_ren_fang_jian")&&!c.some(E=>(E.room||E.area)===M||E.ha_area_id===(r==null?void 0:r.id)))continue;const S=W((r==null?void 0:r.id)||M);if(g(S,r==null?void 0:r.id,r==null?void 0:r.ha_area_id,r==null?void 0:r.area_id,M,W(M)),v.has(S))continue;v.add(S);const L=Array.isArray(t)?t.filter($=>l($)===S):[];let D,B;for(const $ of L){const E=String(($==null?void 0:$.entity_id)||""),G=Number($==null?void 0:$.state);Number.isFinite(G)&&(E.includes("temperature")||($==null?void 0:$.device_class)==="temperature"?D=Math.round(G*10)/10:(E.includes("humidity")||($==null?void 0:$.device_class)==="humidity")&&(B=Math.round(G)))}const j=L.some($=>String($==null?void 0:$.domain)==="binary_sensor"&&(String($==null?void 0:$.entity_id).includes("occupancy")||String($==null?void 0:$.entity_id).includes("ren_ti")||($==null?void 0:$.device_class)==="occupancy"||($==null?void 0:$.device_class)==="motion")&&String($==null?void 0:$.state).toLowerCase()==="on"),O=(r==null?void 0:r.presence_state)==="occupied"||(r==null?void 0:r.occupancy_state)==="occupied"||j;u.push({id:S,gatewaySpaceId:String((r==null?void 0:r.id)||M),name:M,occ:O,temp:D,hum:B})}for(const r of c){const M=l(r);if(!v.has(M)){const S=String((r==null?void 0:r.room)||(r==null?void 0:r.area)||"").trim()||(M==="unassigned"?"未分配":M);v.add(M),g(M,S,r==null?void 0:r.space_id,r==null?void 0:r.ha_area_id),u.push({id:M,gatewaySpaceId:String((r==null?void 0:r.space_id)||(r==null?void 0:r.ha_area_id)||S),name:S,occ:!1})}}u.sort((r,M)=>{if(r.id==="unassigned")return 1;if(M.id==="unassigned")return-1;const S=["living","master","second","kitchen","dining","entry","bedroom","storage"],L=S.indexOf(r.id),D=S.indexOf(M.id);return(L===-1?99:L)-(D===-1?99:D)});const d=[];for(const r of c){const M=String((r==null?void 0:r.entity_id)||(r==null?void 0:r.id)||"").trim();if(!M)continue;const S=String((r==null?void 0:r.domain)||M.split(".")[0]||"").toLowerCase();if(S==="sensor"&&(M.endsWith("_temperature")||M.endsWith("_humidity")||M.endsWith("_illuminance")))continue;const L=l(r),D=String((r==null?void 0:r.state)??"unknown").toLowerCase(),B=(r==null?void 0:r.available)===!1||D==="unavailable",j=S==="lock"?D==="locked":!["off","unavailable","unknown","closed","idle","standby","docked","unlocked"].includes(D),O=String((r==null?void 0:r.name)||(r==null?void 0:r.friendly_name)||M).trim();let $="plug",E,G,ee,te=!1,ie=!1,ne,se,oe;if(S==="light"||S==="switch"&&O.includes("灯")){$="light";const J=((I=r==null?void 0:r.attributes)==null?void 0:I.brightness)??(r==null?void 0:r.brightness);te=S==="light"&&typeof J=="number",ie=!!((F=r==null?void 0:r.attributes)!=null&&F.color_temp_kelvin),G=typeof J=="number"?Math.round(J/255*100):j?80:50,ee=((A=r==null?void 0:r.attributes)==null?void 0:A.color_temp_kelvin)||3500,D==="unknown"?E="状态待回读":E=j?"已开启":"已关闭"}else S==="climate"?($="ac",ne=Oe(r),se=D==="heat"?"制热":D==="dry"?"除湿":"制冷"):S==="cover"?($="curtain",oe=typeof((V=r==null?void 0:r.attributes)==null?void 0:V.current_position)=="number"?r.attributes.current_position:j?100:0):S==="fan"?($="fan",E=B?"设备离线":j?"运行中":"已关闭"):S==="lock"?($="lock",E=Ve(D,B)):S==="media_player"?($="tv",E=j?"播放中":"待机"):S==="vacuum"?($="vacuum",E=D==="docked"?"充电座待命":D==="cleaning"?"正在清扫":D==="paused"?"清扫已暂停":D):S==="binary_sensor"||S==="sensor"?($="sensor",B?E="传感器离线":M.includes("men_chuang")||O.includes("门窗")||(r==null?void 0:r.device_class)==="door"?E=D==="on"||D==="open"?"门窗 · 已打开":"门窗 · 已闭合":M.includes("ren_ti")||O.includes("人体")||(r==null?void 0:r.device_class)==="occupancy"||(r==null?void 0:r.device_class)==="motion"?E=D==="on"||D==="detected"?"感知 · 有人":"感知 · 无人":E=j?"已触发 · 活跃":"正常 · 待命"):($="plug",E=j?"已开启":"已关闭");d.push({id:M,entityId:M,room:L,name:O,type:$,on:j,bri:G,ct:ee,dimmable:te,supportsCt:ie,temp:ne,mode:se,pos:oe,sub:E,fav:$!=="sensor"&&D!=="unknown",offline:B,receipt:null})}let m=Array.isArray(i)?[]:p;Array.isArray(i)&&i.length>0&&(m=i.slice(0,6).map(r=>{const M=String((r==null?void 0:r.id)??""),S=String((r==null?void 0:r.title)||(r==null?void 0:r.name)||`场景 ${M}`).trim(),L=String((r==null?void 0:r.room)||"").trim(),D=String((r==null?void 0:r.description)||(L?`${L} · 系统场景`:"SmartAgent 场景")).replace(/^系统固定灯光场景：/,"").replace(/。由 SmartAgent.*$/,""),B=S.includes("全关")||S.includes("关灯");return{id:`gw_scene_${M}`,name:S,desc:D,room:"all",hold:B,gatewaySceneId:M}}));let y=null;const C=((Y=n==null?void 0:n.ai)==null?void 0:Y.data)||(n==null?void 0:n.ai);if(C&&typeof C=="object"){const r=String(C.lastAction||"").trim(),M=Array.isArray(C.actionHistory)&&C.actionHistory.length>0?String(C.actionHistory[0]||"").trim():"",S=r||M;S&&(y=`最近动作：${S}（来自网关实时状态）`)}let R=s&&typeof s=="object"?[]:a;const P=Array.isArray(s==null?void 0:s.items)?s.items:[];return P.length>0&&(R=P.map(r=>({id:String(r.question_id||r.id||""),q:String(r.prompt||r.question||r.title||""),eff:"已提交回答至 SmartAgent 网关。"}))),{rooms:u.length>0?u:[],devs:Array.isArray(t)?d:o,scenes:m,feedTxt:y,questions:R}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ne={CHILD:2},qe=e=>(...t)=>({_$litDirective$:e,values:t});class Ue{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,i,n){this._$Ct=t,this._$AM=i,this._$Ci=n}_$AS(t,i){return this.update(t,i)}update(t,i){return this.render(...i)}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class X extends Ue{constructor(t){if(super(t),this.it=_,t.type!==Ne.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===_||t==null)return this._t=void 0,this.it=t;if(t===we)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const i=[t];return i.raw=i,this._t={_$litType$:this.constructor.resultType,strings:i,values:[]}}}X.directiveName="unsafeHTML",X.resultType=1;const z=qe(X);function K(e){return e==="sending"?h`<span class="badge sending"><i class="spin"></i>下发中</span>`:e==="ok"?h`<span class="badge ok">✓ 已确认</span>`:e==="unknown"?h`<span class="badge unknown">! 回执未知</span>`:_}function ge(e,t,i){if(!e.linked)return _;const n=e.playlists.find(p=>p.id===e.playlistId)||e.playlists[0],s=n.tracks[e.trackIdx%n.tracks.length]||n.tracks[0],o=Math.min(100,Math.round(e.pos/Math.max(1,e.dur)*100));return h`
    <div
      class="dock ${e.playing?"playing":""}"
      id="dockBar"
      @click=${t}
    >
      <div class="cov" style="background:${n.color}">
        <span class="eq"><i></i><i></i><i></i></span>
      </div>
      <div class="meta">
        <div class="tt">${s.t}</div>
        <div class="ar">
          ${s.a} · 中控屏本机扬声器
          ${e.sleepMin?h` · 定时 ${e.sleepMin} 分钟后停`:_}
          ${e.ducked?h` · 语音压低音量中`:_}
        </div>
      </div>
      <div class="zones">
        ${K(e.receipt)}
        <span class="zchip">本机音量 ${e.masterVol}%</span>
      </div>
      <div class="ctrls" @click=${p=>p.stopPropagation()}>
        <button class="cbtn" data-mact="prev" title="上一首" @click=${p=>i("prev",p)}>
          ${z(T.prev)}
        </button>
        <button class="cbtn pri" data-mact="toggle" title="播放/暂停" @click=${p=>i("toggle",p)}>
          ${z(e.playing?T.pause:T.play)}
        </button>
        <button class="cbtn" data-mact="next" title="下一首" @click=${p=>i("next",p)}>
          ${z(T.next)}
        </button>
      </div>
      <div class="p" style="width:${o}%"></div>
    </div>
  `}function We(e,t){const i=e.playlists.find(a=>a.id===e.playlistId)||e.playlists[0],n=i.tracks[e.trackIdx%i.tracks.length]||i.tracks[0],s=Math.min(100,Math.round(e.pos/Math.max(1,e.dur)*100)),o=e.engineMode||"local_synth",p=e.haMediaEntities||[];return e.linked?h`
    <div class="rhead">
      <div class="meta">
        <h2>中控屏背景音乐</h2>
        <span class="pill ${e.playing?"occ":""}">
          ${e.playing?"● 本机播放中":"已暂停"}
        </span>
        <span class="pill">${i.name}</span>
      </div>
      <button class="chip-btn" id="bLinkToggle" @click=${t.onToggleLink}>
        停用中控屏播放器
      </button>
    </div>

    <div class="mpage">
      <div class="mcol">
        <div class="mnow ${e.playing?"playing":""}">
          <div class="mhero">
            <div class="mcover" style="background:${i.color}">
              <div class="tag">${i.tag}</div>
              <div class="big">${i.name.split("·")[0]}</div>
            </div>
            <div class="mmeta">
              <span class="src">
                <span class="eq"><i></i><i></i><i></i></span>${e.source}
              </span>
              <div class="tt">${n.t}</div>
              <div class="ar">${n.a}</div>
              <div class="sub">
                ${o==="local_synth"?`输出设备：中控屏本机扬声器（内置合成器 · 音量 ${e.masterVol}%）`:o==="ha_media"?`联动实体：${e.selectedHaMediaId||"等待发现 HA media_player.*"}`:`直连流地址：${e.streamUrl||"https://ice2.somafm.com/lush-128-mp3"}`}
              </div>
            </div>
          </div>

          <div class="seek">
            <div class="seek-bar" id="seek" @pointerdown=${t.onSeekPointerDown}>
              <div class="seek-fill" style="width:${s}%"></div>
            </div>
            <div class="seek-time">
              <span>${Z(e.pos)}</span>
              <span>${Z(e.dur)}</span>
            </div>
          </div>

          <div class="mctrl">
            <button
              class="mcbtn ${e.shuffle?"on":""}"
              data-mc="shuffle"
              title="随机播放"
              @click=${()=>t.onControl("shuffle")}
            >
              ${z(T.shuffle)}
            </button>
            <button class="mcbtn" data-mc="prev" title="上一首" @click=${()=>t.onControl("prev")}>
              ${z(T.prev)}
            </button>
            <button class="mcbtn play" data-mc="toggle" title="播放/暂停" @click=${()=>t.onControl("toggle")}>
              ${z(e.playing?T.pause:T.play)}
            </button>
            <button class="mcbtn" data-mc="next" title="下一首" @click=${()=>t.onControl("next")}>
              ${z(T.next)}
            </button>
            <button
              class="mcbtn ${e.sleepMin?"on":""}"
              data-mc="timer"
              title="定时停止"
              style="width:auto;padding:0 12px;font-size:12px;font-weight:600;gap:5px;display:inline-flex"
              @click=${()=>t.onControl("timer")}
            >
              ${z(T.timer)}<span>${e.sleepMin?`${e.sleepMin}m`:"定时"}</span>
            </button>
          </div>

          <div class="mvol">
            <div class="bar" id="mvol" @pointerdown=${t.onMasterVolPointerDown}>
              <div class="fill" style="width:${e.masterVol}%"></div>
              <div class="lbl">
                <span>🔊 中控屏本机扬声器音量（左右拖动调节硬件音量）</span>
                <span id="mvolLbl">${e.masterVol}%</span>
              </div>
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text2)">
            <span>
              ${e.receipt==="sending"?"正在同步中控屏播放器…":e.receipt==="ok"?"✓ 中控屏播放器状态已确认":"背景音乐仅代表当前中控屏本机音乐"}
            </span>
            ${K(e.receipt)}
          </div>
        </div>

        <div>
          <div class="sec-t">
            <span>中控屏氛围歌单</span>
            <span>点选立即在本机播放</span>
          </div>
          <div class="pl-grid">
            ${e.playlists.map(a=>h`
                <button
                  class="plc ${a.id===e.playlistId?"on":""}"
                  data-pl="${a.id}"
                  @click=${()=>t.onSelectPlaylist(a.id)}
                >
                  <div class="sw" style="background:${a.color}">♪</div>
                  <div style="min-width:0">
                    <div class="nm">${a.name}</div>
                    <div class="ds">${a.desc}</div>
                  </div>
                </button>
              `)}
          </div>
        </div>
      </div>

      <div class="mcol">
        <div class="mzones">
          <div class="sec-t" style="margin:0 0 2px">
            <span>自研直连音乐引擎（无如影云中转 · 100% 自有界面）</span>
            <span>支持小智语音点歌</span>
          </div>

          <!-- 模式 1：直连在线曲库搜索 + 小智语音点歌（无中转） -->
          <div
            class="zrow ${e.playlistId==="online_search"?"on":""}"
            style="display:flex;flex-direction:column;gap:8px"
          >
            <div class="ztop">
              <div>
                <div class="nm">1. 直连在线曲库搜索 + 小智语音点歌（无中转）</div>
                <div class="st">${e.searchStatus||"输入歌手/歌名或对小智说「帮我播放周杰伦的晴天」即可直连播放"}</div>
              </div>
              <span class="pill ${e.playlistId==="online_search"?"occ":""}">
                ${e.searching?"搜索中…":e.playlistId==="online_search"?"在线播放中":"直连曲库"}
              </span>
            </div>
            <div style="display:flex;gap:8px;align-items:center">
              <input
                class="settings-input"
                style="flex:1;margin:0;height:36px;border-radius:10px;padding:0 12px;background:var(--surface2);border:1px solid var(--line);color:var(--text);font-size:12px"
                .value=${e.searchQuery??"周杰伦"}
                placeholder="输入歌手或歌名（如：周杰伦 晴天 / 陈奕迅 / 邓紫棋）"
                @input=${a=>{var c;return(c=t.onUpdateSearchQuery)==null?void 0:c.call(t,a.target.value)}}
                @keydown=${a=>{var c;a.key==="Enter"&&((c=t.onSearchOnlineMusic)==null||c.call(t,e.searchQuery||"周杰伦"))}}
              />
              <button
                class="chip-btn pri"
                style="height:36px;padding:0 14px;border-radius:10px;font-size:12px"
                @click=${()=>{var a;return(a=t.onSearchOnlineMusic)==null?void 0:a.call(t,e.searchQuery||"周杰伦")}}
              >
                🔍 立即搜索播放
              </button>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${["周杰伦","陈奕迅","邓紫棋","林俊杰","王菲","久石让","古典钢琴","Lo-Fi Chill"].map(a=>h`
                  <button
                    class="chip-btn ${e.searchQuery===a&&e.playlistId==="online_search"?"pri":""}"
                    style="height:26px;padding:0 10px;font-size:11px;border-radius:8px"
                    @click=${()=>{var c;return(c=t.onSearchOnlineMusic)==null?void 0:c.call(t,a)}}
                  >
                    ${a}
                  </button>
                `)}
            </div>
          </div>

          <!-- 模式 2：本机内置合成器 -->
          <div
            class="zrow ${o==="local_synth"?"on":""}"
            style="cursor:pointer"
            @click=${()=>{var a;return(a=t.onSelectEngineMode)==null?void 0:a.call(t,"local_synth")}}
          >
            <div class="ztop">
              <div>
                <div class="nm">2. 中控屏本机内置合成器（AudioTrack / WebAudio）</div>
                <div class="st">无需外部音箱或外网，直接通过中控屏本机喇叭实时播放环境爵士、原声、纯音乐与雨夜白噪音</div>
              </div>
              <span class="pill ${o==="local_synth"?"occ":""}">
                ${o==="local_synth"?"当前使用":"切换"}
              </span>
            </div>
          </div>

          <!-- 模式 3：Home Assistant 媒体播放器集成 -->
          <div
            class="zrow ${o==="ha_media"?"on":""}"
            style="cursor:pointer"
            @click=${()=>{var a;return(a=t.onSelectEngineMode)==null?void 0:a.call(t,"ha_media")}}
          >
            <div class="ztop">
              <div>
                <div class="nm">3. Home Assistant 媒体播放器集成（Music Assistant / DLNA）</div>
                <div class="st">
                  ${p.length>0?`已发现 ${p.length} 个 HA 媒体播放器实体，直接通过网关下发 media_play / volume_set`:"自动发现网关 media_player.* 实体（可在 HA 接入 Music Assistant / Apple Music / 网易云 / MPD）"}
                </div>
              </div>
              <span class="pill ${o==="ha_media"?"occ":""}">
                ${o==="ha_media"?"已联动":"切换"}
              </span>
            </div>
            ${p.length>0?h`
                  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
                    ${p.map(a=>h`
                        <button
                          class="chip-btn ${e.selectedHaMediaId===a.id?"pri":""}"
                          style="height:28px;font-size:11px"
                          @click=${c=>{var u;c.stopPropagation(),(u=t.onSelectHaMedia)==null||u.call(t,a.id)}}
                        >
                          ${a.name} (${a.state})
                        </button>
                      `)}
                  </div>
                `:_}
          </div>

          <!-- 模式 4：开源音乐服务器 / 电台流直连 -->
          <div
            class="zrow ${o==="open_stream"&&e.playlistId!=="online_search"?"on":""}"
            style="cursor:pointer"
            @click=${()=>{var a;return(a=t.onSelectEngineMode)==null?void 0:a.call(t,"open_stream")}}
          >
            <div class="ztop">
              <div>
                <div class="nm">4. 开源音乐服务器 / 电台流直连（Navidrome / Icecast / MPD）</div>
                <div class="st">支持 HTTP/HTTPS 音频流（MP3 / AAC / OGG / FLAC）在中控屏本机直接解码播放</div>
              </div>
              <span class="pill ${o==="open_stream"?"occ":""}">
                ${o==="open_stream"?"直连中":"切换"}
              </span>
            </div>
          </div>

          <div class="sec-t" style="margin:6px 0 2px">
            <span>当前歌单曲目（点击直接切歌）</span>
            <span>${i.tracks.length} 首</span>
          </div>
          ${i.tracks.map((a,c)=>h`
              <div
                class="zrow ${c===e.trackIdx%i.tracks.length?"on":""}"
                style="padding:10px 12px;cursor:pointer"
                @click=${()=>{var u;return(u=t.onSelectTrackIdx)==null?void 0:u.call(t,c)}}
              >
                <div class="ztop">
                  <div>
                    <div class="nm">
                      ${c===e.trackIdx%i.tracks.length&&e.playing?"▶ ":`${c+1}. `}${a.t}
                    </div>
                    <div class="st">${a.a}</div>
                  </div>
                  <span style="font-size:11px;color:var(--text3)">${Z(a.dur)}</span>
                </div>
              </div>
            `)}

          <div style="font-size:11px;color:var(--text3);line-height:1.5;margin-top:4px">
            说明：背景音乐属于中控屏本机功能；唤醒“小智”语音交互时本机音量会自动压低（Audio Ducking），对话结束后自动恢复。
          </div>
        </div>
      </div>
    </div>
  `:h`
      <div class="rhead">
        <div class="meta">
          <h2>中控屏背景音乐</h2>
          <span class="pill">已停用播放器</span>
        </div>
        <button class="chip-btn pri" id="bLinkToggle" @click=${t.onToggleLink}>
          启用中控屏播放器
        </button>
      </div>
      <div
        style="flex:1;border-radius:24px;background:var(--surface);border:1px solid var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:32px;text-align:center;"
      >
        <div style="width:68px;height:68px;border-radius:22px;background:var(--surface2);display:grid;place-items:center;color:var(--text2)">
          ${z(T.speaker)}
        </div>
        <div style="font-size:20px;font-weight:700">中控屏背景音乐已停用</div>
        <div style="font-size:13px;color:var(--text2);max-width:440px;line-height:1.6">
          背景音乐仅代表当前中控屏本机扬声器或绑定的 Home Assistant 媒体播放器，不按每个房间伪造独立音箱。点击右上角即可重新启用。
        </div>
      </div>
    `}function Qe(e,t,i,n){const s=!!e;if(!e)return h`<div class="sheet-mask" id="sheetMask"><div class="sheet" id="sheet"></div></div>`;const o=t.find(c=>c.id===e.room),p=e.receipt==="unknown"?h`<span>⚠️ 没收到设备回执，不会自动重发</span><button class="chip-btn pri" id="bRetry" @click=${n.onRetryRead}>重新读取状态</button>`:e.receipt==="sending"?h`<span>正在下发，等待设备回读…</span><span class="badge sending"><i class="spin"></i>下发中</span>`:h`<span>设备已回读，状态一致</span><span style="color:var(--ok)">● 在线</span>`;let a=h``;if(e.type==="light")if(!e.dimmable)a=h`
        <div
          style="padding:26px 20px;border-radius:18px;background:var(--surface2);border:1px solid var(--line);text-align:center"
        >
          <div
            style="width:74px;height:74px;border-radius:22px;background:${e.on?"rgba(255,181,71,.2)":"var(--surface)"};color:${e.on?"var(--amber)":"var(--text2)"};display:grid;place-items:center;margin:0 auto 12px"
          >
            ${z(T.bulb)}
          </div>
          <div style="font-size:21px;font-weight:700">${e.on?"灯具已开启":"灯具已关闭"}</div>
          <div style="font-size:12px;color:var(--text2);margin-top:6px">
            开关型照明回路（不支持调光与色温调节）· 点击直接切换开关状态
          </div>
        </div>
        <div class="seg" style="grid-template-columns:1fr 1fr;margin-top:8px">
          <button class="${e.on?"":"on"}" @click=${()=>n.onLightPower(!1)}>关灯</button>
          <button class="${e.on?"on":""}" @click=${()=>n.onLightPower(!0)}>开灯</button>
        </div>
      `;else{const c=[{k:2700,n:"暖烛光",c:"#FFB46B"},{k:3500,n:"暖白",c:"#FFD9A8"},{k:4500,n:"自然光",c:"#FFF3DF"},{k:5700,n:"日光",c:"#E6F0FF"}];a=h`
        <div class="vslider-wrap">
          <div class="vslider" id="vBri" @pointerdown=${n.onLightBriPointerDown}>
            <div class="vfill" id="vFill" style="height:${e.on?e.bri??70:0}%"></div>
            <div class="vlbl">
              <span id="vPct">${e.on?`${e.bri??70}%`:"已关"}</span>
              <span style="font-size:13px">上下拖动调光</span>
            </div>
          </div>
        </div>
        ${e.supportsCt!==!1?h`
              <div class="sec-t"><span>色温</span><span>${e.ct??4e3}K</span></div>
              <div class="ct-row">
                ${c.map(u=>h`
                    <button
                      class="ct ${e.ct===u.k?"sel":""}"
                      data-ct="${u.k}"
                      style="background:${u.c}"
                      @click=${()=>n.onLightCt(u.k)}
                    >
                      <span>${u.n}</span><span>${u.k}K</span>
                    </button>
                  `)}
              </div>
            `:_}
        <div class="seg" style="grid-template-columns:1fr 1fr;margin-top:8px">
          <button class="${e.on?"":"on"}" @click=${()=>n.onLightPower(!1)}>关灯</button>
          <button class="${e.on?"on":""}" @click=${()=>n.onLightPower(!0)}>开灯</button>
        </div>
      `}else if(e.type==="sensor")a=h`
      <div
        style="padding:26px 20px;border-radius:18px;background:var(--surface2);border:1px solid var(--line);text-align:center"
      >
        <div
          style="width:74px;height:74px;border-radius:22px;background:${e.on?"rgba(76,215,176,.16)":"var(--surface)"};color:${e.on?"var(--ok)":"var(--text2)"};display:grid;place-items:center;margin:0 auto 12px"
        >
          ${z(T.sensor)}
        </div>
        <div style="font-size:20px;font-weight:700">${q(e)}</div>
        <div style="font-size:12px;color:var(--text2);margin-top:6px">
          传感器仅用于环境感知与状态回传，不支持下发开关控制指令
        </div>
      </div>
    `;else if(e.type==="ac"){const c=["制冷","制热","除湿","睡眠"],u=e.temp??25,k=565*(1-(u-16)/14*.75);a=h`
      <div class="dial">
        <svg viewBox="0 0 220 220">
          <circle
            cx="110"
            cy="110"
            r="90"
            fill="none"
            stroke="rgba(255,255,255,.08)"
            stroke-width="14"
            stroke-dasharray="424 565"
            stroke-dashoffset="-70"
            stroke-linecap="round"
            transform="rotate(135 110 110)"
          />
          <circle
            cx="110"
            cy="110"
            r="90"
            fill="none"
            stroke="#38D5F5"
            stroke-width="14"
            stroke-dasharray="424 565"
            stroke-dashoffset="${k}"
            stroke-linecap="round"
            transform="rotate(135 110 110)"
          />
        </svg>
        <div>
          <div class="temp" id="acT">${u}°</div>
          <div class="sub">${e.on?`${e.mode??"制冷"} · 室内 ${(o==null?void 0:o.temp)!=null?`${o.temp}°`:"--"}`:"已关机"}</div>
        </div>
      </div>
      <div class="step-row">
        <button class="rbtn" id="acMinus" @click=${()=>n.onAcStep(-1)}>−</button>
        <button
          class="rbtn"
          id="acPow"
          style="width:110px;font-size:15px;background:${e.on?"var(--primary)":"var(--surface)"};color:${e.on?"#fff":"var(--text)"}"
          @click=${n.onAcPower}
        >
          ${e.on?"关机":"开机"}
        </button>
        <button class="rbtn" id="acPlus" @click=${()=>n.onAcStep(1)}>+</button>
      </div>
      <div class="sec-t"><span>模式</span></div>
      <div class="seg">
        ${c.map(g=>h`
            <button class="${e.mode===g&&e.on?"on":""}" data-md="${g}" @click=${()=>n.onAcMode(g)}>
              ${g}
            </button>
          `)}
      </div>
    `}else if(e.type==="curtain"){const c=e.pos??(e.on?100:0),u=(100-c)/2;a=h`
      <div class="curtain-vis">
        <div class="pane l" id="cPaneL" style="width:${u}%"></div>
        <div class="pane r" id="cPaneR" style="width:${u}%"></div>
      </div>
      <div class="hslider" id="cSlider" @pointerdown=${n.onCurtainPosPointerDown}>
        <div class="hfill" id="cFill" style="width:${c}%"></div>
        <div class="hlbl">
          <span>拖动调节开合度</span>
          <span id="cPct">${c}%</span>
        </div>
      </div>
      <div class="seg" style="grid-template-columns:repeat(3,1fr)">
        <button class="${c===0?"on":""}" data-cpos="0" @click=${()=>n.onCurtainQuickPos(0)}>全关</button>
        <button class="${c===50?"on":""}" data-cpos="50" @click=${()=>n.onCurtainQuickPos(50)}>半开 50%</button>
        <button class="${c===100?"on":""}" data-cpos="100" @click=${()=>n.onCurtainQuickPos(100)}>全开</button>
      </div>
    `}else e.type==="lock"?a=h`
      <div style="text-align:center;padding:28px 0">
        <div
          style="width:96px;height:96px;border-radius:28px;background:rgba(76,215,176,.15);color:var(--ok);display:grid;place-items:center;margin:0 auto 14px"
        >
          ${z(T.lock)}
        </div>
        <div style="font-size:22px;font-weight:700">${e.on?"门锁已上锁":"门锁已解锁"}</div>
        <div style="font-size:13px;color:var(--text2);margin-top:6px">
          ${e.sub||"高安全设备 · 操作需长按确认并记录日志"}
        </div>
      </div>
      <button
        class="scene hold"
        id="holdLock"
        style="width:100%;height:68px;align-items:center;justify-content:center"
        @pointerdown=${n.onLockHoldPointerDown}
      >
        <div class="bar" id="lockBar" style="width:${i}%"></div>
        <div class="nm">${e.on?"按住 1 秒解锁入户门":"按住 1 秒立即上锁"}</div>
        <div class="ds">松手即取消 · 防止误触</div>
      </button>
    `:a=h`
      <div style="padding:28px 0;text-align:center">
        <div style="font-size:22px;font-weight:700">${e.on?"运行中":"已关闭"}</div>
        <div style="font-size:13px;color:var(--text2);margin-top:6px">${q(e)}</div>
      </div>
      <button
        class="chip-btn pri"
        style="height:54px;font-size:15px"
        ?disabled=${e.offline}
        @click=${n.onGenericToggle}
      >
        ${e.on?"关闭设备":"开启设备"}
      </button>
    `;return h`
    <div
      class="sheet-mask ${s?"open":""}"
      id="sheetMask"
      @click=${c=>{var u;((u=c.target)==null?void 0:u.id)==="sheetMask"&&n.onClose()}}
    >
      <div class="sheet" id="sheet">
        <div class="sheet-hd">
          <div>
            <div class="tt">${e.name}</div>
            <div class="sub">${(o==null?void 0:o.name)??""} · ${q(e)}</div>
          </div>
          <button class="ibtn" id="sClose" @click=${n.onClose}>✕</button>
        </div>
        ${a}
        <div class="sheet-foot">${p}</div>
      </div>
    </div>
  `}function N(e,t,i,n,s){const o=i.find(v=>v.id===e.room);if(e.type==="sensor")return h`
      <div
        class="tile ${e.offline?"offline":""}"
        data-dev="${e.id}"
        style="cursor:default;background:${e.on?"rgba(76,215,176,.08)":"var(--surface)"};border-color:${e.on?"rgba(76,215,176,.3)":"var(--line)"}"
      >
        <div class="th">
          <div class="ic" style="background:${e.on?"rgba(76,215,176,.18)":"var(--surface2)"};color:${e.on?"var(--ok)":"var(--text2)"}">
            ${z(T.sensor)}
          </div>
          <span
            style="font-size:10px;font-weight:600;padding:3px 8px;border-radius:999px;background:var(--surface2);color:var(--text3);border:1px solid var(--line)"
          >
            仅状态反馈
          </span>
        </div>
        <div>
          ${t?h`<div class="rm">${(o==null?void 0:o.name)??""}</div>`:_}
          <div class="nm">${e.name}</div>
          <div class="st" style="color:${e.on?"var(--ok)":"var(--text2)"}">${q(e)}</div>
        </div>
      </div>
    `;const p=e.type==="light",c=p&&!!e.dimmable&&e.on?e.bri??70:0,u=e.type==="ac"&&e.on;return h`
    <div
      class="tile ${e.on?"on":""} ${u?"cool":""} ${e.offline?"offline":""}"
      data-dev="${e.id}"
      @pointerdown=${v=>n(e,v)}
    >
      <div class="fill" style="width:${c}%"></div>
      <div class="th">
        <div class="ic">${z(T[e.type]||T.bulb)}</div>
        <div style="display:flex;align-items:center;gap:4px">
          ${K(e.receipt??null)}
          ${p&&!e.dimmable&&!e.receipt?h`<span
                style="font-size:10px;font-weight:700;padding:3px 8px;border-radius:999px;background:${e.on?"rgba(255,181,71,.2)":"var(--surface2)"};color:${e.on?"var(--amber)":"var(--text3)"}"
              >
                开关 · ${e.on?"开":"关"}
              </span>`:_}
          <button
            class="more"
            data-more="${e.id}"
            title="更多调节"
            @pointerdown=${v=>v.stopPropagation()}
            @click=${v=>{v.stopPropagation(),s(e.id,v)}}
          >
            ›
          </button>
        </div>
      </div>
      <div>
        ${t?h`<div class="rm">${(o==null?void 0:o.name)??""}</div>`:_}
        <div class="nm">${e.name}</div>
        <div class="st">${q(e)}</div>
      </div>
    </div>
  `}function Ze(e,t,i,n,s,o){const p=t.filter(c=>c.type==="light"&&c.on).length,a=t.filter(c=>c.fav);return h`
    <div class="rhead">
      <div class="meta">
        <h2>全屋</h2>
        <span class="pill occ">● 2 人在家</span>
        <span class="pill">${p} 盏灯亮着</span>
      </div>
      <div class="meta">
        <span class="pill">轻点开关 · 左右拖动调亮度 · 点 › 打开细调</span>
      </div>
    </div>

    <div class="scenes">
      ${i.map(c=>h`
          <button
            class="scene ${c.hold?"hold":""}"
            data-scene="${c.id}"
            @click=${()=>{c.hold||o.onSceneClick(c)}}
            @pointerdown=${u=>{c.hold&&o.onSceneHoldPointerDown(c,u)}}
          >
            <div class="bar" style="width:${s[c.id]||0}%"></div>
            <div class="row">
              <span class="nm">${c.name}</span>
              <span style="color:var(--primary)">${z(T.spark)}</span>
            </div>
            <div class="ds">${c.desc}</div>
          </button>
        `)}
    </div>

    <div class="scroll">
      <div class="alert">
        <span><b>提醒</b> · 阳台窗户还开着，室外湿度偏高，建议关闭后再开除湿</span>
        <button class="chip-btn" id="jumpBalcony" @click=${()=>o.onJumpRoom("balcony")}>
          去阳台看看
        </button>
      </div>

      <div>
        <div class="sec-t">
          <span>房间（点卡片进入房间，点右下胶囊一键开关本房间灯）</span>
          <span>${e.length} 个空间</span>
        </div>
        <div class="rooms">
          ${e.map(c=>{const u=t.filter(k=>k.room===c.id&&k.type==="light"),v=u.filter(k=>k.on).length,w=t.find(k=>k.room===c.id&&k.type==="ac");return h`
              <div
                class="rcard ${v>0?"has-on":""}"
                data-go="${c.id}"
                @click=${()=>o.onJumpRoom(c.id)}
              >
                <div class="top-r">
                  <div>
                    <div class="rn">${c.name}</div>
                    <div class="occ ${c.occ?"on":""}">${c.occ?"● 有人":"无人"}</div>
                  </div>
                  <div class="env-mini">${c.temp!=null?`${c.temp}°`:"--"} · ${c.hum!=null?`${c.hum}%`:"--"}</div>
                </div>
                <div class="quick">
                  <button
                    class="qpill ${v>0?"on":""}"
                    data-roomlights="${c.id}"
                    @click=${k=>{k.stopPropagation(),o.onToggleRoomLights(c.id,k)}}
                  >
                    ${z(T.bulb)}<span>${v>0?`${v}/${u.length} 亮`:"灯已关"}</span>
                  </button>
                  <div style="display:flex;gap:6px;align-items:center">
                    ${w?h`<span class="qpill">${w.on?`空调 ${w.temp!=null?`${w.temp}°`:"运行中"}`:"空调关"}</span>`:h`<span></span>`}
                  </div>
                </div>
              </div>
            `})}
        </div>
      </div>

      <div>
        <div class="sec-t">
          <span>常用设备</span>
          <span>在全屋直接控制</span>
        </div>
        <div class="grid">
          ${a.map(c=>N(c,!0,e,o.onTilePointerDown,o.onOpenSheet))}
        </div>
      </div>
    </div>

    ${ge(n,o.onOpenMusic,o.onMusicAction)}
  `}function Je(e,t,i,n,s,o){const p=i.filter(g=>g.room===e.id),a=p.filter(g=>g.type==="light"),c=p.filter(g=>g.type==="ac"||g.type==="curtain"||g.type==="fan"),u=p.filter(g=>["tv","plug","lock","vacuum"].includes(g.type)),v=p.filter(g=>g.type==="sensor"),w=a.some(g=>!!g.dimmable),k=[{id:"r_bright",name:`${e.name}明亮`,desc:"本房间灯光 85%",room:e.id},{id:"r_cozy",name:`${e.name}柔和`,desc:"暖光 35% · 适合放松",room:e.id},{id:"r_off",name:"本房间全关",desc:"按住 1 秒关闭本房间设备",room:e.id,hold:!0}];return h`
    <div class="rhead">
      <div class="meta">
        <h2>${e.name}</h2>
        <span class="pill ${e.occ?"occ":""}">${e.occ?"● 有人":"无人"}</span>
        <span class="pill">🌡 ${e.temp!=null?`${e.temp}°C`:"--"}</span>
        <span class="pill">💧 ${e.hum!=null?`${e.hum}%`:"--"}</span>
      </div>
      <div class="meta">
        <button class="chip-btn" id="backAll" @click=${()=>o.onJumpRoom("all")}>
          ← 返回全屋
        </button>
      </div>
    </div>

    <div class="scenes">
      ${k.map(g=>h`
          <button
            class="scene ${g.hold?"hold":""}"
            data-rscene="${g.id}"
            @click=${()=>{g.hold||o.onSceneClick(g)}}
            @pointerdown=${l=>{g.hold&&o.onSceneHoldPointerDown(g,l)}}
          >
            <div class="bar" style="width:${s[g.id]||0}%"></div>
            <div class="row">
              <span class="nm">${g.name}</span>
              <span style="color:var(--primary)">${z(T.spark)}</span>
            </div>
            <div class="ds">${g.desc}</div>
          </button>
        `)}
    </div>

    <div class="scroll">
      ${a.length?h`
            <div>
              <div class="sec-t">
                <span>${w?"灯光（可调光卡片左右拖动调亮度 · 开关灯轻点切换）":"照明开关（轻点卡片直接开关灯具）"}</span>
                <span>${a.filter(g=>g.on).length}/${a.length} 开启</span>
              </div>
              <div class="grid">
                ${a.map(g=>N(g,!1,t,o.onTilePointerDown,o.onOpenSheet))}
              </div>
            </div>
          `:_}

      ${c.length?h`
            <div>
              <div class="sec-t"><span>温度 · 窗帘 · 空气</span></div>
              <div class="grid">
                ${c.map(g=>N(g,!1,t,o.onTilePointerDown,o.onOpenSheet))}
              </div>
            </div>
          `:_}

      ${u.length?h`
            <div>
              <div class="sec-t"><span>影音 · 插座与安防</span></div>
              <div class="grid">
                ${u.map(g=>N(g,!1,t,o.onTilePointerDown,o.onOpenSheet))}
              </div>
            </div>
          `:_}

      ${v.length?h`
            <div>
              <div class="sec-t">
                <span>环境与状态传感器（仅实时状态反馈 · 不可操作）</span>
                <span>${v.length} 个探头</span>
              </div>
              <div class="grid">
                ${v.map(g=>N(g,!1,t,o.onTilePointerDown,o.onOpenSheet))}
              </div>
            </div>
          `:_}
    </div>

    ${ge(n,o.onOpenMusic,o.onMusicAction)}
  `}function Xe(e,t,i,n,s,o,p,a,c,u,v,w,k,g,l,d,m,y){return h`
    <aside class="side">
      <div class="clock-card">
        <div class="time-row">
          <div class="time" id="clk">${e}</div>
        </div>
        <div class="date" id="dt">${t}</div>
        <div class="wx">
          <span><b>${i}</b>${""}</span>
          <span>实时环境</span>
        </div>
      </div>

      <div class="env">
        <div class="env-c"><div class="k">室内均温</div><div class="v">${s}</div></div>
        <div class="env-c"><div class="k">室内湿度</div><div class="v">${o}</div></div>
        <div class="env-c"><div class="k">空气质量</div><div class="v">${p}</div></div>
        <div class="env-c"><div class="k">在场状态</div><div class="v" id="eHome">${c>0?"有人":"无人"}</div></div>
        <div class="env-c"><div class="k">亮着的灯</div><div class="v" id="eLights">${a} 盏</div></div>
        <div class="env-c"><div class="k">有人房间</div><div class="v" id="eOcc">${c} 间</div></div>
      </div>

      <div class="feed" id="feedCard">
        <div class="tag">
          <span>✦ SmartAgent · 实时动态</span>
          <span style="color:var(--text2);font-weight:500">以网关回读为准</span>
        </div>
        <div class="msg" id="feedTxt">${u}</div>
        <div class="acts">
          ${v?_:h`<button class="chip-btn" id="bUndo" @click=${l}>撤销这次操作</button>`}
          ${w?_:h`<button class="chip-btn" id="bMuteRule" @click=${d}>以后别这样</button>`}
        </div>
      </div>

      ${k?h`
            <div class="q" id="qCard">
              <div class="hd">
                <span>💬 待我回答</span>
                <span id="qIdx">${g}</span>
              </div>
              <div class="qt" id="qTxt">${k.q}</div>
              <div class="acts">
                <button class="chip-btn pri" data-q="yes" @click=${()=>m("yes")}>同意</button>
                <button class="chip-btn" data-q="later" @click=${()=>m("later")}>暂时不要</button>
                <button class="chip-btn" data-q="never" @click=${()=>m("never")}>不用了</button>
              </div>
            </div>
          `:_}

      <button class="voice" id="bVoice" @click=${y}>
        <div class="orb"></div>
        <div>
          <div class="t1">说“小智”，或点我说话</div>
          <div class="t2">“把客厅灯调暗一点” · “我要睡觉了”</div>
        </div>
      </button>
    </aside>
  `}function Ke(e,t,i,n,s,o,p){const a=i.zones.filter(v=>v.joined&&v.online),c=i.linked&&i.playing&&a.length>0,u=i.linked?c?"音乐 · 播放中":"音乐":"音乐 · 未接入";return h`
    <header class="top">
      <div class="brand">
        <div class="logo">✦</div>
        <div>
          <div class="t1">我的家</div>
          <div class="t2" id="greet">${n}</div>
        </div>
      </div>

      <nav class="tabs" id="tabs" role="tablist" aria-label="房间切换">
        <button
          class="tab ${e==="all"?"active":""}"
          data-room="all"
          role="tab"
          aria-selected="${e==="all"?"true":"false"}"
          @click=${()=>p.onSelectRoom("all")}
        >
          全屋
        </button>
        ${t.map(v=>h`
            <button
              class="tab ${e===v.id?"active":""}"
              data-room="${v.id}"
              role="tab"
              aria-selected="${e===v.id?"true":"false"}"
              @click=${()=>p.onSelectRoom(v.id)}
            >
              ${v.occ?h`<span class="dot"></span>`:_}${v.name}
            </button>
          `)}
      </nav>

      <div class="top-right">
        <button
          class="mus-pill ${c?"on playing":""} ${e==="music"?"active":""}"
          id="bMusic"
          title="背景音乐"
          @click=${p.onToggleMusicView}
        >
          <span class="eq"><i></i><i></i><i></i></span>
          <span id="musPillTxt">${u}</span>
        </button>
        <div
          class="net ${o==="warn"?"warn":o==="bad"?"bad":""}"
          id="netBadge"
          title="网络与网关设置"
          @click=${p.onOpenSettings}
        >
          <i></i><span id="netTxt">${s}</span>
        </div>
        <button class="ibtn" id="bTheme" title="切换日/夜外观" @click=${p.onToggleTheme}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        </button>
        <button class="ibtn" id="bSaver" title="进入息屏时钟" @click=${p.onOpenSaver}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
          </svg>
        </button>
        ${p.onSwitchToMobile?h`
              <button
                class="ibtn"
                id="bMobileView"
                title="切换至手机端 V5 竖屏布局"
                @click=${p.onSwitchToMobile}
              >
                📱
              </button>
            `:_}
        <button class="ibtn" id="bSettings" title="极简设置/诊断" @click=${p.onOpenSettings}>
          ${z(T.settings)}
        </button>
      </div>
    </header>
  `}function Ye(e,t,i,n,s,o){return h`
    <div class="vo ${e?"open":""}" id="vo">
      ${t?h`<div
            id="vDuckHint"
            style="display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:999px;background:rgba(56,213,245,.15);border:1px solid rgba(56,213,245,.35);font-size:12px;color:var(--cyan)"
          >
            🔉 已自动把背景音乐调低，说完恢复
          </div>`:_}
      <div class="vorb"></div>
      <div class="vtranscript" id="vSaid">${i}</div>
      <div class="vsteps" id="vSteps">
        <span class="vstep ${n===0?"on":""}">1 听见</span>
        <span class="vstep ${n===1?"on":""}">2 理解</span>
        <span class="vstep ${n===2?"on":""}">3 执行</span>
        <span class="vstep ${n===3?"on":""}">4 设备已回读</span>
      </div>
      <div class="vreply" id="vAns">${s}</div>
      <button class="chip-btn" id="vClose" style="height:40px;padding:0 20px" @click=${o}>
        关闭 (Esc)
      </button>
    </div>
  `}function et(e,t,i,n,s,o,p,a="--",c=0,u="以传感器回读为准"){const v=n.zones.filter(l=>l.joined&&l.online),w=n.linked&&n.playing&&v.length>0,k=n.playlists.find(l=>l.id===n.playlistId)||n.playlists[0],g=k.tracks[n.trackIdx%k.tracks.length]||k.tracks[0];return h`
    <div class="saver ${e?"open":""}" id="saver" @click=${p}>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:16px;color:#6c7893">我的家 · 轻触屏幕任意位置唤醒</span>
        ${w?h`<span id="sMus" style="display:inline-flex;align-items:center;gap:8px;font-size:15px;color:#8fa0c2">
              ♪ 正在播放 · <b id="sMusTrack" style="color:#dde3f0">${g.t} · ${g.a}</b>
            </span>`:_}
      </div>
      <div>
        <div class="big-t" id="sClk">${t}</div>
        <div class="big-d" id="sDt">${i}</div>
      </div>
      <div class="bot">
        <span>室内 <b>${s}</b> · 湿度 <b>${a}</b></span>
        <span>有人房间 <b id="sHome">${c} 间</b></span>
        <span>开启的灯 <b id="sLights">${o} 盏</b></span>
        <span>全屋安防 <b>${u}</b></span>
      </div>
    </div>
  `}function tt(e,t,i,n){return e?h`
    <div
      class="sheet-mask open"
      id="settingsMask"
      @click=${s=>{var o;((o=s.target)==null?void 0:o.id)==="settingsMask"&&n()}}
    >
      <div
        class="sheet"
        style="width:760px;max-width:92vw;background:var(--bg2);border-left:1px solid var(--line2);padding:24px 26px;gap:16px"
      >
        <div
          class="sheet-hd"
          style="padding-bottom:14px;border-bottom:1px solid var(--line)"
        >
          <div style="display:flex;align-items:center;gap:12px">
            <div
              style="width:42px;height:42px;border-radius:14px;background:linear-gradient(135deg,var(--primary),var(--cyan));display:grid;place-items:center;color:#08101d;font-weight:900;box-shadow:0 8px 20px rgba(91,108,240,.35)"
            >
              ${z(T.settings)}
            </div>
            <div>
              <div class="tt" style="font-size:19px;font-weight:800">系统设置与中枢诊断 · 极简设置/诊断</div>
              <div class="sub" style="margin-top:2px">显示与息屏 · 语音免唤醒 · 网关受限配对 · 能耗与视觉感知</div>
            </div>
          </div>
          <button
            class="chip-btn"
            style="height:38px;padding:0 16px;border-radius:12px;font-weight:700"
            @click=${n}
          >
            ✕ 完成并返回
          </button>
        </div>
        <div class="scroll" style="gap:14px;padding-right:4px">
          ${t}
          ${i}
        </div>
      </div>
    </div>
  `:_}function it(e){return z(T[e]||T.bulb)}function me(e){return z(e==="away"||e==="alloff"?T.power||T.spark:e==="movie"?T.tv:(e==="sleep"||e==="night")&&T.moon||T.spark)}function fe(e){return e.hold?{tag:"长按 1s",color:"#FF7B7B"}:e.id==="sleep"||e.id==="night"?{tag:"睡眠安享",color:"#7C8CFF"}:e.id==="movie"?{tag:"影音联动",color:"#38D5F5"}:{tag:"一键执行",color:"#FFB547"}}function de(e){return Z(e)}function be(e){return e.playlists.find(t=>t.id===e.playlistId)||e.playlists[0]}function xe(e){const t=be(e);return t.tracks[e.trackIdx%t.tracks.length]||t.tracks[0]}function pe(){return{activityChains:[{id:"act-1",title:"客厅渐亮夜灯与柔光灯带",time:"21:18:04",room:"客厅",trigger:"人体存在传感器 binary_sensor.living_presence",condition:"室内照度 12lx < 40lx · 非休息模式",decision:"夜间柔和跟人亮灯策略（rule_night_soft_follow）",action:"light.turn_on(l_strip, brightness=35%, kelvin=2700)",receipt:"已回读确认 ✓ (38ms)",status:"ok",statusText:"已回读确认 ✓"},{id:"act-2",title:"书房台灯状态同步异常",time:"20:42:19",room:"书房",trigger:"用户手势点击 tile(s_desk)",condition:"Zigbee 路由节点响应超时",decision:"单次下发控制指令（遵守不自动重发契约）",action:"light.turn_on(s_desk)",receipt:"! 回执未知 · 未收到物理状态回流",status:"unknown",statusText:"未确认 · 不自动重发"},{id:"act-3",title:"主卧睡前温度微调",time:"20:15:00",room:"主卧",trigger:"AI 习惯引擎定时预热",condition:"主卧温度 26.1°C · 湿度 52%",decision:"睡前舒适温控策略",action:"climate.set_temperature(m_ac, 24°C, mode=sleep)",receipt:"已回读确认 ✓ (51ms)",status:"ok",statusText:"已回读确认 ✓"},{id:"act-4",title:"远程语音请求开启玄关门锁",time:"18:09:42",room:"玄关",trigger:"远场语音意图 lock.unlock(e_lock)",condition:"高风险设备 r3 安全防线触发",decision:"管家策略拦截：门锁严禁无授权远场自动解锁",action:"已拦截 · 未下发物理指令",receipt:"安全防线已保护 · 仅只读展示",status:"blocked",statusText:"安全拦截 · r3 只读"}],inboxItems:[{id:"inb-1",kind:"habit",tag:"AI 习惯候选 · 置信度 91%",time:"10 分钟前",title:"将「23:30 主卧自动切入休息模式」设为固定规则？",desc:"过去 7 天你有 6 天在 23:25–23:40 关闭主卧顶灯并保留床头 15% 微光。"},{id:"inb-2",kind:"warn",tag:"设备异常提醒 · Zigbee",time:"46 分钟前",title:"书房台灯 (s_desk) 信号弱或掉线",desc:"最近一次控制未收到物理回执，建议检查书房插座供电或网关信号。"}],sceneDrafts:[{id:"draft-read",name:"周末午后阅读",prompt:"周末下午把客厅纱帘关到 50%，打开沙发灯带 45% 暖光，播放轻音乐",actionsSummary:"客厅纱帘 50% · 沙发灯带 45% (3200K) · 背景音乐《午后原声》",approved:!1}],chatMessages:[{role:"ai",text:"晚上好！全屋目前有 4 盏灯亮起，客厅与主卧有人。你可以直接对我说「把客厅灯调暗一点」、「开启主卧休息模式」，或让我帮你生成新场景。",time:"21:15"}]}}function nt(e,t){if(e.offline)return"离线 · 请检查供电";if(e.receipt==="sending")return"指令已下发 · 待回读…";if(e.receipt==="unknown")return"! 回执未知 · 请核对";if(e.type==="light")return e.on?e.dimmable?`已开启 · ${e.bri??80}%`:"已开启":"已关闭";if(e.type==="ac")return e.on?`${e.mode||"制冷"} ${e.temp??25}°`:"已关闭";if(e.type==="curtain")return(e.pos??0)>5?`开启 ${e.pos}%`:"已关闭";if(e.type==="lock")return"已上锁 · 安全只读";if(e.type==="speaker"){const i=t.zones.find(n=>n.room===e.room);return!i||!i.online?"离线":t.linked&&t.playing&&i.joined?`播放中 · 音量 ${i.vol}%`:`待机 · 音量 ${i.vol}%`}return e.on?e.sub||"运行中":"已关闭"}function he(e,t,i,n){const s=e.type==="speaker"?t.zones.find(c=>c.room===e.room):null,o=e.type==="speaker"?!!(t.linked&&t.playing&&(s!=null&&s.joined)&&(s!=null&&s.online)):!!(e.on&&!e.offline),p=e.type==="light"&&e.dimmable&&e.on?e.bri||0:e.type==="speaker"&&o&&s?s.vol:0;let a=_;return e.offline?a=h`<span class="m-badge off">离线</span>`:e.receipt==="sending"?a=h`<span class="m-badge wait">下发中…</span>`:e.receipt==="unknown"?a=h`<span class="m-badge warn">! 未确认</span>`:e.receipt==="ok"?a=h`<span class="m-badge ok">✓ 已确认</span>`:e.type==="lock"&&(a=h`<span class="m-badge lock">安全只读</span>`),h`
    <div
      class="tile m-tile ${o?"on":""} ${e.offline?"off":""}"
      data-id="${e.id}"
      @pointerdown=${c=>n.onTilePointerDown(e,c)}
    >
      <div class="fill" style="width:${p}%"></div>
      <div class="top">
        <div class="ico">${it(e.type)}</div>
        <div style="display:flex;align-items:center;gap:4px">
          ${a}
          <button
            class="more"
            title="细腻调节"
            @pointerdown=${c=>c.stopPropagation()}
            @click=${c=>{c.stopPropagation(),n.onOpenSheet(e.id)}}
          >
            ›
          </button>
        </div>
      </div>
      <div>
        <div class="nm">${i?`${i} · ${e.name}`:e.name}</div>
        <div class="st">${nt(e,t)}</div>
      </div>
    </div>
  `}function ue(e){const t=e.temp!=null?`${e.temp}°C`:"--",i=e.hum!=null?`${e.hum}%`:"--";return`${t} · ${i}`}function st(e){const t=e.map(n=>n.temp).filter(n=>typeof n=="number"&&Number.isFinite(n)),i=e.map(n=>n.hum).filter(n=>typeof n=="number"&&Number.isFinite(n));return{avgTemp:t.length>0?`${(t.reduce((n,s)=>n+s,0)/t.length).toFixed(1)}°`:"--",avgHum:i.length>0?`${Math.round(i.reduce((n,s)=>n+s,0)/i.length)}%`:"--"}}function ot(e,t){const i=e.devs.filter(a=>a.type==="light"&&a.on&&!a.offline).length,n=e.rooms.filter(a=>a.occ).length,s=e.rooms.find(a=>a.id===e.activeRoomId)||null,{avgTemp:o,avgHum:p}=st(e.rooms);return h`
    <div class="m-tab-body">
      <!-- Room Pills Horizontal Bar -->
      <div class="m-room-pills" role="tablist" aria-label="房间切换">
        <button
          class="m-rpill ${e.activeRoomId==="all"?"active":""}"
          @click=${()=>t.onSelectRoom("all")}
        >
          全屋
        </button>
        ${e.rooms.map(a=>{const c=!!e.roomRestMap[a.id];return h`
            <button
              class="m-rpill ${e.activeRoomId===a.id?"active":""}"
              @click=${()=>t.onSelectRoom(a.id)}
            >
              ${a.occ?h`<span class="m-occ-dot"></span>`:_}
              <span>${a.name}</span>
              ${c?h`<span title="休息模式中">🌙</span>`:_}
            </button>
          `})}
      </div>

      <!-- 6-Cell Micro Environment Bar -->
      <div class="m-env-strip">
        <div class="m-env-cell">
          <span class="k">室外</span>
          <span class="v">--</span>
        </div>
        <div class="m-env-cell">
          <span class="k">室内均温</span>
          <span class="v">${o}</span>
        </div>
        <div class="m-env-cell">
          <span class="k">湿度</span>
          <span class="v">${p}</span>
        </div>
        <div class="m-env-cell">
          <span class="k">PM2.5</span>
          <span class="v">--</span>
        </div>
        <div class="m-env-cell">
          <span class="k">亮灯</span>
          <span class="v amber">${i} 盏</span>
        </div>
        <div class="m-env-cell">
          <span class="k">有人房间</span>
          <span class="v ok">${n} 间</span>
        </div>
      </div>

      <!-- AI Proactive Feed Card (Aligned with V5 Left Sidebar Feed) -->
      <div class="feed m-feed">
        <div class="tag">
          <span>✦ 小智管家 · 刚刚为你处理</span>
          <span>可随时撤销</span>
        </div>
        <div class="msg">${e.feedTxt}</div>
        <div class="acts">
          <button
            class="chip-btn"
            ?disabled=${e.feedUndone}
            style=${e.feedUndone?"opacity:0.5":""}
            @click=${t.onUndoFeed}
          >
            ${e.feedUndone?"✓ 已撤销":"撤销这次操作"}
          </button>
          <button
            class="chip-btn"
            ?disabled=${e.feedMuted}
            style=${e.feedMuted?"opacity:0.5":""}
            @click=${t.onMuteFeed}
          >
            ${e.feedMuted?"✓ 已记住偏好":"以后别这样"}
          </button>
        </div>
      </div>

      <!-- Owner Question Card (Aligned with V5 Owner Question) -->
      ${e.curQ?h`
            <div class="q m-q">
              <div class="hd">
                <span>💡 管家贴心询问</span>
                <span>${e.qCounter}</span>
              </div>
              <div class="qt">${e.curQ.q}</div>
              <div class="acts">
                <button class="chip-btn pri" @click=${()=>t.onAnswerQuestion("yes")}>同意</button>
                <button class="chip-btn" @click=${()=>t.onAnswerQuestion("later")}>暂时不要</button>
                <button class="chip-btn" @click=${()=>t.onAnswerQuestion("no")}>不用了</button>
              </div>
            </div>
          `:_}

      ${e.activeRoomId==="all"?h`
            <!-- Quick Scenes Horizontal Scroll -->
            <div class="m-sec-hd">
              <span>常用场景</span>
              <span class="sub">点按即执行 · 离家/全关需按住 1 秒防误触</span>
            </div>
            <div class="scenes m-scenes">
              ${e.scenes.map(a=>{const c=e.holdProgressMap[a.id]||0,u=fe(a);return h`
                  <div
                    class="scene m-scene"
                    data-scene="${a.id}"
                    @pointerdown=${v=>{a.hold&&t.onSceneHoldPointerDown(a,v)}}
                    @click=${()=>{a.hold||t.onSceneClick(a)}}
                  >
                    <div class="bar" style="width:${c}%"></div>
                    <div class="s-top">
                      <div class="s-ico" style="color:${u.color}">${me(a.id)}</div>
                      <span class="s-tag">${u.tag}</span>
                    </div>
                    <div>
                      <div class="s-name">${a.name}</div>
                      <div class="s-desc">${a.desc}</div>
                    </div>
                  </div>
                `})}
            </div>

            <!-- 2-Column Room Overview Cards with 1-Tap Light & Rest Mode Toggles -->
            <div class="m-sec-hd">
              <span>房间速览与免打扰</span>
              <span class="sub">点按进入房间 · 可一键开关房间灯或切休息模式</span>
            </div>
            <div class="m-room-grid">
              ${e.rooms.map(a=>{const c=e.devs.filter(w=>w.room===a.id),u=c.filter(w=>w.type==="light"&&w.on&&!w.offline).length,v=!!e.roomRestMap[a.id];return h`
                  <div
                    class="m-rcard ${u>0?"lit":""} ${v?"rest":""}"
                    @click=${()=>t.onSelectRoom(a.id)}
                  >
                    <div class="m-rc-top">
                      <div>
                        <div class="m-rc-name">
                          <span>${a.name}</span>
                          ${a.occ?h`<span class="m-occ-dot" title="有人"></span>`:_}
                        </div>
                        <div class="m-rc-env">${ue(a)}</div>
                      </div>
                      <span class="m-rc-cnt">${c.length} 设备</span>
                    </div>
                    <div class="m-rc-actions" @click=${w=>w.stopPropagation()}>
                      <button
                        class="m-mini-pill ${u>0?"lit":""}"
                        @click=${()=>t.onToggleRoomLights(a.id)}
                      >
                        💡 ${u>0?`${u} 盏亮`:"全关"}
                      </button>
                      <button
                        class="m-mini-pill ${v?"rest":""}"
                        title="切换本房休息免打扰模式"
                        @click=${()=>t.onToggleRoomRest(a.id)}
                      >
                        ${v?"🌙 休息中":"☀ 正常"}
                      </button>
                    </div>
                  </div>
                `})}
            </div>

            <!-- High-Frequency Devices 2-Column Grid -->
            <div class="m-sec-hd">
              <span>高频受控设备</span>
              <span class="sub">单击开关 · 左右滑调光 · 点 › 弹出细腻控制</span>
            </div>
            <div class="m-tile-grid">
              ${e.devs.filter(a=>a.fav).map(a=>{var u;const c=((u=e.rooms.find(v=>v.id===a.room))==null?void 0:u.name)||"";return he(a,e.music,c,t)})}
            </div>
          `:h`
            <!-- Single Room Focus View -->
            ${s?h`
                  <div class="m-room-hero">
                    <div class="m-rh-top">
                      <div>
                        <div class="m-rh-title">
                          <span>${s.name}</span>
                          <span class="pill ${s.occ?"occ":""}" style="height:24px;font-size:11px">
                            ${s.occ?"● 有人在房间":"○ 当前无人"}
                          </span>
                        </div>
                        <div class="m-rh-sub">温湿 ${ue(s)} · ${e.roomRestMap[s.id]?"🌙 休息模式已开启（暂停自动亮灯与语音打扰）":"☀ 自动跟随与语音播报正常"}</div>
                      </div>
                      <button
                        class="chip-btn ${e.roomRestMap[s.id]?"pri":""}"
                        @click=${()=>t.onToggleRoomRest(s.id)}
                      >
                        ${e.roomRestMap[s.id]?"🌙 退出休息":"🌙 设为休息"}
                      </button>
                    </div>
                    <div class="m-rh-Presets">
                      <button
                        class="chip-btn"
                        @click=${()=>t.onSceneClick({id:"r_bright",name:"本房明亮",desc:"85% 4000K",room:s.id})}
                      >
                        ☀ 明亮会客
                      </button>
                      <button
                        class="chip-btn"
                        @click=${()=>t.onSceneClick({id:"r_cozy",name:"本房柔和",desc:"35% 2700K",room:s.id})}
                      >
                        🕯 柔和氛围
                      </button>
                      <button
                        class="chip-btn"
                        @click=${()=>t.onSceneClick({id:"r_off",name:"关闭本房",desc:"除门锁外全关",room:s.id})}
                      >
                        ⏻ 本房全关
                      </button>
                    </div>
                  </div>
                `:_}

            <div class="m-tile-grid">
              ${e.devs.filter(a=>a.room===e.activeRoomId).map(a=>he(a,e.music,null,t))}
            </div>
          `}
    </div>
  `}function at(e,t){const i=e.inboxItems.filter(s=>!s.resolved).length+(e.curQ?1:0),n=e.activityChains.filter(s=>e.activityFilter==="ok"?s.status==="ok":e.activityFilter==="warn"?s.status!=="ok":!0);return h`
    <div class="m-tab-body">
      <!-- Sub-navigation aligned with V5 Admin UI (#activity / #inbox / Steward Chat) -->
      <div class="m-sub-seg">
        <button
          class="${e.stewardSub==="activity"?"on":""}"
          @click=${()=>t.onSelectStewardSub("activity")}
        >
          ⛓ 执行链路 (${e.activityChains.length})
        </button>
        <button
          class="${e.stewardSub==="inbox"?"on":""}"
          @click=${()=>t.onSelectStewardSub("inbox")}
        >
          📥 待处理 ${i>0?h`<span class="m-cnt-dot">${i}</span>`:_}
        </button>
        <button
          class="${e.stewardSub==="chat"?"on":""}"
          @click=${()=>t.onSelectStewardSub("chat")}
        >
          ✦ 问小智
        </button>
      </div>

      ${e.stewardSub==="activity"?h`
            <div class="m-sec-hd">
              <span>五步透明执行链路 (对齐 V5 #activity)</span>
              <span class="sub">严守真实物理回执 · 未知绝不伪装成功</span>
            </div>
            <div class="m-filter-row">
              <button
                class="m-fpill ${e.activityFilter==="all"?"on":""}"
                @click=${()=>t.onSelectActivityFilter("all")}
              >
                全部 (${e.activityChains.length})
              </button>
              <button
                class="m-fpill ${e.activityFilter==="ok"?"on":""}"
                @click=${()=>t.onSelectActivityFilter("ok")}
              >
                已回读确认 ✓
              </button>
              <button
                class="m-fpill ${e.activityFilter==="warn"?"on":""}"
                @click=${()=>t.onSelectActivityFilter("warn")}
              >
                未确认 / 安全拦截
              </button>
            </div>

            <div class="m-chain-list">
              ${n.map(s=>h`
                  <div class="m-chain-card ${s.status}">
                    <div class="m-cc-hd">
                      <div>
                        <span class="m-cc-room">${s.room}</span>
                        <span class="m-cc-title">${s.title}</span>
                      </div>
                      <span class="m-cc-status ${s.status}">${s.statusText}</span>
                    </div>
                    <div class="m-cc-time">${s.time} · 5 步全链路回执审计</div>
                    <div class="m-ladder">
                      <div class="m-step">
                        <span class="k">1. 触发源</span>
                        <span class="v">${s.trigger}</span>
                      </div>
                      <div class="m-step">
                        <span class="k">2. 感知条件</span>
                        <span class="v">${s.condition}</span>
                      </div>
                      <div class="m-step">
                        <span class="k">3. 管家决策</span>
                        <span class="v">${s.decision}</span>
                      </div>
                      <div class="m-step">
                        <span class="k">4. 动作下发</span>
                        <span class="v code">${s.action}</span>
                      </div>
                      <div class="m-step">
                        <span class="k">5. 物理回执</span>
                        <span class="v ${s.status}">${s.receipt}</span>
                      </div>
                    </div>
                  </div>
                `)}
            </div>
          `:e.stewardSub==="inbox"?h`
              <div class="m-sec-hd">
                <span>待处理中心 (对齐 V5 #inbox)</span>
                <span class="sub">集中处理主动询问、习惯候选与设备离线告警</span>
              </div>
              ${e.curQ?h`
                    <div class="q m-q">
                      <div class="hd">
                        <span>💡 实时询问 · ${e.qCounter}</span>
                        <span>高优先级</span>
                      </div>
                      <div class="qt">${e.curQ.q}</div>
                      <div class="acts">
                        <button class="chip-btn pri" @click=${()=>t.onAnswerQuestion("yes")}>同意执行</button>
                        <button class="chip-btn" @click=${()=>t.onAnswerQuestion("later")}>稍后</button>
                        <button class="chip-btn" @click=${()=>t.onAnswerQuestion("no")}>忽略</button>
                      </div>
                    </div>
                  `:_}

              <div class="m-chain-list">
                ${e.inboxItems.map(s=>h`
                    <div class="m-inbox-card ${s.resolved?"resolved":""}">
                      <div class="m-ic-top">
                        <span class="m-ic-tag ${s.kind}">${s.tag}</span>
                        <span class="m-ic-time">${s.time}</span>
                      </div>
                      <div class="m-ic-title">${s.title}</div>
                      <div class="m-ic-desc">${s.desc}</div>
                      ${s.resolved?h`<div class="m-ic-done">✓ 已处理归档</div>`:h`
                            <div class="acts" style="display:flex;gap:8px;margin-top:6px">
                              <button class="chip-btn pri" @click=${()=>t.onResolveInbox(s.id,!0)}>
                                ${s.kind==="habit"?"✓ 采纳为固定规则":"✓ 已知晓并核对"}
                              </button>
                              <button class="chip-btn" @click=${()=>t.onResolveInbox(s.id,!1)}>
                                暂不处理
                              </button>
                            </div>
                          `}
                    </div>
                  `)}
              </div>
            `:h`
              <div class="m-sec-hd">
                <span>自然语言对话管家</span>
                <span class="sub">支持直接控设备、查状态、生成场景草稿</span>
              </div>
              <div class="m-chat-box">
                <div class="m-chat-msgs">
                  ${e.chatMessages.map(s=>h`
                      <div class="m-cmsg ${s.role}">
                        <div class="m-cbubble">${s.text}</div>
                        <div class="m-ctime">${s.role==="ai"?"✦ 小智管家":"我"} · ${s.time}</div>
                      </div>
                    `)}
                </div>
                <div class="m-chat-Prompts">
                  ${["把客厅主灯调到 50%","开启主卧休息模式","放点爵士乐","查看全屋亮灯状态"].map(s=>h`
                      <button class="m-cprompt" @click=${()=>t.onSendChat(s)}>${s}</button>
                    `)}
                </div>
                <div class="m-chat-input-row">
                  <input
                    class="settings-input"
                    placeholder="对小智说点什么，如：把客厅灯关掉…"
                    .value=${e.chatInput}
                    @input=${s=>t.onChatInput(s.target.value)}
                    @keydown=${s=>{s.key==="Enter"&&t.onSendChat()}}
                  />
                  <button class="chip-btn pri" style="height:42px;padding:0 16px" @click=${()=>t.onSendChat()}>
                    发送
                  </button>
                </div>
              </div>
            `}
    </div>
  `}function rt(e,t){const i=Object.values(e.roomRestMap).filter(Boolean).length;return h`
    <div class="m-tab-body">
      <!-- Natural Language Scene Draft Generator -->
      <div class="m-nl-card">
        <div class="m-nl-hd">
          <span>✦ 一句话生成 AI 场景草稿</span>
          <span class="pill" style="height:22px;font-size:10px">先草稿 · 审核后生效</span>
        </div>
        <div class="m-nl-desc">
          描述你想要的居家氛围，小智会自动解析房间与设备动作并生成「待审核草稿」，绝不未经确认私自改动家庭自动化。
        </div>
        <div class="m-nl-input-row">
          <input
            class="settings-input"
            placeholder="例如：每天22点半把主卧调成15%暖光并开24度睡眠空调"
            .value=${e.scenePromptInput}
            @input=${n=>t.onScenePromptInput(n.target.value)}
          />
          <button class="chip-btn pri" style="height:42px;padding:0 14px" @click=${()=>t.onCreateSceneDraft()}>
            生成草稿
          </button>
        </div>
        <div class="m-chat-Prompts" style="margin-top:6px">
          ${["观影微光：关主灯、灯带25%、关窗帘","专注办公：书房台灯85%冷白光、关客厅音乐"].map(n=>h`
              <button class="m-cprompt" @click=${()=>t.onCreateSceneDraft(n)}>+ ${n}</button>
            `)}
        </div>
      </div>

      <!-- Pending Scene Drafts -->
      ${e.sceneDrafts.length>0?h`
            <div class="m-sec-hd">
              <span>待审核 / 已生成场景草稿 (${e.sceneDrafts.length})</span>
              <span class="sub">对齐 /api/v1/ai-scenes/create-from-text</span>
            </div>
            <div class="m-chain-list">
              ${e.sceneDrafts.map(n=>h`
                  <div class="m-inbox-card">
                    <div class="m-ic-top">
                      <span class="m-ic-tag habit">${n.approved?"✓ 已批准进入场景库":"● 待主人审核草稿"}</span>
                      <span class="m-ic-time">AI 编排</span>
                    </div>
                    <div class="m-ic-title">${n.name}</div>
                    <div class="m-ic-desc">原始描述：“${n.prompt}”</div>
                    <div class="m-ic-desc" style="color:var(--primary);margin-top:2px">动作编排：${n.actionsSummary}</div>
                    <div class="acts" style="display:flex;gap:8px;margin-top:6px">
                      ${n.approved?_:h`
                            <button class="chip-btn pri" @click=${()=>t.onApproveSceneDraft(n.id)}>
                              ✓ 批准并加入常用场景
                            </button>
                          `}
                      <button class="chip-btn" @click=${()=>t.onDeleteSceneDraft(n.id)}>删除</button>
                    </div>
                  </div>
                `)}
            </div>
          `:_}

      <!-- Full Scenes Grid -->
      <div class="m-sec-hd">
        <span>全屋常用场景 (${e.scenes.length})</span>
        <span class="sub">离家与全屋关灯需按住 1 秒防误触</span>
      </div>
      <div class="m-scene-grid">
        ${e.scenes.map(n=>{const s=e.holdProgressMap[n.id]||0,o=fe(n);return h`
            <div
              class="scene m-scene-card"
              data-scene="${n.id}"
              @pointerdown=${p=>{n.hold&&t.onSceneHoldPointerDown(n,p)}}
              @click=${()=>{n.hold||t.onSceneClick(n)}}
            >
              <div class="bar" style="width:${s}%"></div>
              <div class="s-top">
                <div class="s-ico" style="color:${o.color}">${me(n.id)}</div>
                <span class="s-tag">${o.tag}</span>
              </div>
              <div>
                <div class="s-name">${n.name}</div>
                <div class="s-desc">${n.desc}</div>
              </div>
            </div>
          `})}
      </div>

      <!-- V5 #auto Strategy Summary -->
      <div class="m-sec-hd">
        <span>管家主动策略摘要 (对齐 V5 #auto)</span>
        <span class="sub">无需复杂流程图 · 透明可控</span>
      </div>
      <div class="m-strategy-list">
        <div class="m-strat-item">
          <div>
            <div class="m-st-title">🚶 进出房间灯光跟随</div>
            <div class="m-st-desc">检测到有人进入且照度低于 40lx 自动缓亮；无人 5 分钟后自动缓灭</div>
          </div>
          <span class="pill occ">运行中</span>
        </div>
        <div class="m-strat-item">
          <div>
            <div class="m-st-title">🌙 房间休息免打扰保护</div>
            <div class="m-st-desc">
              当前已有 ${i} 个房间开启休息模式，休息房间内暂停主动亮灯与 TTS 播报
            </div>
          </div>
          <span class="pill">${i} 间开启</span>
        </div>
      </div>
    </div>
  `}function Q(e,t,i,n,s,o){const p=i?i.name:t,a=i?i.offline?"设备离线":i.sub||"状态未知":n,c=i&&!i.offline?"ok":"";return h`
    <div class="m-gcard" @click=${()=>o==null?void 0:o()}>
      <div class="m-gc-top">
        <span class="m-gc-name">${e} ${p}</span>
        <span class="m-badge lock">安全只读</span>
      </div>
      <div class="m-gc-val ${c}">${a}</div>
      <div class="m-gc-meta">${i?"以网关实时回读为准":s}</div>
    </div>
  `}function ve(e,t){return e.find(i=>i.type==="sensor"&&t.some(n=>i.name.includes(n)||i.id.includes(n)))||null}function lt(e,t){const i=e.devs.find(o=>o.type==="lock")||null,n=ve(e.devs,["水","water","leak"]),s=ve(e.devs,["燃","烟","gas","smoke"]);return h`
    <div class="m-guard-grid">
      ${Q("🔒","智能门锁",i,"未接入实时门锁","请在管理端接入后查看",i?()=>t.onOpenSheet(i.id):void 0)}
      ${Q("📷","视觉与猫眼监控",null,"未接入中控屏实时摘要","请在管理端「边缘视觉」查看 Frigate 实时状态")}
      ${Q("💧","水阀与水浸传感器",n,"未接入实时传感器","暂无已纳管水浸传感器")}
      ${Q("🔥","燃气与烟雾传感器",s,"未接入实时传感器","暂无已纳管燃气/烟雾传感器")}
    </div>
  `}function ct(e,t){return h`
      <!-- Host Connection & Accessibility Card -->
      <div class="m-sec-hd">
        <span>主机连接与显示偏好</span>
        <span class="sub">与如影中控屏共享网关令牌</span>
      </div>
      <div class="m-strategy-list">
        <div class="m-strat-item">
          <div>
            <div class="m-st-title">👵 长辈大字关怀模式</div>
            <div class="m-st-desc">放大手机端字号与触控按钮，精简次要参数展示</div>
          </div>
          <button class="tgl ${e.elderMode?"on":""}" @click=${t.onToggleElderMode}></button>
        </div>
        <div class="m-strat-item">
          <div>
            <div class="m-st-title">🏠 默认家庭与切换（当前：${e.currentHouseholdName||"我的家"}）</div>
            <div class="m-st-desc">
              打开手机端自动直达默认家庭；进入后可随时切换家庭或更改下次默认进入的家庭
            </div>
          </div>
          <button
            class="chip-btn pri"
            @click=${()=>{var i;return(i=t.onOpenHouseholdSheet)==null?void 0:i.call(t)}}
          >
            切换家庭
          </button>
        </div>
        <div class="m-strat-item">
          <div>
            <div class="m-st-title">🔗 家庭网关配对与系统设置</div>
            <div class="m-st-desc">状态：${e.netLabel} · 支持局域网直连与远程中继</div>
          </div>
          <button class="chip-btn pri" @click=${t.onOpenSettings}>打开配置</button>
        </div>
      </div>
  `}function dt(e){return e.netLabel.includes("云端")?e.netLabel:e.netTone==="ok"?"在家直连":e.netLabel}function pt(e,t){const i=be(e.music),n=xe(e.music);return h`
    <div class="m-tab-body">
      <!-- V5 r3 Security & Water/Gas Read-Only Status Board -->
      <div class="m-sec-hd">
        <span>安防与水电燃气看板 (V5 r3 只读契约)</span>
        <span class="sub">严格只读 · 零误触防线</span>
      </div>
      <div class="m-guard-banner">
        <div class="m-gb-ico">🛡</div>
        <div>
          <div class="m-gb-title">全屋安防与水电气处于受保护状态</div>
          <div class="m-gb-sub">
            为防止手机口袋误触或远场语音误解锁，门锁、摄像头、总水阀与燃气热水器遵循 V5 <b>r3 安全只读契约</b>，仅展示实时回读状态。
          </div>
        </div>
      </div>

      ${lt(e,t)}

      <!-- Full Mobile Multi-Zone Music Player -->
      <div class="m-sec-hd">
        <span>全屋多房间音乐 (Music Assistant)</span>
        <span class="sub">${e.music.source}</span>
      </div>
      <div class="m-music-card">
        <div class="m-mc-top">
          <div class="m-mc-art" style="background:${i.color}">♪</div>
          <div style="flex:1;min-width:0">
            <div class="m-mc-tag">${i.name}</div>
            <div class="m-mc-title">${n.t}</div>
            <div class="m-mc-sub">${n.a} · ${de(e.music.pos)} / ${de(e.music.dur)}</div>
          </div>
          <div class="m-mc-ctrls">
            <button class="ibtn" style="width:38px;height:38px" @click=${()=>t.onMusicAction("prev")}>⏮</button>
            <button
              class="ibtn"
              style="width:44px;height:44px;background:var(--primary);color:#fff;border:none"
              @click=${()=>t.onMusicAction("toggle")}
            >
              ${e.music.playing?"⏸":"▶"}
            </button>
            <button class="ibtn" style="width:38px;height:38px" @click=${()=>t.onMusicAction("next")}>⏭</button>
          </div>
        </div>

        <div class="m-room-pills" style="padding:2px 0">
          ${e.music.playlists.map(s=>h`
              <button
                class="m-rpill ${e.music.playlistId===s.id?"active":""}"
                @click=${()=>t.onSelectPlaylist(s.id)}
              >
                ♪ ${s.name}
              </button>
            `)}
        </div>

        <div style="font-size:11px;color:var(--text2);margin-top:2px">播放房间分组（点按加入或退出）：</div>
        <div class="m-zone-chips">
          ${e.music.zones.map(s=>h`
              <button
                class="m-zchip ${s.joined?"on":""}"
                ?disabled=${!s.online}
                @click=${()=>t.onToggleMusicZone(s.room)}
              >
                <span>${s.name}</span>
                <span>${s.online?s.joined?`● ${s.vol}%`:"未加入":"离线"}</span>
              </button>
            `)}
        </div>
      </div>

      ${ct(e,t)}
    </div>
  `}function ht(e,t){if(!e.householdSheetOpen)return _;const i=e.households||[];return h`
    <div
      class="sheet-mask open"
      @click=${n=>{var s;n.target===n.currentTarget&&((s=t.onCloseHouseholdSheet)==null||s.call(t))}}
    >
      <div class="sheet" style="gap:12px;padding:20px 18px 26px">
        <div class="sheet-hd">
          <div>
            <div class="tt" style="font-size:17px;font-weight:800">切换家庭与默认家庭</div>
            <div class="sub" style="margin-top:2px">下次打开手机端将直接进入标记为「★ 默认家庭」的主机</div>
          </div>
          <button class="ibtn m-ibtn" @click=${()=>{var n;return(n=t.onCloseHouseholdSheet)==null?void 0:n.call(t)}}>✕</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;max-height:56vh;overflow-y:auto">
          ${i.map(n=>{const s=n.gateways[0];return h`
              <div
                class="m-inbox-card"
                style="border-color:${n.is_current?"var(--primary)":"var(--line)"}"
              >
                <div class="m-ic-top">
                  <span class="m-ic-tag">
                    ${n.is_default?"★ 默认家庭":n.role==="owner"?"家庭所有者":"家庭成员"}
                  </span>
                  <span class="m-ic-time">${n.is_current?"● 当前所在":""}</span>
                </div>
                <div class="m-ic-title">${n.name}</div>
                ${n.gateways.length===0?h`<div class="m-ic-desc">该家庭暂无已绑定主机</div>`:n.gateways.map(o=>h`
                        <div
                          style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:6px;border-top:1px solid var(--line);margin-top:4px"
                        >
                          <div>
                            <div style="font-size:13px;font-weight:700">${o.display_name}</div>
                            <div style="font-size:11px;color:${o.online?"var(--ok)":"var(--text3)"}">
                              ${o.online?"● 主机在线":"○ 主机离线"}
                              ${o.is_default?" · 默认进入主机":""}
                            </div>
                          </div>
                          <div style="display:flex;gap:6px">
                            ${!n.is_default||!o.is_default?h`
                                  <button
                                    class="chip-btn ${o.is_current?"pri":""}"
                                    ?disabled=${e.switchingHousehold}
                                    @click=${()=>{var p;return(p=t.onSwitchHousehold)==null?void 0:p.call(t,n.id,o.id,!0)}}
                                  >
                                    ${o.is_current?"★ 设为默认家庭":"进入并设为默认"}
                                  </button>
                                `:_}
                            ${o.is_current?_:h`
                                  <button
                                    class="chip-btn pri"
                                    ?disabled=${!o.online||e.switchingHousehold}
                                    @click=${()=>{var p;return(p=t.onSwitchHousehold)==null?void 0:p.call(t,n.id,o.id,!1)}}
                                  >
                                    ${e.switchingHousehold?"切换中…":"仅本次进入"}
                                  </button>
                                `}
                          </div>
                        </div>
                      `)}
                ${s?_:_}
              </div>
            `})}
        </div>
      </div>
    </div>
  `}function ut(e,t){const i=xe(e.music),n=e.music.zones.filter(p=>p.joined&&p.online).length,s=e.inboxItems.filter(p=>!p.resolved).length+(e.curQ?1:0),o=e.currentHouseholdName||"我的家";return h`
    <div class="m-shell ${e.elderMode?"elder":""}">
      <!-- Mobile Sticky Header -->
      <header class="m-header">
        <button
          class="m-brand"
          style="background:transparent;border:none;padding:0;text-align:left;cursor:pointer;color:inherit"
          title="点击切换家庭或设置默认家庭"
          @click=${()=>{var p;return(p=t.onOpenHouseholdSheet)==null?void 0:p.call(t)}}
        >
          <div class="dot" style="width:28px;height:28px;border-radius:9px;font-size:13px">✦</div>
          <div>
            <div class="m-b-title" style="display:flex;align-items:center;gap:4px">
              <span>${o}</span>
              <span style="font-size:11px;color:var(--primary)">▾</span>
            </div>
            <div class="m-b-sub">${e.greetingText}</div>
          </div>
        </button>
        <div class="m-hdr-right">
          <div class="status-pill" title="网关连接状态">
            <span class="sdot ${e.netTone==="warn"?"warn":e.netTone==="bad"?"bad":""}"></span>
            <span>${dt(e)}</span>
          </div>
          <button class="ibtn m-ibtn" title="切换深浅色主题" @click=${t.onToggleTheme}>
            ${e.themeMode==="dark"?"☀":"☾"}
          </button>
          <button
            class="ibtn m-ibtn"
            title="切换至如影墙面中控屏横屏布局"
            @click=${t.onSwitchToWallPanel}
          >
            🖥
          </button>
        </div>
      </header>

      <!-- Scrollable Tab Viewport -->
      <main class="m-viewport">
        ${e.tab==="home"?ot(e,t):e.tab==="steward"?at(e,t):e.tab==="auto"?rt(e,t):pt(e,t)}
      </main>

      <!-- Floating Mini Music Bar + Glowing Xiaozhi Voice Trigger -->
      <div class="m-float-dock">
        <div
          class="m-mini-player ${e.music.playing&&e.music.linked?"playing":""}"
          @click=${()=>t.onSelectTab("guard")}
        >
          <span class="eq"><i></i><i></i><i></i></span>
          <div class="m-mp-info">
            <div class="m-mp-title">${i.t}</div>
            <div class="m-mp-sub">
              ${e.music.playing?`播放中 · ${n} 个房间`:"已暂停 · 点按进入音乐"}
            </div>
          </div>
          <button
            class="m-mp-btn"
            title="播放/暂停"
            @click=${p=>{p.stopPropagation(),t.onMusicAction("toggle")}}
          >
            ${e.music.playing?"⏸":"▶"}
          </button>
          <button
            class="m-mp-btn"
            title="下一首"
            @click=${p=>{p.stopPropagation(),t.onMusicAction("next")}}
          >
            ⏭
          </button>
        </div>

        <button class="m-voice-fab" title="唤醒小智语音管家" @click=${t.onOpenVoice}>
          <div class="orb" style="width:32px;height:32px"></div>
          <span>叫小智</span>
        </button>
      </div>

      <!-- 4-Tab Bottom Navigation Bar -->
      <nav class="m-tabbar" role=" navigation" aria-label="手机端底部导航">
        <button class="m-tab-btn ${e.tab==="home"?"active":""}" @click=${()=>t.onSelectTab("home")}>
          <span class="ico">🏠</span>
          <span class="lbl">家</span>
        </button>
        <button class="m-tab-btn ${e.tab==="steward"?"active":""}" @click=${()=>t.onSelectTab("steward")}>
          <span class="ico">
            ✦
            ${s>0?h`<i class="m-nav-dot"></i>`:_}
          </span>
          <span class="lbl">管家与记录</span>
        </button>
        <button class="m-tab-btn ${e.tab==="auto"?"active":""}" @click=${()=>t.onSelectTab("auto")}>
          <span class="ico">⚡</span>
          <span class="lbl">场景与自动</span>
        </button>
        <button class="m-tab-btn ${e.tab==="guard"?"active":""}" @click=${()=>t.onSelectTab("guard")}>
          <span class="ico">🛡</span>
          <span class="lbl">守护与音乐</span>
        </button>
      </nav>

      ${ht(e,t)}
    </div>
  `}var vt=Object.defineProperty,gt=Object.getOwnPropertyDescriptor,b=(e,t,i,n)=>{for(var s=n>1?void 0:n?gt(t,i):t,o=e.length-1,p;o>=0;o--)(p=e[o])&&(s=(n?p(t,i,s):p(s))||s);return n&&s&&vt(t,i,s),s};function mt(){return typeof ce=="function"?ce():{rooms:[],devs:[],scenes:[],music:{linked:!0,source:"Music Assistant · 本地无损",playing:!0,shuffle:!1,sleepMin:0,ducked:!1,receipt:null,playlistId:"jazz",trackIdx:0,pos:84,dur:228,masterVol:38,zones:[],playlists:[{id:"jazz",name:"爵士",desc:"",color:"#7C8CFF",tag:"JAZZ",tracks:[{t:"Blue in Green",a:"Miles Davis",dur:228}]}]},questions:[],feed:{txt:"",undone:!1,muted:!1}}}let f=class extends ke{constructor(){super(...arguments),this.activeRoomId="all",this.themeMode="dark",this.clockText="20:36",this.dateText="11月4日 · 星期三",this.greetingText="晚上好 · 全屋舒适",this._initData=mt(),this.rRooms=this._initData.rooms,this.rDevs=this._initData.devs,this.rScenes=this._initData.scenes,this.rMusic=this._initData.music,this.rQuestions=this._initData.questions,this.qIdx=0,this.rFeed=this._initData.feed,this.sheetDevId=null,this.holdProgressMap={},this.lockHoldPct=0,this.voiceModalOpen=!1,this.voiceTranscript="正在听你说…",this.voiceStageIdx=0,this.voiceReply="",this.isAmbientMode=!1,this.showSettingsDrawer=!1,this.settingsTab="display",this.screenBriPct=78,this.saverTimeoutMin=1,this.ttsVolPct=72,this.wakeEnabled=!0,this.wakeSensitivity="mid",this.musicDuckEnabled=!0,this._initMobile=typeof pe=="function"?pe():{activityChains:[],inboxItems:[],sceneDrafts:[],chatMessages:[]},this._manualLayoutOverride=null,this.isMobileLayout=!1,this.mobileTab="home",this.mobileStewardSub="activity",this.mobileActivityFilter="all",this.mobileElderMode=!1,this.roomRestMap={master:!1,living:!1},this.mobileActivityChains=this._initMobile.activityChains,this.mobileInboxItems=this._initMobile.inboxItems,this.mobileSceneDrafts=this._initMobile.sceneDrafts,this.mobileScenePromptInput="",this.mobileChatMessages=this._initMobile.chatMessages,this.mobileChatInput="",this.currentHouseholdName="我的家",this.mobileHouseholds=[{id:"local-home",name:"我的家",role:"owner",is_current:!0,is_default:!0,gateways:[{id:"local-gw",display_name:"当前家庭主机",online:!0,is_current:!0,is_default:!0}]}],this.householdSheetOpen=!1,this.switchingHousehold=!1,this.aiState={status:"idle",lastAction:"",lastCorrection:"",recentAiActions:[],actionHistory:[],frigateEvents:[],criticalEvent:null,presenceState:{}},this.devices={},this.energyStats=[],this.activeDetailDevice=null,this.gatewayUrlInput="",this.pairingTokenInput="",this.pairingBusy=!1,this.pairingHint="",this.pairingExpressStatus="idle",this.pairingQrDataUrl="",this.connectionState="connecting",this.feedStatus={},this.voiceStage="idle",this.voiceReplyText="",this.wakewordEnabled=!1,this.scenes=[],this.pendingDeviceControlConfirmation=null,this.isConfirmingDeviceControl=!1,this.actionNotice=null,this.voicePipeline=null,this.idleTimer=null,this.clockTimer=null,this.musicTimer=null,this.liveSyncTimer=null,this.expressWatch=new $e,this.lastLiveSyncAt=0,this._liveSyncGeneration=0,this._liveSyncAbortController=null,this._unsubscribeStateManager=null,this._unsubscribeAuthRequired=null,this.voiceDemoTimers=[],this.actionNoticeTimer=null,this.deviceRefreshTimers=new Set,this._prevMusicPlaying=!1,this._handleVisibilityChange=()=>{if(!(typeof document>"u")){if(document.visibilityState==="hidden"){this.liveSyncTimer&&(clearInterval(this.liveSyncTimer),this.liveSyncTimer=null);return}this._startLiveSyncTimer(),this._fetchLiveGatewayData()}},this._dismissAmbientMode=()=>{this.isAmbientMode=!1,Date.now()-this.lastLiveSyncAt>=3e4&&this._fetchLiveGatewayData()},this._syncViewportLayoutMode=()=>{var i;if(typeof window>"u")return;if(this._manualLayoutOverride){this.isMobileLayout=this._manualLayoutOverride==="mobile";return}const e=new URLSearchParams(((i=window.location)==null?void 0:i.search)||""),t=(e.get("view")||e.get("mode")||"").toLowerCase();if(t==="mobile"||t==="phone"){this.isMobileLayout=!0;return}if(t==="wall"||t==="screen"||t==="panel"){this.isMobileLayout=!1;return}this.isMobileLayout=(window.innerWidth||1280)<=820},this._handleKeyDown=e=>{this._resetIdleTimer(),e.key==="Escape"&&(this.sheetDevId=null,this.showSettingsDrawer=!1,this.voiceModalOpen&&this._closeVoiceOverlay(),this.isAmbientMode&&(this.isAmbientMode=!1))},this._resetIdleTimer=()=>{typeof window>"u"||(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=window.setTimeout(()=>{!this.voiceModalOpen&&!this.sheetDevId&&!this.showSettingsDrawer&&(this.isAmbientMode=!0)},6e4))},this._audioCtx=null,this._audioChordTimer=null,this._streamAudioEl=null,this._handleTilePointerDown=(e,t)=>{if(e.offline||e.type==="sensor")return;if(e.type==="speaker"){this._handleSpeakerTileGesture(e.room,t);return}const i=t.currentTarget,n=t.clientX,s=t.clientY;let o=!1,p=!1;const a=i.getBoundingClientRect(),c=e.type==="light"&&!!e.dimmable,u=window.setTimeout(()=>{o||(p=!0,this.sheetDevId=e.id)},420),v=k=>{const g=k.clientX-n,l=k.clientY-s;if((Math.abs(g)>8||Math.abs(l)>8)&&(o=!0,clearTimeout(u)),o&&c){const d=Math.max(5,Math.min(100,Math.round((k.clientX-a.left)/a.width*100)));e.on=!0,e.bri=d,this.rDevs=[...this.rDevs]}},w=()=>{clearTimeout(u),window.removeEventListener("pointermove",v),window.removeEventListener("pointerup",w),!p&&(o&&c?this._sendDevCommand(e,()=>{},{forceBri:!0}):(!o||!c)&&this._toggleDev(e.id))};window.addEventListener("pointermove",v),window.addEventListener("pointerup",w)},this._webSpeechWakeRecognizer=null,this._openVoiceOverlay=()=>{this.voiceModalOpen=!0,this._prevMusicPlaying=this.rMusic.linked&&this.rMusic.playing,this._prevMusicPlaying&&(this.rMusic={...this.rMusic,ducked:!0},this._syncWebAudioEngine(this.rMusic)),this.voiceStageIdx=0,this.voiceTranscript="正在听你说…",this.voiceReply="",this._initVoiceAndWakeEngines(),this.connectionState==="connected"&&this.voicePipeline?this.voicePipeline.start().catch(e=>{const t=e instanceof Error?e.message:String(e||"语音通道启动失败");this.voiceTranscript="语音采集未就绪",this.voiceReply=`语音启动失败：${t}（未执行任何控制动作）`}):(this.voiceTranscript="网关未连接或语音服务未初始化",this.voiceReply="当前无法启动语音识别，请确认中控屏已连接网关并授予麦克风权限。")},this._closeVoiceOverlay=()=>{this.voiceModalOpen=!1,this.voiceDemoTimers.forEach(e=>clearTimeout(e)),this.voiceDemoTimers=[],this.rMusic.ducked&&(this.rMusic={...this.rMusic,ducked:!1},this._syncWebAudioEngine(this.rMusic)),this.voicePipeline&&this.voicePipeline.stop()}}_startLiveSyncTimer(){typeof window>"u"||this.liveSyncTimer!==null||(this.liveSyncTimer=window.setInterval(()=>{typeof document<"u"&&document.visibilityState==="hidden"||this.isAmbientMode&&Date.now()-this.lastLiveSyncAt<3e5||this._fetchLiveGatewayData()},3e4))}connectedCallback(){var t,i,n,s,o,p;if(super.connectedCallback(),typeof window>"u")return;const e=H;(t=e==null?void 0:e.pauseBackgroundPolling)==null||t.call(e),this.gatewayUrlInput=((i=e==null?void 0:e.getGatewayUrl)==null?void 0:i.call(e))||"",this._tickClock(),this.clockTimer=window.setInterval(()=>this._tickClock(),1e3),this.musicTimer=window.setInterval(()=>this._tickMusic(),1e3),this._startLiveSyncTimer(),this._resetIdleTimer(),window.addEventListener("pointerdown",this._resetIdleTimer,{passive:!0}),window.addEventListener("keydown",this._handleKeyDown),window.addEventListener("resize",this._syncViewportLayoutMode),document.addEventListener("visibilitychange",this._handleVisibilityChange),this._syncViewportLayoutMode(),e&&(typeof e.getConnectionState=="function"&&(this.connectionState=e.getConnectionState()),typeof e.getFeedStatus=="function"&&(this.feedStatus=e.getFeedStatus()),(n=this._unsubscribeStateManager)==null||n.call(this),this._unsubscribeStateManager=((s=e.subscribe)==null?void 0:s.call(e,(a,c,u,v,w,k,g)=>{if(Array.isArray(a)){const l={};a.forEach(d=>{(d!=null&&d.id||d!=null&&d.entity_id)&&(l[d.entity_id||d.id]=d)}),this.devices=l}else a&&typeof a=="object"&&(this.devices={...a});c&&typeof c=="object"&&(this.aiState={...c},c.lastAction&&(this.rFeed={txt:c.lastAction,undone:!1,muted:!1})),Array.isArray(u)&&(this.energyStats=[...u]),g&&typeof g=="object"&&(this.feedStatus={...g}),this._syncGatewayToRedesign()}))??null,(o=this._unsubscribeAuthRequired)==null||o.call(this),this._unsubscribeAuthRequired=((p=e.subscribeAuthorizationRequired)==null?void 0:p.call(e,()=>{this._handleGatewayAuthFailure(401)}))??null,H.refreshManagedDevices().catch(()=>{})),this._ensurePairingWatchIfNeeded(),this._fetchLiveGatewayData(),this._loadCloudHouseholds(),this._initVoiceAndWakeEngines()}disconnectedCallback(){super.disconnectedCallback(),this.expressWatch.stop(),this._liveSyncGeneration+=1,this._liveSyncAbortController&&(this._liveSyncAbortController.abort(),this._liveSyncAbortController=null),this._unsubscribeStateManager&&(this._unsubscribeStateManager(),this._unsubscribeStateManager=null),this._unsubscribeAuthRequired&&(this._unsubscribeAuthRequired(),this._unsubscribeAuthRequired=null);for(const e of this.deviceRefreshTimers)clearTimeout(e);if(this.deviceRefreshTimers.clear(),this.actionNoticeTimer!==null&&(clearTimeout(this.actionNoticeTimer),this.actionNoticeTimer=null),this.voiceDemoTimers.forEach(e=>clearTimeout(e)),this.voiceDemoTimers=[],this._audioChordTimer!==null&&(clearInterval(this._audioChordTimer),this._audioChordTimer=null),this._streamAudioEl&&(this._streamAudioEl.pause(),this._streamAudioEl=null),this._audioCtx&&(this._audioCtx.close().catch(()=>{}),this._audioCtx=null),this.voicePipeline&&this.voicePipeline.stop(),this._webSpeechWakeRecognizer){try{this._webSpeechWakeRecognizer.onend=null,this._webSpeechWakeRecognizer.stop()}catch{}this._webSpeechWakeRecognizer=null}typeof window>"u"||(this.clockTimer&&(clearInterval(this.clockTimer),this.clockTimer=null),this.musicTimer&&(clearInterval(this.musicTimer),this.musicTimer=null),this.liveSyncTimer&&(clearInterval(this.liveSyncTimer),this.liveSyncTimer=null),this.idleTimer&&(clearTimeout(this.idleTimer),this.idleTimer=null),window.removeEventListener("pointerdown",this._resetIdleTimer),window.removeEventListener("keydown",this._handleKeyDown),window.removeEventListener("resize",this._syncViewportLayoutMode),typeof document<"u"&&document.removeEventListener("visibilitychange",this._handleVisibilityChange))}_canManageRoomRestViaGateway(){return this._isCloudSupportTunnelHost()}async _toggleRoomRestViaGateway(e,t,i){var n;if(!this._canManageRoomRestViaGateway()){this.roomRestMap={...this.roomRestMap,[e]:i};return}try{const s=H.getGatewayUrl(),o=await fetch(`${s}/api/v1/rest?space_id=${encodeURIComponent(t)}`,{headers:{Accept:"application/json"}}),p=await this._readGatewayJsonResponse(o),a=Number(p.revision);if(!Number.isInteger(a)||a<0)throw new Error("rest_revision_unavailable");const u=(n=(await this._postGatewayJson("/api/v1/rest/toggle",{space_id:t,expected_revision:a})).state)==null?void 0:n.active;typeof u=="boolean"&&(this.roomRestMap={...this.roomRestMap,[e]:u})}catch(s){this.roomRestMap={...this.roomRestMap,[e]:i},this._showExecutionFailure(s)}}_toggleRoomRestMode(e){if(this.connectionState==="connected"&&!this._canManageRoomRestViaGateway()){this.rFeed={txt:"🔒 局域网屏端会话仅开放受控设备操作，房间休息模式请通过管理端或业主手机开启。",undone:!1,muted:!1};return}const t=!!this.roomRestMap[e],i=!t;this.roomRestMap={...this.roomRestMap,[e]:i};const n=this.rRooms.find(o=>o.id===e),s=(n==null?void 0:n.name)||e;this.rFeed={txt:i?`🌙 已请求开启「${s}」休息免打扰模式：暂停该房间主动亮灯与语音打扰。`:`☀ 已请求关闭「${s}」休息模式：恢复正常灯光跟随与管家播报。`,undone:!1,muted:!1},this.connectionState==="connected"&&this._toggleRoomRestViaGateway(e,(n==null?void 0:n.gatewaySpaceId)||e,t)}_appendMobileActivityChain(e){const t=new Date,i=`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}:${String(t.getSeconds()).padStart(2,"0")}`,n={...e,id:`act_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,time:i};this.mobileActivityChains=[n,...this.mobileActivityChains.slice(0,19)]}_handleCreateMobileSceneDraft(e){const t=(e??this.mobileScenePromptInput).trim();if(!t)return;const i=t.length>10?`${t.slice(0,10)}…`:t,n={id:`draft_${Date.now()}`,name:`AI 草稿 · ${i}`,prompt:t,actionsSummary:"已解析房间与设备动作链 · 待主人确认后生效",approved:!1};this.mobileSceneDrafts=[n,...this.mobileSceneDrafts],this.mobileScenePromptInput="",this.rFeed={txt:`✦ 已根据“${t}”生成待审核场景草稿，请在「场景与自动」中确认启用。`,undone:!1,muted:!1},this.connectionState==="connected"&&this._postGatewayJson("/api/v1/ai-scenes/create-from-text",{text:t,auto_approve:!1}).catch(s=>{this._showExecutionFailure(s)})}_handleSendMobileChat(e){const t=(e??this.mobileChatInput).trim();if(!t)return;const i=new Date,n=`${String(i.getHours()).padStart(2,"0")}:${String(i.getMinutes()).padStart(2,"0")}`;this.mobileChatMessages=[...this.mobileChatMessages,{role:"user",text:t,time:n}],this.mobileChatInput="";let s="已收到你的指令，小智正在为你核对全屋状态。";if(t.includes("休息模式")){const o=this.rRooms.find(p=>t.includes(p.name))||this.rRooms.find(p=>p.id==="master")||this.rRooms[0];o&&(this._toggleRoomRestMode(o.id),s=`✓ 已为你切换「${o.name}」的休息免打扰模式，物理状态已同步。`)}else if(t.includes("亮灯状态")||t.includes("几盏灯")){const o=this.rDevs.filter(p=>p.type==="light"&&p.on&&!p.offline);s=o.length>0?`当前共有 ${o.length} 盏灯亮起：${o.map(p=>p.name).join("、")}。`:"当前全屋所有照明均已关闭。"}else{const o=this._tryMatchMusicVoiceCommand(t);o?s=`✓ ${o}`:(this._executeWebWakeFreeCommand(`帮我${t}`),s=`✓ ${this.rFeed.txt}`)}this.mobileChatMessages=[...this.mobileChatMessages,{role:"ai",text:s,time:n}]}_tickClock(){const e=new Date,t=String(e.getHours()).padStart(2,"0"),i=String(e.getMinutes()).padStart(2,"0");this.clockText=`${t}:${i}`;const n=["日","一","二","三","四","五","六"][e.getDay()];this.dateText=`${e.getMonth()+1}月${e.getDate()}日 · 星期${n}`;const s=e.getHours(),o=s<6?"夜深了":s<11?"早上好":s<14?"中午好":s<18?"下午好":"晚上好";this.greetingText=`${o} · 全屋舒适`}_tickMusic(){if(!this.rMusic.linked||!this.rMusic.playing)return;const e=(this.rMusic.pos+1)%Math.max(1,this.rMusic.dur);this.rMusic={...this.rMusic,pos:e}}_syncGatewayToRedesign(){var i,n,s,o,p;const e=Object.values(this.devices);if(!e.length)return;const t=[...this.rDevs];for(const a of e){const c=String(a.entity_id||a.id||""),u=c.split(".")[0];if(!["light","climate","cover","switch","fan","lock","media_player"].includes(u))continue;_e(((i=a.attributes)==null?void 0:i.room_name)||((n=a.attributes)==null?void 0:n.friendly_name)||"");const v=t.find(g=>{var l;return g.entityId===c||g.name===((l=a.attributes)==null?void 0:l.friendly_name)||g.name===a.name}),w=!["off","unavailable","unknown","closed","idle","standby"].includes(String(a.state).toLowerCase()),k=String(a.state).toLowerCase()==="unavailable";v&&(v.entityId=c,v.on=w,v.offline=k,typeof((s=a.attributes)==null?void 0:s.brightness)=="number"&&(v.bri=Math.round(a.attributes.brightness/255*100)),typeof((o=a.attributes)==null?void 0:o.temperature)=="number"&&(v.temp=a.attributes.temperature),typeof((p=a.attributes)==null?void 0:p.current_position)=="number"&&(v.pos=a.attributes.current_position))}this.rDevs=t}_extractGatewayList(e,t){return Array.isArray(e)?e:(e==null?void 0:e[t])||(e==null?void 0:e.items)||[]}_isCloudSupportTunnelHost(){var t;if(typeof window>"u")return!1;const e=(((t=window.location)==null?void 0:t.hostname)||"").toLowerCase();return/^sa-[a-z0-9]{32}\./.test(e)}async _loadCloudHouseholds(){if(!(!this._isCloudSupportTunnelHost()||typeof fetch!="function"))try{const e=await fetch("/__smartagent/households",{headers:{Accept:"application/json"},cache:"no-store"});if(!e.ok)return;const t=await e.json();if(Array.isArray(t==null?void 0:t.households)&&t.households.length>0){this.mobileHouseholds=t.households;const i=t.households.find(n=>n.is_current)||t.households[0];i!=null&&i.name&&(this.currentHouseholdName=i.name)}}catch{}}async _switchCloudHousehold(e,t,i){if(!this._isCloudSupportTunnelHost()){this.mobileHouseholds=this.mobileHouseholds.map(s=>({...s,is_default:i?s.id===e:s.is_default,is_current:s.id===e,gateways:s.gateways.map(o=>({...o,is_default:i?o.id===t:o.is_default,is_current:o.id===t}))}));const n=this.mobileHouseholds.find(s=>s.id===e);n&&(this.currentHouseholdName=n.name),this.householdSheetOpen=!1,this.rFeed={txt:i?`✓ 已将「${this.currentHouseholdName}」设为默认家庭，下次打开手机端将直接进入。`:`✓ 已切换至「${this.currentHouseholdName}」。`,undone:!1,muted:!1};return}this.switchingHousehold=!0;try{const n=await fetch("/__smartagent/switch-household",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({household_id:e,gateway_id:t,set_default:i})});if(!n.ok){this._showActionNotice("切换家庭失败，请确认目标家庭主机在线","warning",5e3);return}const s=await n.json();if(s!=null&&s.switched&&(s!=null&&s.ticket)&&(s!=null&&s.exchange_url)){const o=new URL(String(s.exchange_url));if(o.protocol==="https:"){const p=document.createElement("form");p.method="POST",p.action=o.href,p.target="_self";const a=document.createElement("input");a.type="hidden",a.name="ticket",a.value=String(s.ticket);const c=document.createElement("input");c.type="hidden",c.name="entry",c.value="mobile",p.append(a,c),document.body.append(p),p.submit();return}}await this._loadCloudHouseholds(),this.householdSheetOpen=!1,i&&(this.rFeed={txt:`✓ 已将「${this.currentHouseholdName}」设为默认家庭，下次打开手机端将直接进入。`,undone:!1,muted:!1})}catch{this._showActionNotice("网络繁忙，暂时无法切换默认家庭","warning",5e3)}finally{this.switchingHousehold=!1}}_networkBadge(){const e=this._isCloudSupportTunnelHost();return this.connectionState==="connected"?{tone:"ok",label:e?"云端中继 · 已连接":"网关在线"}:this.connectionState==="auth_required"?{tone:"bad",label:e?"云端会话已失效":"需重新配对"}:this.connectionState==="connecting"||this.connectionState==="reconnecting"?{tone:"warn",label:e?"云端重连主机中…":"网关连接中…"}:{tone:"bad",label:e?"云端会话待重连":"网关未连接"}}_resolveGatewayBase(){return H.getGatewayUrl()||""}_applyPairedToken(e,t){typeof localStorage>"u"||!e||(localStorage.setItem("screen_token",e),t&&!this.gatewayUrlInput.trim()&&(this.gatewayUrlInput=t),this.expressWatch.stop(),this.pairingExpressStatus="ready",this.pairingHint="✓ 中控屏配对成功，正在同步全屋房间与设备…",this.connectionState="connecting",H.refreshManagedDevices().catch(()=>{}),this._fetchLiveGatewayData(),this._showActionNotice("中控屏已成功配对并连接 SmartAgent 网关","success",4e3))}_handleRevokedOrMissingAuth(){typeof localStorage<"u"&&localStorage.removeItem("screen_token"),this.connectionState="auth_required",this.pairingHint="当前中控屏尚未配对（或旧凭证已吊销），请在 SA 管理端点击「开启临时配对会话」，本屏将自动完成连接。",this._ensurePairingWatchIfNeeded()}_ensurePairingWatchIfNeeded(){if(typeof window>"u"||this._isCloudSupportTunnelHost())return;if(typeof localStorage<"u"&&localStorage.getItem("screen_token")||""){this.expressWatch.stop();return}this.connectionState="auth_required",this.pairingExpressStatus="watching",this.expressWatch.start({isActive:()=>this.isConnected&&!localStorage.getItem("screen_token"),getGatewayBase:()=>this._resolveGatewayBase(),onStatus:t=>{this.pairingHint=t},onAuthorized:t=>{const i=String(t.screen_token||(typeof t.token=="string"?t.token:"")).trim();i&&this._applyPairedToken(i,t.url)}})}async _claimPairingWindowOnce(){if(!this.pairingBusy){this.pairingBusy=!0;try{this.gatewayUrlInput.trim()?H.setGatewayUrl(this.gatewayUrlInput.trim()):H.setGatewayUrl("");const e=this._resolveGatewayBase(),t=await fetch(`${e}/api/v1/device/pair/start`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({device_name:"Web 中控屏",device_type:"web_control_screen"}),signal:AbortSignal.timeout(5e3)}),i=await t.json().catch(()=>null),n=typeof(i==null?void 0:i.screen_token)=="string"?i.screen_token.trim():"";if(t.ok&&n){this._applyPairedToken(n,i==null?void 0:i.url);return}if(t.status===409){this.pairingHint="网关配对窗口尚未开启：请先在 SA 管理端（系统设置 → 家庭屏授权会话）点击「开启临时配对会话」，本屏会自动连接。",this._ensurePairingWatchIfNeeded(),H.refreshManagedDevices().catch(()=>{}),this._fetchLiveGatewayData();return}this.pairingHint=`配对请求返回异常（HTTP ${t.status}），请检查网关地址是否为 http://<主机IP>:8234`}catch{this.pairingHint="无法连接网关配对接口，请确认局域网连通且端口为 8234（非 HA 8123）"}finally{this.pairingBusy=!1}}}_handleGatewayAuthFailure(e){const t=this._isCloudSupportTunnelHost();e===401&&!t?this._handleRevokedOrMissingAuth():this.connectionState="auth_required",this._showActionNotice(e===403?"当前中控屏会话缺少读取权限，请检查授权或重新配对":"中控屏配对凭证已失效，请重新配对","error",8e3)}_buildLiveGatewayHeaders(){var n;const e=localStorage.getItem("screen_token")||"",t=this._isCloudSupportTunnelHost();if(!e&&!t&&((n=window.location)==null?void 0:n.port)!=="5173")return null;const i={Accept:"application/json"};return e&&!t&&(i.Authorization=`Bearer ${e}`),i}async _fetchLiveGatewayData(){if(typeof window>"u"||typeof fetch!="function")return;const e=this._buildLiveGatewayHeaders();if(!e){this._ensurePairingWatchIfNeeded();return}const t=++this._liveSyncGeneration;this._liveSyncAbortController&&this._liveSyncAbortController.abort();const i=new AbortController;this._liveSyncAbortController=i;const n=this._resolveGatewayBase(),s=i.signal;try{this.lastLiveSyncAt=Date.now();const o=await Promise.allSettled([fetch(`${n}/api/v1/rooms`,{headers:e,signal:s}),fetch(`${n}/api/v1/devices?scope=managed`,{headers:e,signal:s}),fetch(`${n}/api/v1/ai-scenes`,{headers:e,signal:s}),fetch(`${n}/api/v1/screen/status`,{headers:e,signal:s}),fetch(`${n}/api/v1/owner-questions`,{headers:e,signal:s})]);if(t!==this._liveSyncGeneration||s.aborted)return;const p=o.filter(A=>A.status==="fulfilled").map(A=>A.value.status);if(p.includes(401)){this._handleGatewayAuthFailure(401);return}if(p.includes(403)){this._handleGatewayAuthFailure(403);return}const[a,c,u,v,w]=o,k=async A=>A.status!=="fulfilled"||!A.value.ok?null:A.value.json().catch(()=>null),[g,l,d,m,y]=await Promise.all([k(a),k(c),k(u),k(v),k(w)]);if(t!==this._liveSyncGeneration||s.aborted)return;if(!g&&!l){this.connectionState="disconnected",this._showActionNotice("实时网关状态读取失败，请检查网络或配对状态","warning",5e3);return}const C=this._extractGatewayList(g,"rooms"),R=this._extractGatewayList(l,"devices"),P=d?this._extractGatewayList(d,"scenes"):null;this.connectionState="connected";const I=Ge(C,R,P,m,y,this._initData.devs,this._initData.scenes,this._initData.questions);g&&(this.rRooms=I.rooms),l&&(this.rDevs=I.devs),d&&(this.rScenes=I.scenes),I.feedTxt&&(this.rFeed={txt:I.feedTxt,undone:!1,muted:!1}),y&&(this.rQuestions=I.questions);const F=R.filter(A=>String((A==null?void 0:A.entity_id)||(A==null?void 0:A.id)||"").startsWith("media_player.")).map(A=>({id:String(A.entity_id||A.id),name:String(A.friendly_name||A.name||A.entity_id||"HA 媒体播放器"),state:String(A.state||"idle")}));F.length>0&&(this.rMusic={...this.rMusic,haMediaEntities:F,selectedHaMediaId:this.rMusic.selectedHaMediaId||F[0].id})}catch(o){if(t!==this._liveSyncGeneration||s.aborted||(o==null?void 0:o.name)==="AbortError")return;this.connectionState="disconnected",this._showActionNotice("网关连接异常，无法同步实时设备状态","warning",5e3)}finally{this._liveSyncAbortController===i&&(this._liveSyncAbortController=null)}}_createActionRequestId(){return`screen_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}_showActionNotice(e,t="info",i=5e3,n=void 0,s=void 0){this.actionNoticeTimer&&typeof window<"u"&&(window.clearTimeout(this.actionNoticeTimer),this.actionNoticeTimer=null),this.actionNotice={text:e,tone:t,request:n,receipt:s},i>0&&typeof window<"u"&&typeof window.setTimeout=="function"&&(this.actionNoticeTimer=window.setTimeout(()=>{this.actionNotice=null,this.actionNoticeTimer=null},i))}_executionFailureMessage(e){return Me(e)}_showExecutionFailure(e,t=void 0){const i=this._executionFailureMessage(e),n=i.startsWith("执行结果未知");this._showActionNotice(i,n?"warning":"error",8e3,n?t:void 0)}async _readGatewayJsonResponse(e){return Se(e,{onUnauthorized:()=>this._handleGatewayAuthFailure(401)})}async _postGatewayJson(e,t,i={}){const n=H.getGatewayUrl(),s=H.getAuthToken(),o=this._isCloudSupportTunnelHost(),p={"Content-Type":"application/json",...s&&!o?{Authorization:`Bearer ${s}`}:{},...i},a=await fetch(`${n}${e}`,{method:"POST",headers:p,body:JSON.stringify(t)});return this._readGatewayJsonResponse(a)}async _executeServiceThroughGateway(e,t=this._createActionRequestId()){var p;const i=(p=e==null?void 0:e.data)==null?void 0:p.entity_id,n=Array.isArray(i)?String(i[0]||""):String(i||"");if(!n||!(e!=null&&e.domain)||!(e!=null&&e.service))throw new Error("invalid_screen_service_call");const s=Fe(n),o=Ce(e,t);return this._postGatewayJson(s,o,{"X-Request-Id":t})}_refreshDeviceStateAfterGatewayAction(){if(H.refreshManagedDevices(),this._fetchLiveGatewayData(),typeof window<"u"&&typeof window.setTimeout=="function"){const e=window.setTimeout(()=>{this.deviceRefreshTimers.delete(e),H.refreshManagedDevices(),this._fetchLiveGatewayData()},900);this.deviceRefreshTimers.add(e)}}_setDeviceReceiptByEntityId(e,t,i=0){if(!e||!Array.isArray(this.rDevs))return;let n=!1;for(const s of this.rDevs)(s.entityId===e||s.id===e)&&(s.receipt=t,n=!0);if(n&&(this.rDevs=[...this.rDevs],i>0&&typeof window<"u"&&typeof window.setTimeout=="function")){const s=window.setTimeout(()=>{this.deviceRefreshTimers.delete(s);let o=!1;for(const p of this.rDevs)(p.entityId===e||p.id===e)&&p.receipt===t&&(p.receipt=null,o=!0);o&&(this.rDevs=[...this.rDevs])},i);this.deviceRefreshTimers.add(s)}}_applyTerminalDeviceControlReceipt(e,t=void 0){const i=(t==null?void 0:t.entityId)||"";if(e.effectStatus==="verified_success"){this._setDeviceReceiptByEntityId(i,"ok",1600),this._showActionNotice("设备状态已回读确认","success",3200,t,e),this._refreshDeviceStateAfterGatewayAction();return}this._setDeviceReceiptByEntityId(i,"unknown"),this._showActionNotice("执行结果未知，请核对设备状态；不会自动重发请求","warning",8e3,t,e)}_riskLabel(e){const t=String(e||"").trim().toLowerCase();return t==="medium"?"中风险":t==="high"?"高风险":t==="critical"?"极高风险":t==="low"?"低风险":"需确认"}_deviceLabel(e){const t=this.rDevs.find(i=>i.entityId===e||i.id===e);return(t==null?void 0:t.name)||e}_actionDescription(e){const i=[{turn_on:"开启",turn_off:"关闭",open_cover:"打开窗帘",close_cover:"关闭窗帘",set_cover_position:"调节开合",set_temperature:"调节温度",set_hvac_mode:"切换模式",lock:"上锁",unlock:"解锁"}[String((e==null?void 0:e.service)||"").toLowerCase()]||(e==null?void 0:e.service)||"控制操作"],n=(e==null?void 0:e.data)||{};return typeof n.brightness_pct=="number"&&i.push(`亮度 ${n.brightness_pct}%`),typeof n.color_temp_kelvin=="number"&&i.push(`色温 ${n.color_temp_kelvin}K`),typeof n.temperature=="number"&&i.push(`温度 ${n.temperature}°C`),typeof n.position=="number"&&i.push(`开合 ${n.position}%`),typeof n.hvac_mode=="string"&&n.hvac_mode&&i.push(`模式 ${n.hvac_mode}`),i.join("，")}_dismissPendingDeviceControlConfirmation(){var t;if(this.isConfirmingDeviceControl)return;const e=((t=this.pendingDeviceControlConfirmation)==null?void 0:t.entityId)||"";this.pendingDeviceControlConfirmation=null,e&&this._setDeviceReceiptByEntityId(e,null)}async _handleServiceCall(e){var p,a;const t=e.detail;if((t==null?void 0:t.domain)==="smart_agent"&&(t==null?void 0:t.service)==="trigger_ai_scene"){const c=String(((p=t.data)==null?void 0:p.scene_id)||"").trim();try{if(!c)throw new Error("invalid_ai_scene_id");await this._postGatewayJson(`/api/v1/ai-scenes/${encodeURIComponent(c)}/trigger`,{}),this._showActionNotice("场景请求已提交，等待设备状态回流确认","info",4e3),this._refreshDeviceStateAfterGatewayAction()}catch(u){this._showExecutionFailure(u)}return}const i=(a=t==null?void 0:t.data)==null?void 0:a.entity_id,n=Array.isArray(i)?String(i[0]||""):String(i||""),s=this._createActionRequestId(),o={requestId:s,entityId:n};try{const c=await this._executeServiceThroughGateway(t,s),u=Te(c);if(u){this.pendingDeviceControlConfirmation={entityId:n,detail:t,requestId:s,challenge:u,responsePayload:c},this._setDeviceReceiptByEntityId(n,null),this._showActionNotice("高风险操作需主人确认后再执行","warning",8e3,o);return}this.pendingDeviceControlConfirmation=null;const v=U(c,s);if(v){this._applyTerminalDeviceControlReceipt(v,o);return}this._setDeviceReceiptByEntityId(n,null),this._showActionNotice("执行请求已提交，等待设备状态回流确认","info",4e3,o),this._refreshDeviceStateAfterGatewayAction()}catch(c){if(c instanceof ae){const v=U(c.payload,s);if(v){this.pendingDeviceControlConfirmation=null,this._applyTerminalDeviceControlReceipt(v,o);return}}const u=re(c);if(u){this.pendingDeviceControlConfirmation={entityId:n,detail:t,requestId:s,challenge:u.challenge,responsePayload:u.responsePayload},this._setDeviceReceiptByEntityId(n,null),this._showActionNotice("高风险操作需主人确认后再执行","warning",8e3,o);return}this._setDeviceReceiptByEntityId(n,le(c)?null:"unknown"),this._showExecutionFailure(c,o)}}async _confirmPendingDeviceControl(){const e=this.pendingDeviceControlConfirmation;if(!e||this.isConfirmingDeviceControl)return;this.isConfirmingDeviceControl=!0;const t={requestId:e.requestId,entityId:e.entityId};this._setDeviceReceiptByEntityId(e.entityId,"sending");try{const i=De(e.challenge),n=await this._postGatewayJson(i.path,i.body,{"X-Request-Id":e.requestId});this.pendingDeviceControlConfirmation=null;const s=U(n,e.requestId,e.challenge.bindingDigest,e.challenge.claimId);if(s){this._applyTerminalDeviceControlReceipt(s,t);return}this._setDeviceReceiptByEntityId(e.entityId,null),this._showActionNotice("确认请求已提交，等待设备状态回流确认","info",4e3,t),this._refreshDeviceStateAfterGatewayAction()}catch(i){if(i instanceof ae){const s=U(i.payload,e.requestId,e.challenge.bindingDigest,e.challenge.claimId);if(s){this.pendingDeviceControlConfirmation=null,this._applyTerminalDeviceControlReceipt(s,t);return}}const n=re(i);if(n){this.pendingDeviceControlConfirmation={...e,challenge:n.challenge,responsePayload:n.responsePayload},this._setDeviceReceiptByEntityId(e.entityId,null),this._showActionNotice("高风险操作需主人确认后再执行","warning",8e3,t);return}this.pendingDeviceControlConfirmation=null,this._setDeviceReceiptByEntityId(e.entityId,le(i)?null:"unknown"),this._showExecutionFailure(i,t)}finally{this.isConfirmingDeviceControl=!1}}_formatTodayEnergyKwh(e){if(!Array.isArray(e)||e.length===0)return"暂无日统计";const t=e.reduce((i,n)=>i+(Number((n==null?void 0:n.kwh)??(n==null?void 0:n.value))||0),0);return t>0?`${t.toFixed(1)} kWh`:"暂无日统计"}_sendDevCommand(e,t,i={}){if(!(e.offline||e.type==="sensor")){if(e.receipt="sending",this.rDevs=[...this.rDevs],e.entityId&&this.connectionState==="connected"){const n={...e},s={...e};t(s),Object.assign(e,s,{receipt:"sending"}),this.rDevs=[...this.rDevs];const o=Ae(n,s,i);this._handleServiceCall({detail:o});return}window.setTimeout(()=>{var s;const n=((s=this.rRooms.find(o=>o.id===e.room))==null?void 0:s.name)||e.room;e.failNext?(e.receipt="unknown",e.failNext=!1,this._appendMobileActivityChain({title:`${e.name} 控制回执未知`,room:n,trigger:`手动触控 (${this.isMobileLayout?"手机端 V5":"如影中控屏 V5"})`,condition:"网关已受理 · 等待设备状态回流超时",decision:"遵守真实回执契约：标记未知，不自动重发",action:`${e.type}.control(${e.id})`,receipt:"! 回执未知 · 请核对物理状态",status:"unknown",statusText:"未确认 · 不自动重发"})):(t(e),e.receipt="ok",this._appendMobileActivityChain({title:`${e.name} 已${e.on?"开启/调节":"关闭"}`,room:n,trigger:`手动触控 (${this.isMobileLayout?"手机端 V5":"如影中控屏 V5"})`,condition:"房间在线 · 非冲突状态",decision:"即时下发控制并校验状态回流",action:`${e.type}.${e.on?"turn_on":"turn_off"}(${e.id}${e.type==="light"&&e.dimmable?`, bri=${e.bri??80}%`:""})`,receipt:"已回读确认 ✓ (34ms)",status:"ok",statusText:"已回读确认 ✓"}),window.setTimeout(()=>{e.receipt==="ok"&&(e.receipt=null,this.rDevs=[...this.rDevs])},1600)),this.rDevs=[...this.rDevs]},340)}}_syncWebAudioEngine(e){if(typeof window>"u")return;const t=e.engineMode||"local_synth",i=e.linked&&e.playing,n=Math.max(.02,Math.min(1,(e.ducked?Math.min(e.masterVol,16):e.masterVol)/100*.35));if(!i||t!=="open_stream")this._streamAudioEl&&this._streamAudioEl.pause();else if(t==="open_stream"){const s=e.streamUrl||"https://ice2.somafm.com/lush-128-mp3";this._streamAudioEl?this._streamAudioEl.src!==s&&(this._streamAudioEl.src=s):this._streamAudioEl=new Audio(s),this._streamAudioEl.volume=Math.max(0,Math.min(1,(e.ducked?Math.min(e.masterVol,16):e.masterVol)/100)),this._streamAudioEl.play().catch(()=>{})}if(!i||t!=="local_synth"){this._audioChordTimer&&(window.clearInterval(this._audioChordTimer),this._audioChordTimer=null);return}try{const s=window.AudioContext||window.webkitAudioContext;if(!s||(this._audioCtx||(this._audioCtx=new s),this._audioCtx.state==="suspended"&&this._audioCtx.resume(),this._audioChordTimer))return;let o=0;const p=()=>{if(!this.rMusic.playing||!this.rMusic.linked||(this.rMusic.engineMode||"local_synth")!=="local_synth")return;const a=this._audioCtx;if(!a)return;const c={jazz:[[261.63,329.63,392,493.88],[293.66,349.23,440,523.25],[196,246.94,329.63,392]],morning:[[261.63,329.63,392],[349.23,440,523.25],[392,493.88,587.33]],focus:[[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66]],sleep:[[130.81,196,246.94],[146.83,220,261.63]]},u=c[this.rMusic.playlistId]||c.jazz,v=u[o%u.length];o+=1;const w=a.currentTime;v.forEach((k,g)=>{const l=a.createOscillator(),d=a.createGain();l.type="sine",l.frequency.setValueAtTime(k,w),d.gain.setValueAtTime(1e-4,w),d.gain.exponentialRampToValueAtTime(n/(v.length+g*.4),w+.35),d.gain.exponentialRampToValueAtTime(1e-4,w+2.2),l.connect(d),d.connect(a.destination),l.start(w),l.stop(w+2.3)})};p(),this._audioChordTimer=window.setInterval(p,2400)}catch{}}async _searchOnlineMusic(e,t=!0){const i=(e||"").trim();if(i){this.rMusic={...this.rMusic,searchQuery:i,searching:!0,searchStatus:`正在直连检索「${i}」在线曲目（无需如影云中转）…`};try{const n=encodeURIComponent(i);let s=[];for(const u of["HK","TW","SG","US"]){const v=await fetch(`https://itunes.apple.com/search?term=${n}&media=music&entity=song&limit=8&country=${u}&lang=zh_cn`);if(v.ok){const w=await v.json();if(Array.isArray(w==null?void 0:w.results)&&w.results.length>0&&(s=w.results.filter(k=>k==null?void 0:k.previewUrl),s.length>0))break}}if(s.length===0){this.rMusic={...this.rMusic,searching:!1,searchStatus:`未检索到「${i}」的直连音频流，已为您开启本机环境音源`};return}const o=s.slice(0,8).map(u=>({t:String(u.trackName||u.collectionName||i),a:`${u.artistName||"在线曲库"}${u.collectionName?` · ${u.collectionName}`:""}`,dur:Math.max(15,Math.min(300,Math.round((Number(u.trackTimeMillis)||3e4)/1e3))),streamUrl:String(u.previewUrl),albumArtUrl:String(u.artworkUrl100||"")})),p={id:"online_search",name:`在线直连 · ${i}`,desc:`直连曲库搜索结果（共 ${o.length} 首 · 无需厂家中转）`,color:"linear-gradient(135deg,#00C48C,#38D5F5)",tag:"DIRECT MUSIC",tracks:o},a=this.rMusic.playlists.filter(u=>u.id!=="online_search"),c={...this.rMusic,searching:!1,searchStatus:`已找到 ${o.length} 首「${i}」直连曲目 · 正在播放《${o[0].t}》`,playlists:[p,...a],playlistId:"online_search",trackIdx:0,pos:0,dur:o[0].dur,engineMode:"open_stream",streamUrl:o[0].streamUrl,source:`直连在线曲库 · ${i}`,playing:t?!0:this.rMusic.playing};this.rMusic=c,this._syncWebAudioEngine(c)}catch{this.rMusic={...this.rMusic,searching:!1,searchStatus:"在线曲库检索暂时受限，可直接使用中控屏本机内置合成器"}}}}_tryMatchMusicVoiceCommand(e){const t=e.replace(/^[，。！？,.!?\s]+|[，。！？,.!?\s]+$/g,"").replace(/^(小智小智|你好小智|小智|帮我|请帮我|麻烦帮我|请)+/g,"").trim();if(!t)return null;if(/^(暂停音乐|停止音乐|关掉音乐|关闭音乐|暂停播放|停止播放|音乐暂停|别唱了)$/.test(t))return this._sendMusicCommand(n=>{n.playing=!1}),"已暂停中控屏音乐";if(/^(下一首|切歌|换一首歌|换首歌|下一曲)$/.test(t))return this._sendMusicCommand(n=>{const s=n.playlists.find(p=>p.id===n.playlistId)||n.playlists[0];n.trackIdx=(n.trackIdx+1)%s.tracks.length,n.pos=0;const o=s.tracks[n.trackIdx];n.dur=o.dur,o.streamUrl&&(n.engineMode="open_stream",n.streamUrl=o.streamUrl),n.playing=!0}),"已切换到下一首音乐";if(/^(上一首|上一曲)$/.test(t))return this._sendMusicCommand(n=>{const s=n.playlists.find(p=>p.id===n.playlistId)||n.playlists[0];n.trackIdx=(n.trackIdx-1+s.tracks.length)%s.tracks.length,n.pos=0;const o=s.tracks[n.trackIdx];n.dur=o.dur,o.streamUrl&&(n.engineMode="open_stream",n.streamUrl=o.streamUrl),n.playing=!0}),"已切换到上一首音乐";if(/^(播放音乐|打开音乐|放点音乐|放首歌|来点音乐|继续播放|恢复播放|开始播放音乐)$/.test(t))return this.activeRoomId="music",this._sendMusicCommand(n=>{n.linked=!0,n.playing=!0}),"已为您开启中控屏音乐播放";const i=t.match(/^(?:播放|放一首|放首|来一首|来首|听一下|我想听|搜索并播放|点播)(.+)$/);if(i){const n=i[1].replace(/(的歌|的音乐|歌曲|音乐)$/g,"").replace(/的/g," ").trim();if(n&&!/(灯|空调|窗帘|电视|插座|新风|场景|模式)/.test(n))return this.activeRoomId="music",this._searchOnlineMusic(n,!0),`正在为您搜索并播放「${n}」`}return null}_sendMusicCommand(e){const t=this.rMusic.playing,i=this.rMusic.trackIdx,n=this.rMusic.masterVol;this.rMusic={...this.rMusic,receipt:"sending"},window.setTimeout(()=>{const s={...this.rMusic};if(e(s),s.receipt="ok",this.rMusic=s,this._syncWebAudioEngine(s),s.engineMode==="ha_media"&&s.selectedHaMediaId&&this.connectionState==="connected"){const o=s.selectedHaMediaId;s.playing!==t?this._handleServiceCall({detail:{domain:"media_player",service:s.playing?"media_play":"media_pause",data:{entity_id:o}}}):s.trackIdx!==i?this._handleServiceCall({detail:{domain:"media_player",service:"media_next_track",data:{entity_id:o}}}):s.masterVol!==n&&this._handleServiceCall({detail:{domain:"media_player",service:"volume_set",data:{entity_id:o,volume_level:s.masterVol/100}}})}window.setTimeout(()=>{this.rMusic.receipt==="ok"&&(this.rMusic={...this.rMusic,receipt:null})},1400)},260)}_toggleDev(e){const t=this.rDevs.find(i=>i.id===e);if(!(!t||t.offline||t.type==="sensor")){if(t.type==="lock"){this.sheetDevId=t.id;return}this._sendDevCommand(t,i=>{i.on=!i.on,i.type==="curtain"&&(i.pos=i.on?100:0)})}}_runScene(e){const t=e.id;if(t==="home")this.rDevs.forEach(i=>{i.room==="living"&&i.type==="light"&&(i.on=!0,i.bri=75),i.id==="l_ac"&&(i.on=!0,i.temp=25),i.id==="l_cur"&&(i.on=!0,i.pos=80)}),this.rFeed={txt:"已执行「回家」：客厅主灯与灯带开启，空调 25°，纱帘打开 80%。",undone:!1,muted:!1};else if(t==="away"||t==="alloff")this.rDevs.forEach(i=>{(i.type==="light"||t==="away"&&(i.type==="ac"||i.type==="tv"))&&(i.on=!1)}),this.rMusic.linked&&(this.rMusic={...this.rMusic,playing:!1}),this.rFeed={txt:t==="alloff"?"已确认执行「全屋关灯」，所有照明与背景音乐已停止。":"已执行「离家」：全屋灯光、空调与背景音乐已关闭，门锁已上锁。",undone:!1,muted:!1};else if(t==="movie"){if(this.rDevs.forEach(i=>{(i.id==="l_main"||i.id==="l_spot")&&(i.on=!1),i.id==="l_strip"&&(i.on=!0,i.bri=25),i.id==="l_cur"&&(i.on=!1,i.pos=0),i.id==="l_tv"&&(i.on=!0,i.sub="Apple TV · 播放中")}),this.rMusic.linked&&this.rMusic.playing){const i=this.rMusic.zones.map(n=>n.room==="living"?{...n,joined:!1}:n);this.rMusic={...this.rMusic,zones:i}}this.rFeed={txt:"已进入「观影模式」：客厅背景音乐已让位给电视，主灯关闭、灯带 25%。",undone:!1,muted:!1}}else if(t==="sleep"){if(this.rDevs.forEach(i=>{i.type==="light"&&(i.on=i.id==="m_bed"),i.id==="m_bed"&&(i.bri=15),i.id==="m_cur"&&(i.on=!1,i.pos=0),i.id==="m_ac"&&(i.on=!0,i.temp=24,i.mode="睡眠")}),this.rMusic.linked){const i=this.rMusic.zones.map(n=>({...n,joined:n.room==="master",vol:n.room==="master"?18:n.vol}));this.rMusic={...this.rMusic,playlistId:"sleep",trackIdx:0,pos:0,dur:600,playing:!0,sleepMin:30,masterVol:20,zones:i}}this.rFeed={txt:"已进入「睡眠」：主卧切换为助眠雨声（18% 音量，30 分钟后自动停止）。",undone:!1,muted:!1}}else if(t==="night"){const i=this.rDevs.find(n=>n.id==="m_bed");i&&(i.on=!0,i.bri=12),this.rFeed={txt:"已开启「起夜微光」：床头壁灯 12% 暖光。",undone:!1,muted:!1}}else if((t==="r_bright"||t==="r_cozy"||t==="r_off")&&(this.rDevs.filter(i=>i.room===this.activeRoomId).forEach(i=>{t==="r_off"&&i.type!=="lock"&&(i.on=!1),t==="r_bright"&&i.type==="light"&&(i.on=!0,i.bri=85,i.ct=4e3),t==="r_cozy"&&i.type==="light"&&(i.on=!0,i.bri=35,i.ct=2700)}),t==="r_off"&&this.rMusic.linked)){const i=this.rMusic.zones.map(n=>n.room===this.activeRoomId?{...n,joined:!1}:n);this.rMusic={...this.rMusic,zones:i}}e.gatewaySceneId&&this.connectionState==="connected"&&(this._showActionNotice("场景请求已提交，等待设备状态回流确认","info",4e3),this._postGatewayJson(`/api/v1/ai-scenes/${encodeURIComponent(e.gatewaySceneId)}/trigger`,{}).then(()=>{this.rFeed={txt:`已下发场景「${e.name}」：${e.desc}`,undone:!1,muted:!1},this._fetchLiveGatewayData()}).catch(i=>{this._showExecutionFailure(i)})),this.rDevs=[...this.rDevs]}_startHoldConfirm(e,t,i){i.preventDefault();const n=performance.now(),s=900;let o=0;const p=c=>{const u=Math.min(1,(c-n)/s);this.holdProgressMap={...this.holdProgressMap,[e]:Math.round(u*100)},u>=1?(this.holdProgressMap={...this.holdProgressMap,[e]:0},a(),t()):o=requestAnimationFrame(p)},a=()=>{cancelAnimationFrame(o),this.holdProgressMap={...this.holdProgressMap,[e]:0},window.removeEventListener("pointerup",a),window.removeEventListener("pointercancel",a)};window.addEventListener("pointerup",a),window.addEventListener("pointercancel",a),o=requestAnimationFrame(p)}_handleSpeakerTileGesture(e,t){const i=this.rMusic.zones.find(w=>w.room===e);if(!i||!i.online)return;const s=t.currentTarget.getBoundingClientRect(),o=t.clientX;let p=!1,a=!1;const c=window.setTimeout(()=>{p||(a=!0,this.activeRoomId="music")},420),u=w=>{if(Math.abs(w.clientX-o)>8){p=!0,clearTimeout(c);const k=Math.max(5,Math.min(100,Math.round((w.clientX-s.left)/s.width*100)));i.joined=!0,i.vol=k,this.rMusic={...this.rMusic,playing:!0,zones:[...this.rMusic.zones]}}},v=()=>{clearTimeout(c),window.removeEventListener("pointermove",u),window.removeEventListener("pointerup",v),!a&&(p?this._sendMusicCommand(()=>{}):this._sendMusicCommand(w=>{const k=w.zones.find(g=>g.room===e);k&&(k.joined?k.joined=!1:(k.joined=!0,w.playing=!0))}))};window.addEventListener("pointermove",u),window.addEventListener("pointerup",v)}_initVoiceAndWakeEngines(){typeof window>"u"||(this.voicePipeline||(this.voicePipeline=new ze({gatewayBaseUrl:this.gatewayUrlInput||window.location.origin,screenToken:localStorage.getItem("screen_token")||""},{onStageChange:(e,t)=>{this.voiceStage=e,e==="starting"||e==="stt"?this.voiceStageIdx=0:e==="intent"?this.voiceStageIdx=1:e==="tts"||e==="playing"?this.voiceStageIdx=3:e==="error"&&(this.voiceStageIdx=2,t&&(this.voiceReply=t))},onSttResult:e=>{if(e){this.voiceTranscript=`“${e}”`,this.voiceStageIdx=1;const t=this._tryMatchMusicVoiceCommand(e);t&&(this.voiceReply=t,this.voiceReplyText=t)}},onReply:e=>{e&&(this.voiceReply=e,this.voiceReplyText=e,this.voiceStageIdx=3,this.rFeed={txt:`🎙 语音助手：${e}`,undone:!1,muted:!1},this._fetchLiveGatewayData())},onError:e=>{this.voiceModalOpen&&(this.voiceTranscript="语音识别失败",this.voiceReply=e||"语音处理出错（未执行任何控制动作）")}})),this._syncWebWakeWordRecognizer())}_syncWebWakeWordRecognizer(){if(typeof window>"u")return;const e=window.SpeechRecognition||window.webkitSpeechRecognition;if(e){if(!this.wakeEnabled){if(this._webSpeechWakeRecognizer){try{this._webSpeechWakeRecognizer.onend=null,this._webSpeechWakeRecognizer.stop()}catch{}this._webSpeechWakeRecognizer=null}return}if(!this._webSpeechWakeRecognizer)try{const t=new e;t.lang="zh-CN",t.continuous=!0,t.interimResults=!0,t.onresult=i=>{var n;if(!(this.voiceModalOpen||!this.wakeEnabled))for(let s=i.resultIndex;s<i.results.length;s++){const o=String(((n=i.results[s][0])==null?void 0:n.transcript)||"").trim(),p=!!i.results[s].isFinal;if(o){if(/小智|小志|小致|小知/.test(o)){this._openVoiceOverlay();return}if(p&&/帮我|请帮我|麻烦帮我/.test(o)){this._executeWebWakeFreeCommand(o);return}}}},t.onend=()=>{this.wakeEnabled&&!this.voiceModalOpen&&this._webSpeechWakeRecognizer===t&&window.setTimeout(()=>{try{t.start()}catch{}},400)},t.start(),this._webSpeechWakeRecognizer=t}catch{}}}_executeWebWakeFreeCommand(e){const t=e.replace(/\s+/g,""),i=this._tryMatchMusicVoiceCommand(t);if(i){this.rFeed={txt:`✓ 免唤醒音乐指令「${t}」：${i}`,undone:!1,muted:!1};return}const n=/关闭|关掉|关上|关/.test(t),s=/打开|开启|开/.test(t);if(!n&&!s)return;const o=this.rDevs.find(p=>{var c;if(p.type==="sensor"||p.offline)return!1;const a=((c=this.rRooms.find(u=>u.id===p.room))==null?void 0:c.name)||"";return t.includes(p.name)||a&&t.includes(a)&&t.includes("灯")&&p.type==="light"});if(o){const p=s&&!n;this._sendDevCommand(o,a=>{a.on=p}),this.rFeed={txt:`✓ 免唤醒快捷指令「${t}」：已${p?"打开":"关闭"}${o.name}`,undone:!1,muted:!1}}else this.rFeed={txt:`🎙 收到免唤醒指令「${t}」，未匹配到唯一受控设备`,undone:!1,muted:!1}}_computeLiveEnvMetrics(){const e=this.rRooms.map(s=>s.temp).filter(s=>typeof s=="number"&&Number.isFinite(s)),t=this.rRooms.map(s=>s.hum).filter(s=>typeof s=="number"&&Number.isFinite(s)),i=this.rDevs.find(s=>s.type==="lock"),n=i?i.offline?"门锁离线":i.sub||"状态未知":"未接入安防传感器";return{indoorTemp:e.length>0?`${(e.reduce((s,o)=>s+o,0)/e.length).toFixed(1)}°`:"--",indoorHum:t.length>0?`${Math.round(t.reduce((s,o)=>s+o,0)/t.length)}%`:"--",securitySummary:n}}_renderEnvironmentInsights(){var i,n;const e=this.energyStats,t=((i=this.aiState)==null?void 0:i.frigateEvents)||[];return h`
      <div
        style="display:grid;grid-template-columns:1fr 1fr;gap:14px"
      >
        <div
          class="settings-section"
          aria-live="polite"
          style="padding:18px;border-radius:20px;background:var(--surface);border:1px solid var(--line)"
        >
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <h4 style="margin:0;font-size:14px;font-weight:700;color:var(--text)">
              今日能耗统计 · ${this._formatTodayEnergyKwh(this.energyStats)}
            </h4>
            <span class="pill" style="height:24px;font-size:11px">网关实时回传</span>
          </div>
          <energy-chart .stats="${e}"></energy-chart>
        </div>
        <div
          class="settings-section"
          style="padding:18px;border-radius:20px;background:var(--surface);border:1px solid var(--line)"
        >
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <h4 style="margin:0;font-size:14px;font-weight:700;color:var(--text)">关键视觉事件</h4>
            <span class="pill" style="height:24px;font-size:11px">Frigate 边缘视觉</span>
          </div>
          <frigate-events-panel .events="${t}"></frigate-events-panel>
          ${t.length>0&&((n=t[0])!=null&&n.thumbnail)?h`<img src="${t[0].thumbnail}" alt="关键事件截图" style="max-width:100%;border-radius:12px" />`:_}
        </div>
      </div>
    `}_renderGatewaySettingsBlock(){const e=H;return h`
      <div class="tabs" style="width:100%;justify-content:flex-start;margin-bottom:4px">
        ${[{id:"display",label:"☀ 系统与显示"},{id:"voice",label:"🎙 语音与免唤醒"},{id:"gateway",label:"🔗 中控屏配对"},{id:"diagnostics",label:"⚡ 能耗与视觉诊断"}].map(i=>h`
            <button
              class="tab ${this.settingsTab===i.id?"active":""}"
              style="flex:1;justify-content:center"
              @click=${()=>{this.settingsTab=i.id}}
            >
              ${i.label}
            </button>
          `)}
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
        <!-- 系统与显示卡片 -->
        <div
          style="padding:18px;border-radius:20px;background:var(--surface);border:1px solid ${this.settingsTab==="display"?"var(--primary)":"var(--line)"};display:flex;flex-direction:column;gap:12px"
        >
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div>
              <div style="font-size:15px;font-weight:800">显示外观与屏幕背光</div>
              <div style="font-size:11px;color:var(--text2)">支持日/夜双主题切换与息屏待机时钟</div>
            </div>
            <span class="pill">${this.themeMode==="dark"?"深色玻璃":"浅色柔光"}</span>
          </div>

          <div
            class="hslider"
            style="height:46px;border-radius:14px"
            @pointerdown=${i=>{const s=i.currentTarget.getBoundingClientRect(),o=c=>{this.screenBriPct=Math.max(10,Math.min(100,Math.round((c.clientX-s.left)/s.width*100)))};o(i);const p=c=>o(c),a=()=>{window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",a)};window.addEventListener("pointermove",p),window.addEventListener("pointerup",a)}}
          >
            <div class="hfill" style="width:${this.screenBriPct}%"></div>
            <div class="hlbl">
              <span>☀ 屏幕背光亮度（左右拖动）</span>
              <span>${this.screenBriPct}%</span>
            </div>
          </div>

          <div class="seg" style="grid-template-columns:1fr 1fr">
            <button
              class="${this.themeMode==="dark"?"on":""}"
              @click=${()=>{this.themeMode="dark",this.removeAttribute("data-theme"),delete document.documentElement.dataset.theme}}
            >
              夜间深邃玻璃
            </button>
            <button
              class="${this.themeMode==="light"?"on":""}"
              @click=${()=>{this.themeMode="light",this.setAttribute("data-theme","light"),document.documentElement.dataset.theme="light"}}
            >
              日间柔白面板
            </button>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <span style="font-size:12px;color:var(--text2)">无操作进入息屏：${this.saverTimeoutMin} 分钟</span>
            <button
              class="chip-btn"
              style="height:32px;padding:0 12px"
              @click=${()=>{this.showSettingsDrawer=!1,this.isAmbientMode=!0}}
            >
              立即进入息屏时钟
            </button>
          </div>
        </div>

        <!-- 语音与免唤醒卡片 -->
        <div
          style="padding:18px;border-radius:20px;background:var(--surface);border:1px solid ${this.settingsTab==="voice"?"var(--primary)":"var(--line)"};display:flex;flex-direction:column;gap:12px"
        >
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div>
              <div style="font-size:15px;font-weight:800">语音助手与免唤醒词</div>
              <div style="font-size:11px;color:var(--text2)">唤醒词「小智」· 播报音量与音乐自动避让</div>
            </div>
            <button
              class="tgl ${this.wakeEnabled?"on":""}"
              title="开关免唤醒监听"
              @click=${()=>{this.wakeEnabled=!this.wakeEnabled,this._syncWebWakeWordRecognizer()}}
            ></button>
          </div>

          <div
            class="hslider"
            style="height:46px;border-radius:14px"
            @pointerdown=${i=>{const s=i.currentTarget.getBoundingClientRect(),o=c=>{this.ttsVolPct=Math.max(0,Math.min(100,Math.round((c.clientX-s.left)/s.width*100)))};o(i);const p=c=>o(c),a=()=>{window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",a)};window.addEventListener("pointermove",p),window.addEventListener("pointerup",a)}}
          >
            <div class="hfill" style="width:${this.ttsVolPct}%"></div>
            <div class="hlbl">
              <span>🔊 语音回复与播报音量</span>
              <span>${this.ttsVolPct}%</span>
            </div>
          </div>

          <div class="seg" style="grid-template-columns:repeat(3,1fr)">
            ${["low","mid","high"].map(i=>h`
                <button
                  class="${this.wakeSensitivity===i?"on":""}"
                  @click=${()=>{this.wakeSensitivity=i}}
                >
                  ${i==="low"?"灵敏度 · 低":i==="mid"?"灵敏度 · 标准":"灵敏度 · 高"}
                </button>
              `)}
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <span style="font-size:12px;color:var(--text2)">
              ${this.musicDuckEnabled?"✓ 唤醒时自动压低背景音乐":"唤醒时不压低背景音乐"}
            </span>
            <button
              class="chip-btn"
              style="height:32px;padding:0 12px"
              @click=${()=>{this.showSettingsDrawer=!1,this._openVoiceOverlay()}}
            >
              测试语音交互
            </button>
          </div>
        </div>
      </div>

      <!-- 网关连接与中控屏配对卡片 -->
      <div
        class="settings-section"
        style="padding:18px;border-radius:20px;background:var(--surface);border:1px solid ${this.settingsTab==="gateway"?"var(--primary)":"var(--line)"};display:flex;flex-direction:column;gap:12px"
      >
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <div>
            <h4 style="margin:0;font-size:15px;font-weight:800;color:var(--text)">
              极简设置/诊断 · 家庭网关连接 · ${this.connectionState==="connected"?"已连接":"等待网关配对服务"}
            </h4>
            <div style="font-size:12px;color:var(--text2);margin-top:3px">
              已同步 ${this.rRooms.length} 个房间 · ${this.rDevs.length} 台设备 · ${this.rScenes.length} 个场景
            </div>
            ${this.pairingHint?h`<div style="font-size:12px;color:var(--amber);margin-top:4px">${this.pairingHint}</div>`:""}
          </div>
          <span
            class="pill"
            style="color:${this.connectionState==="connected"?"var(--ok)":"var(--amber)"};border-color:${this.connectionState==="connected"?"rgba(76,215,176,.35)":"rgba(255,181,71,.35)"}"
          >
            ● ${this.connectionState==="connected"?"网关在线 · 受限令牌有效":"等待网关配对授权"}
          </span>
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          <input
            class="settings-input"
            style="flex:1;min-width:220px;margin:0;height:40px;border-radius:12px;padding:0 14px;background:var(--surface2);border:1px solid var(--line);color:var(--text)"
            .value=${this.gatewayUrlInput}
            placeholder="同源留空即可，或填 http://192.168.x.x:8234"
            @input=${i=>{this.gatewayUrlInput=i.target.value}}
          />
          <button
            class="chip-btn pri"
            style="height:40px;padding:0 18px;border-radius:12px"
            ?disabled=${this.pairingBusy}
            @click=${()=>{this._claimPairingWindowOnce()}}
          >
            ${this.pairingBusy?"正在配对…":"保存并一键配对"}
          </button>
          <button
            class="chip-btn"
            style="height:40px;padding:0 18px;border-radius:12px"
            @click=${()=>{var i;(i=e==null?void 0:e.refreshDevicesNow)==null||i.call(e),this._fetchLiveGatewayData()}}
          >
            立即同步状态
          </button>
          <button
            class="chip-btn"
            style="height:40px;padding:0 14px;border-radius:12px"
            @click=${()=>{this._handleRevokedOrMissingAuth()}}
          >
            重置配对
          </button>
        </div>
      </div>
    `}render(){var g;const e=this.rDevs.filter(l=>l.type==="light"&&l.on).length,t=this.rRooms.filter(l=>l.occ).length,i=this.sheetDevId&&this.rDevs.find(l=>l.id===this.sheetDevId)||null,n=this.rQuestions[this.qIdx]||null,s=this._computeLiveEnvMetrics(),{tone:o,label:p}=this._networkBadge(),a={onSceneClick:l=>this._runScene(l),onSceneHoldPointerDown:(l,d)=>this._startHoldConfirm(l.id,()=>this._runScene(l),d),onJumpRoom:l=>{this.activeRoomId=l},onToggleRoomLights:l=>{const d=this.rDevs.filter(y=>y.room===l&&y.type==="light"),m=d.some(y=>y.on);d.forEach(y=>{y.on=!m}),this.rDevs=[...this.rDevs]},onTilePointerDown:this._handleTilePointerDown,onOpenSheet:l=>{this.sheetDevId=l},onOpenMusic:()=>{this.activeRoomId="music"},onMusicAction:l=>{this._sendMusicCommand(d=>{const m=d.playlists.find(y=>y.id===d.playlistId)||d.playlists[0];l==="toggle"&&(d.playing=!d.playing),l==="next"&&(d.trackIdx=(d.trackIdx+1)%m.tracks.length,d.pos=0,d.dur=m.tracks[d.trackIdx].dur,d.playing=!0),l==="prev"&&(d.trackIdx=(d.trackIdx-1+m.tracks.length)%m.tracks.length,d.pos=0,d.dur=m.tracks[d.trackIdx].dur,d.playing=!0)})}},c=this.rRooms.find(l=>l.id===this.activeRoomId),u=()=>{this.themeMode=this.themeMode==="dark"?"light":"dark",this.themeMode==="light"?(this.setAttribute("data-theme","light"),document.documentElement.dataset.theme="light"):(this.removeAttribute("data-theme"),delete document.documentElement.dataset.theme)},v=()=>{const l=this.rDevs.find(d=>d.id==="l_strip");l&&(l.on=!1),this.rFeed={txt:"已撤销：沙发灯带已恢复关闭。",undone:!0,muted:this.rFeed.muted},this.rDevs=[...this.rDevs]},w=()=>{this.rFeed={txt:"已记录：22:00 后不再自动调亮客厅灯带（可在后台恢复）。",undone:this.rFeed.undone,muted:!0}},k=l=>{l==="yes"&&n&&(this.rFeed={txt:n.eff,undone:!1,muted:!1}),this.qIdx+=1};return h`
      <div class="screen ${this.isMobileLayout?"mobile-mode":""}" id="screen">
        ${this.isMobileLayout?ut({tab:this.mobileTab,stewardSub:this.mobileStewardSub,activityFilter:this.mobileActivityFilter,activeRoomId:this.activeRoomId==="music"?"all":this.activeRoomId,rooms:this.rRooms,devs:this.rDevs,scenes:this.rScenes,music:this.rMusic,greetingText:this.greetingText,netLabel:p,netTone:o,themeMode:this.themeMode,elderMode:this.mobileElderMode,feedTxt:this.rFeed.txt,feedUndone:this.rFeed.undone,feedMuted:this.rFeed.muted,curQ:n,qCounter:`${this.qIdx+1}/${this.rQuestions.length}`,holdProgressMap:this.holdProgressMap,roomRestMap:this.roomRestMap,activityChains:this.mobileActivityChains,inboxItems:this.mobileInboxItems,sceneDrafts:this.mobileSceneDrafts,scenePromptInput:this.mobileScenePromptInput,chatMessages:this.mobileChatMessages,chatInput:this.mobileChatInput,currentHouseholdName:this.currentHouseholdName,households:this.mobileHouseholds,householdSheetOpen:this.householdSheetOpen,switchingHousehold:this.switchingHousehold},{onSelectTab:l=>{this.mobileTab=l},onSelectStewardSub:l=>{this.mobileStewardSub=l},onSelectActivityFilter:l=>{this.mobileActivityFilter=l},onSelectRoom:l=>{this.activeRoomId=l},onToggleRoomLights:a.onToggleRoomLights,onToggleRoomRest:l=>this._toggleRoomRestMode(l),onSceneClick:a.onSceneClick,onSceneHoldPointerDown:a.onSceneHoldPointerDown,onTilePointerDown:a.onTilePointerDown,onOpenSheet:a.onOpenSheet,onUndoFeed:v,onMuteFeed:w,onAnswerQuestion:k,onResolveInbox:(l,d)=>{this.mobileInboxItems=this.mobileInboxItems.map(m=>m.id===l?{...m,resolved:!0}:m),d&&(this.rFeed={txt:"✓ 已在手机端确认并归档待办事项，策略已同步至家庭网关。",undone:!1,muted:!1})},onScenePromptInput:l=>{this.mobileScenePromptInput=l},onCreateSceneDraft:l=>this._handleCreateMobileSceneDraft(l),onApproveSceneDraft:l=>{const d=this.mobileSceneDrafts.find(m=>m.id===l);if(this.mobileSceneDrafts=this.mobileSceneDrafts.map(m=>m.id===l?{...m,approved:!0}:m),d){const m={id:`sc_${l}`,name:d.name.replace(/^AI 草稿 · /,""),desc:d.actionsSummary,room:"all"};this.rScenes=[m,...this.rScenes],this.rFeed={txt:`✓ 已批准启用新场景「${m.name}」，已同步到全屋与中控屏。`,undone:!1,muted:!1}}},onDeleteSceneDraft:l=>{this.mobileSceneDrafts=this.mobileSceneDrafts.filter(d=>d.id!==l)},onChatInput:l=>{this.mobileChatInput=l},onSendChat:l=>this._handleSendMobileChat(l),onMusicAction:a.onMusicAction,onSelectPlaylist:l=>{this._sendMusicCommand(d=>{d.playlistId=l,d.trackIdx=0,d.pos=0,d.playing=!0})},onToggleMusicZone:l=>{this._sendMusicCommand(d=>{const m=d.zones.find(y=>y.room===l);m&&m.online&&(m.joined=!m.joined)})},onMasterVolChange:l=>{this.rMusic={...this.rMusic,masterVol:l}},onOpenVoice:this._openVoiceOverlay,onToggleTheme:u,onToggleElderMode:()=>{this.mobileElderMode=!this.mobileElderMode},onOpenSettings:()=>{this.showSettingsDrawer=!0},onSwitchToWallPanel:()=>{this._manualLayoutOverride="wall",this.isMobileLayout=!1},onOpenHouseholdSheet:()=>{this.householdSheetOpen=!0,this._loadCloudHouseholds()},onCloseHouseholdSheet:()=>{this.householdSheetOpen=!1},onSwitchHousehold:(l,d,m)=>{this._switchCloudHousehold(l,d,m)}}):h`
        ${Ke(this.activeRoomId,this.rRooms,this.rMusic,this.greetingText,p,o,{onSelectRoom:l=>{this.activeRoomId=l},onToggleMusicView:()=>{this.activeRoomId=this.activeRoomId==="music"?"all":"music"},onOpenSettings:()=>{this.showSettingsDrawer=!0},onToggleTheme:u,onOpenSaver:()=>{this.isAmbientMode=!0},onSwitchToMobile:()=>{this._manualLayoutOverride="mobile",this.isMobileLayout=!0}})}

        ${Xe(this.clockText,this.dateText,"室外天气 --","",s.indoorTemp,s.indoorHum,"--",e,t,this.rFeed.txt,this.rFeed.undone,this.rFeed.muted,n,`${this.qIdx+1}/${this.rQuestions.length}`,v,w,k,this._openVoiceOverlay)}

        <main class="main" id="main">
          ${this.activeRoomId==="music"?We(this.rMusic,{onToggleLink:()=>{this.rMusic={...this.rMusic,linked:!this.rMusic.linked}},onSeekPointerDown:l=>{const m=l.currentTarget.getBoundingClientRect(),y=Math.max(0,Math.min(1,(l.clientX-m.left)/m.width));this._sendMusicCommand(C=>{C.pos=Math.round(y*C.dur)})},onControl:l=>{this._sendMusicCommand(d=>{const m=d.playlists.find(y=>y.id===d.playlistId)||d.playlists[0];if(l==="toggle"&&(d.playing=!d.playing),l==="shuffle"&&(d.shuffle=!d.shuffle),l==="timer"){const y=[0,15,30,60];d.sleepMin=y[(y.indexOf(d.sleepMin)+1)%y.length]}if(l==="next"){d.trackIdx=(d.trackIdx+1)%m.tracks.length,d.pos=0;const y=m.tracks[d.trackIdx];d.dur=y.dur,y.streamUrl&&(d.engineMode="open_stream",d.streamUrl=y.streamUrl),d.playing=!0}if(l==="prev"){d.trackIdx=(d.trackIdx-1+m.tracks.length)%m.tracks.length,d.pos=0;const y=m.tracks[d.trackIdx];d.dur=y.dur,y.streamUrl&&(d.engineMode="open_stream",d.streamUrl=y.streamUrl),d.playing=!0}})},onMasterVolPointerDown:l=>{const m=l.currentTarget.getBoundingClientRect(),y=P=>{const I=Math.max(0,Math.min(100,Math.round((P.clientX-m.left)/m.width*100)));this.rMusic={...this.rMusic,masterVol:I}};y(l);const C=P=>y(P),R=()=>{window.removeEventListener("pointermove",C),window.removeEventListener("pointerup",R),this._sendMusicCommand(()=>{})};window.addEventListener("pointermove",C),window.addEventListener("pointerup",R)},onSelectPlaylist:l=>{this._sendMusicCommand(d=>{d.playlistId=l,d.trackIdx=0,d.pos=0;const y=(d.playlists.find(C=>C.id===l)||d.playlists[0]).tracks[0];d.dur=y.dur,y.streamUrl?(d.engineMode="open_stream",d.streamUrl=y.streamUrl):d.engineMode==="open_stream"&&l!=="online_search"&&(d.engineMode="local_synth",d.source="中控屏本机扬声器 · 内置环境音源"),d.playing=!0})},onToggleZone:l=>{this._sendMusicCommand(d=>{const m=d.zones.find(y=>y.room===l);m&&m.online&&(m.joined=!m.joined)})},onZoneVolPointerDown:(l,d)=>{const y=d.currentTarget.getBoundingClientRect(),C=I=>{const F=Math.max(0,Math.min(100,Math.round((I.clientX-y.left)/y.width*100))),A=this.rMusic.zones.map(V=>V.room===l?{...V,vol:F}:V);this.rMusic={...this.rMusic,zones:A,masterVol:F}};C(d);const R=I=>C(I),P=()=>{window.removeEventListener("pointermove",R),window.removeEventListener("pointerup",P),this._sendMusicCommand(()=>{})};window.addEventListener("pointermove",R),window.addEventListener("pointerup",P)},onSelectEngineMode:l=>{this._sendMusicCommand(d=>{d.engineMode=l,d.source=l==="local_synth"?"中控屏本机扬声器 · 内置环境音源":l==="ha_media"?`Home Assistant 媒体播放器 · ${d.selectedHaMediaId||"Music Assistant"}`:"开源电台流直连 · Icecast / Navidrome"})},onSelectTrackIdx:l=>{this._sendMusicCommand(d=>{const m=d.playlists.find(C=>C.id===d.playlistId)||d.playlists[0];d.trackIdx=l%m.tracks.length,d.pos=0;const y=m.tracks[d.trackIdx];d.dur=y.dur,y.streamUrl&&(d.engineMode="open_stream",d.streamUrl=y.streamUrl),d.playing=!0})},onSelectHaMedia:l=>{this._sendMusicCommand(d=>{d.engineMode="ha_media",d.selectedHaMediaId=l,d.source=`Home Assistant 媒体播放器 · ${l}`})},onUpdateSearchQuery:l=>{this.rMusic={...this.rMusic,searchQuery:l}},onSearchOnlineMusic:l=>{this._searchOnlineMusic(l,!0)}}):this.activeRoomId==="all"||!c?Ze(this.rRooms,this.rDevs,this.rScenes,this.rMusic,this.holdProgressMap,a):Je(c,this.rRooms,this.rDevs,this.rMusic,this.holdProgressMap,a)}
        </main>
        `}

        ${Qe(i,this.rRooms,this.lockHoldPct,{onClose:()=>{this.sheetDevId=null},onLightBriPointerDown:l=>{if(!i)return;const m=l.currentTarget.getBoundingClientRect(),y=P=>{const I=Math.max(5,Math.min(100,Math.round((1-(P.clientY-m.top)/m.height)*100)));i.on=!0,i.bri=I,this.rDevs=[...this.rDevs]};y(l);const C=P=>y(P),R=()=>{window.removeEventListener("pointermove",C),window.removeEventListener("pointerup",R),this._sendDevCommand(i,()=>{},{forceBri:!0})};window.addEventListener("pointermove",C),window.addEventListener("pointerup",R)},onLightCt:l=>{i&&this._sendDevCommand(i,d=>{d.ct=l,d.on=!0})},onLightPower:l=>{i&&this._sendDevCommand(i,d=>{d.on=l})},onAcStep:l=>{i&&this._sendDevCommand(i,d=>{d.on=!0,d.temp=Math.max(16,Math.min(30,(d.temp??25)+l))})},onAcPower:()=>{i&&this._sendDevCommand(i,l=>{l.on=!l.on})},onAcMode:l=>{i&&this._sendDevCommand(i,d=>{d.on=!0,d.mode=l})},onCurtainPosPointerDown:l=>{if(!i)return;const m=l.currentTarget.getBoundingClientRect(),y=P=>{const I=Math.max(0,Math.min(100,Math.round((P.clientX-m.left)/m.width*100)));i.pos=I,i.on=I>0,this.rDevs=[...this.rDevs]};y(l);const C=P=>y(P),R=()=>{window.removeEventListener("pointermove",C),window.removeEventListener("pointerup",R),this._sendDevCommand(i,()=>{},{forcePos:!0})};window.addEventListener("pointermove",C),window.addEventListener("pointerup",R)},onCurtainQuickPos:l=>{i&&this._sendDevCommand(i,d=>{d.pos=l,d.on=l>0})},onLockHoldPointerDown:l=>{if(!i)return;l.preventDefault();const d=performance.now(),m=900;let y=0;const C=P=>{const I=Math.min(1,(P-d)/m);this.lockHoldPct=Math.round(I*100),I>=1?(this.lockHoldPct=0,R(),this._sendDevCommand(i,F=>{F.on=!F.on,F.sub=F.on?"已上锁 · 电量 86%":"已解锁 · 30 秒后自动上锁"})):y=requestAnimationFrame(C)},R=()=>{cancelAnimationFrame(y),this.lockHoldPct=0,window.removeEventListener("pointerup",R),window.removeEventListener("pointercancel",R)};window.addEventListener("pointerup",R),window.addEventListener("pointercancel",R),y=requestAnimationFrame(C)},onGenericToggle:()=>{i&&this._sendDevCommand(i,l=>{l.on=!l.on})},onRetryRead:()=>{if(i){if(i.entityId&&this.connectionState==="connected"){i.receipt=null,this.rDevs=[...this.rDevs],this._refreshDeviceStateAfterGatewayAction();return}this._sendDevCommand(i,()=>{})}}})}

        ${tt(this.showSettingsDrawer,this._renderGatewaySettingsBlock(),this._renderEnvironmentInsights(),()=>{this.showSettingsDrawer=!1})}

        ${Ye(this.voiceModalOpen,this._prevMusicPlaying,this.voiceTranscript,this.voiceStageIdx,this.voiceReply,this._closeVoiceOverlay)}

        ${et(this.isAmbientMode,this.clockText,this.dateText,this.rMusic,s.indoorTemp,e,this._dismissAmbientMode,s.indoorHum,t,s.securitySummary)}

        ${Re(this.actionNotice)}
        ${Ie(this.pendingDeviceControlConfirmation,this.isConfirmingDeviceControl,l=>this._riskLabel(l),l=>this._deviceLabel(l),l=>this._actionDescription(l),()=>this._dismissPendingDeviceControlConfirmation(),()=>this._confirmPendingDeviceControl())}
        ${Pe((g=this.aiState)==null?void 0:g.criticalEvent,this.gatewayUrlInput||"",()=>{var l,d;return(d=(l=H)==null?void 0:l.dismissCriticalEvent)==null?void 0:d.call(l)})}
        ${Ee(this.activeDetailDevice,()=>{this.activeDetailDevice=null})}
        ${Le(this.voiceReplyText)}
      </div>
    `}};f.styles=[He,je].filter(Boolean);b([x()],f.prototype,"activeRoomId",2);b([x()],f.prototype,"themeMode",2);b([x()],f.prototype,"clockText",2);b([x()],f.prototype,"dateText",2);b([x()],f.prototype,"greetingText",2);b([x()],f.prototype,"rRooms",2);b([x()],f.prototype,"rDevs",2);b([x()],f.prototype,"rScenes",2);b([x()],f.prototype,"rMusic",2);b([x()],f.prototype,"rQuestions",2);b([x()],f.prototype,"qIdx",2);b([x()],f.prototype,"rFeed",2);b([x()],f.prototype,"sheetDevId",2);b([x()],f.prototype,"holdProgressMap",2);b([x()],f.prototype,"lockHoldPct",2);b([x()],f.prototype,"voiceModalOpen",2);b([x()],f.prototype,"voiceTranscript",2);b([x()],f.prototype,"voiceStageIdx",2);b([x()],f.prototype,"voiceReply",2);b([x()],f.prototype,"isAmbientMode",2);b([x()],f.prototype,"showSettingsDrawer",2);b([x()],f.prototype,"settingsTab",2);b([x()],f.prototype,"screenBriPct",2);b([x()],f.prototype,"saverTimeoutMin",2);b([x()],f.prototype,"ttsVolPct",2);b([x()],f.prototype,"wakeEnabled",2);b([x()],f.prototype,"wakeSensitivity",2);b([x()],f.prototype,"musicDuckEnabled",2);b([x()],f.prototype,"isMobileLayout",2);b([x()],f.prototype,"mobileTab",2);b([x()],f.prototype,"mobileStewardSub",2);b([x()],f.prototype,"mobileActivityFilter",2);b([x()],f.prototype,"mobileElderMode",2);b([x()],f.prototype,"roomRestMap",2);b([x()],f.prototype,"mobileActivityChains",2);b([x()],f.prototype,"mobileInboxItems",2);b([x()],f.prototype,"mobileSceneDrafts",2);b([x()],f.prototype,"mobileScenePromptInput",2);b([x()],f.prototype,"mobileChatMessages",2);b([x()],f.prototype,"mobileChatInput",2);b([x()],f.prototype,"currentHouseholdName",2);b([x()],f.prototype,"mobileHouseholds",2);b([x()],f.prototype,"householdSheetOpen",2);b([x()],f.prototype,"switchingHousehold",2);b([x()],f.prototype,"aiState",2);b([x()],f.prototype,"devices",2);b([x()],f.prototype,"energyStats",2);b([x()],f.prototype,"activeDetailDevice",2);b([x()],f.prototype,"gatewayUrlInput",2);b([x()],f.prototype,"pairingTokenInput",2);b([x()],f.prototype,"pairingBusy",2);b([x()],f.prototype,"pairingHint",2);b([x()],f.prototype,"pairingExpressStatus",2);b([x()],f.prototype,"pairingQrDataUrl",2);b([x()],f.prototype,"connectionState",2);b([x()],f.prototype,"feedStatus",2);b([x()],f.prototype,"voiceStage",2);b([x()],f.prototype,"voiceReplyText",2);b([x()],f.prototype,"wakewordEnabled",2);b([x()],f.prototype,"scenes",2);b([x()],f.prototype,"pendingDeviceControlConfirmation",2);b([x()],f.prototype,"isConfirmingDeviceControl",2);b([x()],f.prototype,"actionNotice",2);f=b([Be("smart-redesign-shell")],f);export{f as SmartRedesignShell};
