export const ADMIN_HTML = `<!DOCTYPE html>
<html lang="zh-CN" data-theme="light" data-backdrop="dawn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>RSS 智能过滤控制台</title>
  <style>
    :root {
      /* Glass Light 视觉变量体系 */
      --bg: #e9ecf3;
      --surface: rgb(255 255 255 / 0.66);
      --surface-solid: #ffffff;
      --raised: rgb(255 255 255 / 0.80);
      --subtle: rgb(24 24 27 / 0.042);
      --surface-hover: rgb(24 24 27 / 0.032);
      --surface-selected: rgb(37 99 235 / 0.065);
      --track: rgb(24 24 27 / 0.10);

      --fg: #18181b;
      --fg-muted: #52525b;
      --fg-subtle: #71717a;

      --border: rgb(24 24 27 / 0.08);
      --border-soft: rgb(24 24 27 / 0.055);
      --border-strong: rgb(24 24 27 / 0.15);

      /* 冷静单色 + 蓝色聚焦强调 */
      --select: #2563eb;
      --select-hover: #1d4ed8;
      --select-soft: rgb(37 99 235 / 0.10);
      --select-text: #1d4ed8;
      --grad-primary: linear-gradient(180deg, #3b82f6 0%, #2563eb 100%);
      --inverse-fg: #ffffff;

      /* 语义状态色 */
      --success: #16a34a;
      --success-soft: rgb(22 163 74 / 0.12);
      --warning: #d97706;
      --warning-soft: rgb(217 119 6 / 0.12);
      --warning-text: #b45309;
      --danger: #dc2626;
      --danger-soft: rgb(220 38 38 / 0.11);
      --violet: #7c3aed;
      --violet-soft: rgb(124 58 237 / 0.11);

      /* 受光玻璃多层边界与投影 */
      --shadow-card:
        inset 0 1px 0 rgb(255 255 255 / 0.92),
        inset 0 0 0 1px rgb(255 255 255 / 0.56),
        0 0 0 1px rgb(24 24 27 / 0.07),
        0 1px 2px rgb(0 0 0 / 0.04),
        0 12px 30px -8px rgb(15 23 42 / 0.12);

      --shadow-overlay:
        inset 0 1px 0 rgb(255 255 255 / 0.92),
        inset 0 0 0 1px rgb(255 255 255 / 0.58),
        0 0 0 1px rgb(24 24 27 / 0.09),
        0 16px 40px -10px rgb(15 23 42 / 0.18);

      --shadow-control:
        inset 0 1px 0 rgb(255 255 255 / 0.85),
        0 0 0 1px rgb(24 24 27 / 0.09),
        0 1px 2px rgb(0 0 0 / 0.04);

      --shadow-btn-primary:
        inset 0 1px 0 rgb(255 255 255 / 0.32),
        0 1px 2px rgb(37 99 235 / 0.28),
        0 4px 12px -2px rgb(37 99 235 / 0.34);

      --shadow-btn-secondary:
        inset 0 1px 0 rgb(255 255 255 / 0.9),
        0 0 0 1px rgb(24 24 27 / 0.09),
        0 1px 2px rgb(0 0 0 / 0.05);

      --shadow-pill-active:
        inset 0 1px 0 rgb(255 255 255 / 0.95),
        0 0 0 1px rgb(24 24 27 / 0.07),
        0 2px 6px rgb(0 0 0 / 0.07);

      --glass-blur: blur(24px) saturate(1.65);
      --glass-blur-overlay: blur(16px) saturate(1.6);

      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 16px;
      --radius-xl: 20px;
      --radius-pill: 9999px;

      --text-heading: 16px;
      --text-body: 14px;
      --text-sm: 13px;
      --text-xs: 12px;

      --ease: cubic-bezier(0.22, 1, 0.36, 1);
      --ease-spring: cubic-bezier(0.34, 1.35, 0.64, 1);
    }

    [data-theme="dark"] {
      --bg: #0f1118;
      --surface: rgb(32 34 42 / 0.58);
      --surface-solid: #1e2026;
      --raised: rgb(44 47 58 / 0.76);
      --subtle: rgb(255 255 255 / 0.055);
      --surface-hover: rgb(255 255 255 / 0.045);
      --surface-selected: rgb(96 165 250 / 0.12);
      --track: rgb(255 255 255 / 0.12);

      --fg: #f4f4f5;
      --fg-muted: #a1a1aa;
      --fg-subtle: #71717a;

      --border: rgb(255 255 255 / 0.09);
      --border-soft: rgb(255 255 255 / 0.06);
      --border-strong: rgb(255 255 255 / 0.18);

      --select: #60a5fa;
      --select-hover: #3b82f6;
      --select-soft: rgb(96 165 250 / 0.16);
      --select-text: #93c5fd;
      --grad-primary: linear-gradient(180deg, #3b82f6 0%, #2563eb 100%);
      --inverse-fg: #ffffff;

      --success: #4ade80;
      --success-soft: rgb(74 222 128 / 0.15);
      --warning: #fbbf24;
      --warning-soft: rgb(251 191 36 / 0.16);
      --warning-text: #fcd34d;
      --danger: #f87171;
      --danger-soft: rgb(248 113 113 / 0.15);
      --violet: #a78bfa;
      --violet-soft: rgb(167 139 250 / 0.16);

      --shadow-card:
        inset 0 1px 0 rgb(255 255 255 / 0.12),
        inset 0 0 0 1px rgb(255 255 255 / 0.075),
        0 0 0 1px rgb(0 0 0 / 0.34),
        0 14px 36px -8px rgb(0 0 0 / 0.52);

      --shadow-overlay:
        inset 0 1px 0 rgb(255 255 255 / 0.14),
        inset 0 0 0 1px rgb(255 255 255 / 0.085),
        0 0 0 1px rgb(0 0 0 / 0.42),
        0 20px 48px -10px rgb(0 0 0 / 0.62);

      --shadow-control:
        inset 0 1px 0 rgb(255 255 255 / 0.09),
        0 0 0 1px rgb(255 255 255 / 0.10),
        0 1px 2px rgb(0 0 0 / 0.35);

      --shadow-btn-primary:
        inset 0 1px 0 rgb(255 255 255 / 0.25),
        0 1px 2px rgb(0 0 0 / 0.35),
        0 6px 16px -2px rgb(37 99 235 / 0.45);

      --shadow-btn-secondary:
        inset 0 1px 0 rgb(255 255 255 / 0.14),
        0 0 0 1px rgb(255 255 255 / 0.10),
        0 2px 6px rgb(0 0 0 / 0.25);

      --shadow-pill-active:
        inset 0 1px 0 rgb(255 255 255 / 0.18),
        0 0 0 1px rgb(255 255 255 / 0.12),
        0 2px 8px rgb(0 0 0 / 0.35);
    }

    *, *::before, *::after { box-sizing: border-box; }

    html {
      margin: 0;
      padding: 0;
      min-height: 100dvh;
      background-color: var(--bg);
    }

    body {
      margin: 0;
      padding: 0;
      min-height: 100dvh;
      position: relative;
      z-index: 0;
      background-color: transparent;
      color: var(--fg);
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
      font-size: var(--text-body);
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
      overflow-x: hidden;
    }

    /* 环境氛围光晕背景（位于 html 底色之上、页面内容之下，让毛玻璃真实透出色彩层次） */
    body::before {
      content: "";
      position: fixed;
      inset: 0;
      z-index: -2;
      pointer-events: none;
      transition: background 420ms var(--ease);
    }

    /* Light Dawn（参考图同款上雾蓝紫 + 下暖桃粉柔和透色） */
    html[data-theme="light"][data-backdrop="dawn"] body::before {
      background:
        radial-gradient(64% 54% at 10% 6%, rgb(138 168 250 / 0.62), transparent 66%),
        radial-gradient(58% 52% at 92% 10%, rgb(164 186 252 / 0.56), transparent 64%),
        radial-gradient(62% 56% at 90% 90%, rgb(248 184 206 / 0.64), transparent 66%),
        radial-gradient(56% 52% at 10% 88%, rgb(214 192 248 / 0.52), transparent 64%),
        linear-gradient(180deg, #edf0f8 0%, #e8ebf4 100%);
    }

    /* Light Plain（中性素色） */
    html[data-theme="light"][data-backdrop="plain"] body::before {
      background:
        radial-gradient(60% 50% at 18% 12%, rgb(219 224 235 / 0.65), transparent 68%),
        radial-gradient(55% 50% at 85% 86%, rgb(230 226 232 / 0.65), transparent 68%),
        linear-gradient(180deg, #eef0f3 0%, #e4e6eb 100%);
    }

    /* Dark Aurora（深靛蓝至紫红极光） */
    html[data-theme="dark"][data-backdrop="dawn"] body::before {
      background:
        radial-gradient(62% 52% at 12% 6%, rgb(59 130 246 / 0.34), transparent 64%),
        radial-gradient(56% 50% at 90% 12%, rgb(139 92 246 / 0.30), transparent 62%),
        radial-gradient(60% 56% at 88% 90%, rgb(236 72 153 / 0.22), transparent 64%),
        radial-gradient(54% 50% at 12% 88%, rgb(20 184 166 / 0.20), transparent 62%),
        linear-gradient(180deg, #0f1119 0%, #0b0c12 100%);
    }

    /* Dark Plain（炭灰胶片） */
    html[data-theme="dark"][data-backdrop="plain"] body::before {
      background:
        radial-gradient(65% 50% at 50% 0%, #2d3039 0%, #1b1d23 55%, #121318 100%);
    }

    /* 极细腻胶片颗粒层（仅在深色模式下增加磨砂质感） */
    body::after {
      content: "";
      position: fixed;
      inset: 0;
      z-index: -1;
      pointer-events: none;
      opacity: 0;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E");
      transition: opacity 320ms var(--ease);
    }
    html[data-theme="dark"] body::after { opacity: 0.055; }

    .tabular { font-variant-numeric: tabular-nums; }

    button, input, textarea, select {
      font-family: inherit;
      font-size: inherit;
      color: inherit;
    }

    button {
      cursor: pointer;
      border: none;
      background: none;
      padding: 0;
      transition:
        background-color 180ms var(--ease),
        border-color 180ms var(--ease),
        color 180ms var(--ease),
        box-shadow 180ms var(--ease),
        opacity 180ms var(--ease),
        transform 140ms var(--ease);
    }

    button:active:not(:disabled) {
      transform: scale(0.97);
    }

    button:focus-visible,
    input:focus-visible,
    textarea:focus-visible,
    select:focus-visible,
    a:focus-visible {
      outline: none;
      box-shadow: 0 0 0 2px var(--select), 0 0 0 4px var(--select-soft);
    }

    button:disabled { opacity: 0.5; cursor: not-allowed; }

    /* ======================== 顶部悬浮毛玻璃胶囊导航 ======================== */
    .topbar-wrap {
      position: sticky;
      top: 0;
      z-index: 35;
      padding: 14px 20px 8px;
      pointer-events: none;
    }

    .topbar {
      pointer-events: auto;
      max-width: 1360px;
      margin: 0 auto;
      padding: 8px 14px 8px 18px;
      border-radius: var(--radius-pill);
      background: var(--surface);
      backdrop-filter: var(--glass-blur);
      -webkit-backdrop-filter: var(--glass-blur);
      box-shadow: var(--shadow-card);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }

    .brand-group {
      display: flex;
      align-items: center;
      gap: 18px;
      min-width: 0;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 16px;
      font-weight: 700;
      letter-spacing: -0.025em;
      white-space: nowrap;
      color: var(--fg);
    }

    .brand-mark {
      width: 28px;
      height: 28px;
      border-radius: 9px;
      background: var(--grad-primary);
      color: #fff;
      display: grid;
      place-items: center;
      flex-shrink: 0;
      box-shadow: var(--shadow-btn-primary);
    }

    /* 滑动胶囊导航 */
    .nav-tabs {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 2px;
      background: var(--subtle);
      padding: 3px;
      border-radius: var(--radius-pill);
      box-shadow: inset 0 0 0 1px var(--border-soft);
    }

    .nav-indicator {
      position: absolute;
      top: 3px;
      bottom: 3px;
      left: 3px;
      border-radius: var(--radius-pill);
      background: var(--raised);
      box-shadow: var(--shadow-pill-active);
      transition: transform 260ms var(--ease), width 260ms var(--ease);
      pointer-events: none;
      z-index: 0;
    }

    .nav-tab {
      position: relative;
      z-index: 1;
      padding: 6px 14px;
      border-radius: var(--radius-pill);
      font-size: var(--text-sm);
      font-weight: 500;
      color: var(--fg-muted);
      white-space: nowrap;
    }

    .nav-tab:hover { color: var(--fg); }
    .nav-tab.active { color: var(--fg); font-weight: 600; }

    .topbar-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    /* ======================== 胶囊按钮体系 ======================== */
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 36px;
      padding: 0 15px;
      border-radius: var(--radius-pill);
      font-size: var(--text-sm);
      font-weight: 500;
      white-space: nowrap;
    }

    .btn-primary {
      background: var(--grad-primary);
      color: var(--inverse-fg);
      box-shadow: var(--shadow-btn-primary);
    }
    .btn-primary:hover:not(:disabled) {
      filter: brightness(1.06);
      transform: translateY(-0.5px);
    }

    .btn-secondary {
      background: var(--raised);
      color: var(--fg);
      box-shadow: var(--shadow-btn-secondary);
    }
    html[data-theme="dark"] .btn-secondary {
      background: linear-gradient(180deg, rgb(255 255 255 / 0.14) 0%, rgb(255 255 255 / 0.06) 100%);
      backdrop-filter: blur(10px) saturate(160%);
      -webkit-backdrop-filter: blur(10px) saturate(160%);
    }
    .btn-secondary:hover:not(:disabled) {
      background: var(--surface-solid);
    }
    html[data-theme="dark"] .btn-secondary:hover:not(:disabled) {
      background: linear-gradient(180deg, rgb(255 255 255 / 0.19) 0%, rgb(255 255 255 / 0.10) 100%);
    }

    .btn-ghost {
      color: var(--fg-muted);
      padding: 0 12px;
    }
    .btn-ghost:hover:not(:disabled) {
      background: var(--subtle);
      color: var(--fg);
    }

    .btn-icon {
      width: 34px;
      height: 34px;
      padding: 0;
      border-radius: var(--radius-pill);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--fg-muted);
      background: transparent;
    }
    .btn-icon:hover:not(:disabled) {
      background: var(--subtle);
      color: var(--fg);
    }
    .btn-icon.glass-circle {
      background: var(--raised);
      box-shadow: var(--shadow-btn-secondary);
      color: var(--fg-muted);
    }
    .btn-icon.glass-circle:hover:not(:disabled) {
      color: var(--fg);
    }

    .btn-sm { height: 32px; padding: 0 13px; font-size: var(--text-sm); }

    /* ======================== 主容器与外层玻璃框架 ======================== */
    .shell {
      max-width: 1360px;
      margin: 0 auto;
      padding: 12px 20px 56px;
    }

    /* 玻璃主卡片（带嵌套浮层避让） */
    .glass-card {
      background: var(--surface);
      backdrop-filter: var(--glass-blur);
      -webkit-backdrop-filter: var(--glass-blur);
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-card);
      transition: box-shadow 220ms var(--ease), background-color 220ms var(--ease);
    }

    .glass-card:has(.info-popover.open) {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      background: var(--raised);
    }

    /* ======================== 登录视图 ======================== */
    .auth-wrap {
      min-height: calc(100dvh - 110px);
      display: grid;
      place-items: center;
      padding: 24px;
    }

    .auth-card {
      width: 100%;
      max-width: 420px;
      padding: 30px;
    }

    .auth-card h1 {
      margin: 0 0 6px;
      font-size: 20px;
      font-weight: 700;
      letter-spacing: -0.025em;
    }

    .auth-card p {
      margin: 0 0 22px;
      font-size: var(--text-sm);
      color: var(--fg-muted);
    }

    .input-group {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    /* ======================== 表单输入体系 ======================== */
    .field-input, .field-textarea, .field-select {
      width: 100%;
      background: var(--raised);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 9px 13px;
      font-size: var(--text-body);
      color: var(--fg);
      outline: none;
      box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.5);
      transition: border-color 160ms var(--ease), box-shadow 160ms var(--ease), background-color 160ms var(--ease);
    }

    html[data-theme="dark"] .field-input,
    html[data-theme="dark"] .field-textarea,
    html[data-theme="dark"] .field-select {
      background: rgb(255 255 255 / 0.05);
      box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.06);
    }

    .field-input::placeholder,
    .field-textarea::placeholder {
      color: var(--fg-subtle);
    }

    .field-input:focus, .field-textarea:focus, .field-select:focus {
      border-color: var(--select);
      box-shadow: 0 0 0 2px var(--select), 0 0 0 5px var(--select-soft);
    }

    .field-textarea {
      min-height: 86px;
      resize: vertical;
      line-height: 1.55;
    }

    /* ======================== 主从双栏布局 ======================== */
    .split-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.64fr) minmax(330px, 0.76fr);
      gap: 18px;
      align-items: start;
    }

    /* ======================== Filterable Table 主卡片 ======================== */
    .card-header {
      padding: 20px 22px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    .card-title-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .card-title {
      margin: 0;
      font-size: 18px;
      font-weight: 650;
      letter-spacing: -0.02em;
      color: var(--fg);
    }

    .updated-stamp {
      font-size: var(--text-xs);
      color: var(--fg-subtle);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    /* 信息收纳 Popover */
    .info-trigger {
      position: relative;
      display: inline-flex;
      align-items: center;
    }

    .info-btn {
      width: 22px;
      height: 22px;
      border-radius: var(--radius-pill);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--fg-subtle);
      background: var(--subtle);
      box-shadow: inset 0 0 0 1px var(--border-soft);
      font-size: 12px;
      font-weight: 600;
    }
    .info-btn:hover { background: var(--raised); color: var(--fg); }

    .info-popover {
      position: absolute;
      left: 0;
      top: calc(100% + 10px);
      width: 310px;
      background: var(--raised);
      backdrop-filter: var(--glass-blur-overlay);
      -webkit-backdrop-filter: var(--glass-blur-overlay);
      border-radius: var(--radius-lg);
      padding: 14px 16px;
      box-shadow: var(--shadow-overlay);
      font-size: var(--text-sm);
      color: var(--fg-muted);
      z-index: 60;
      opacity: 0;
      transform: translateY(-4px) scale(0.96);
      pointer-events: none;
      transition: opacity 180ms var(--ease), transform 200ms var(--ease);
      line-height: 1.55;
    }
    .info-popover.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      pointer-events: auto;
    }
    .info-popover strong { color: var(--fg); font-weight: 600; }
    .info-popover ul { margin: 8px 0 0; padding-left: 16px; }
    .info-popover li { margin-bottom: 4px; }

    /* ======================== 4 等分 KPI 汇总条（复刻 Totals Strip） ======================== */
    .kpi-strip {
      margin: 0 22px 16px;
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      background: var(--subtle);
      border-radius: 14px;
      box-shadow: inset 0 0 0 1px var(--border-soft);
      overflow: hidden;
    }

    .kpi-cell {
      padding: 14px 16px 13px;
      display: flex;
      flex-direction: column;
      gap: 3px;
      position: relative;
      min-width: 0;
    }

    .kpi-cell + .kpi-cell::before {
      content: "";
      position: absolute;
      left: 0;
      top: 14px;
      bottom: 14px;
      width: 1px;
      background: var(--border);
    }

    .kpi-label {
      font-size: var(--text-xs);
      font-weight: 500;
      color: var(--fg-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .kpi-value {
      font-size: 22px;
      font-weight: 700;
      letter-spacing: -0.025em;
      line-height: 1.25;
      color: var(--fg);
      font-variant-numeric: tabular-nums;
    }

    .kpi-sub {
      font-size: var(--text-xs);
      color: var(--fg-subtle);
      margin-bottom: 7px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-variant-numeric: tabular-nums;
    }
    .kpi-sub.warn { color: var(--warning-text); font-weight: 500; }

    .kpi-bar-track {
      height: 3.5px;
      border-radius: var(--radius-pill);
      background: var(--track);
      overflow: hidden;
      margin-top: auto;
    }

    .kpi-bar-fill {
      height: 100%;
      border-radius: var(--radius-pill);
      background: var(--fg);
      width: 0%;
      transition: width 360ms var(--ease);
    }
    .kpi-bar-fill.accent { background: var(--select); }
    .kpi-bar-fill.warn { background: var(--warning); }
    .kpi-bar-fill.success { background: var(--success); }

    /* ======================== 搜索与胶囊筛选 Chips ======================== */
    .filter-bar {
      padding: 0 22px 14px;
      display: flex;
      flex-direction: column;
      gap: 11px;
    }

    .search-row {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .search-box {
      position: relative;
      flex: 1;
      min-width: 220px;
    }

    .search-box .search-ico {
      position: absolute;
      left: 13px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--fg-subtle);
      pointer-events: none;
    }

    .search-box .field-input {
      height: 40px;
      padding-left: 38px;
      padding-right: 34px;
      border-radius: 12px;
    }

    .search-clear {
      position: absolute;
      right: 8px;
      top: 50%;
      transform: translateY(-50%);
      width: 24px;
      height: 24px;
      border-radius: var(--radius-pill);
      display: none;
      align-items: center;
      justify-content: center;
      color: var(--fg-subtle);
    }
    .search-clear.visible { display: inline-flex; }
    .search-clear:hover { background: var(--subtle); color: var(--fg); }

    .chips-row {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 32px;
      padding: 0 13px;
      border-radius: var(--radius-pill);
      font-size: var(--text-sm);
      font-weight: 500;
      color: var(--fg);
      background: var(--raised);
      box-shadow: var(--shadow-control);
    }

    html[data-theme="dark"] .chip {
      background: rgb(255 255 255 / 0.055);
    }

    .chip:hover {
      background: var(--surface-solid);
    }
    html[data-theme="dark"] .chip:hover {
      background: rgb(255 255 255 / 0.10);
    }

    .chip .chip-count {
      font-size: var(--text-xs);
      color: var(--fg-subtle);
      font-variant-numeric: tabular-nums;
    }

    .chip .chip-check {
      display: none;
      width: 14px;
      height: 14px;
      margin-left: -2px;
    }

    .chip.active {
      background: var(--select-soft);
      color: var(--select-text);
      box-shadow: inset 0 0 0 1px var(--select);
    }
    .chip.active .chip-count {
      color: var(--select-text);
      opacity: 0.8;
    }
    .chip.active.show-check .chip-check {
      display: inline-block;
    }

    .chip-clear-btn {
      font-size: var(--text-sm);
      font-weight: 500;
      color: var(--fg-muted);
      padding: 4px 10px;
      border-radius: var(--radius-pill);
    }
    .chip-clear-btn:hover { color: var(--fg); background: var(--subtle); }

    /* ======================== Filterable Data Table ======================== */
    .table-wrap {
      width: 100%;
      overflow-x: auto;
    }

    .data-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: auto;
    }

    .data-table thead th {
      padding: 10px 10px;
      text-align: left;
      font-size: var(--text-xs);
      font-weight: 500;
      color: var(--fg-muted);
      border-bottom: 1px solid var(--border);
      white-space: nowrap;
      user-select: none;
    }

    .data-table thead th:first-child,
    .data-table tbody td:first-child { padding-left: 20px; }
    .data-table thead th:last-child,
    .data-table tbody td:last-child { padding-right: 20px; }

    .th-sort {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      color: inherit;
      font-weight: inherit;
      font-size: inherit;
      padding: 2px 4px;
      margin: -2px -4px;
      border-radius: 6px;
    }
    .th-sort:hover { color: var(--fg); background: var(--subtle); }

    .sort-arrow {
      display: inline-flex;
      opacity: 0;
      transform: translateY(0.5px);
      transition: opacity 150ms var(--ease), color 150ms var(--ease);
      color: var(--fg-subtle);
    }
    .th-sort:hover .sort-arrow { opacity: 0.7; }
    .th-sort.sorted { color: var(--fg); font-weight: 600; }
    .th-sort.sorted .sort-arrow { opacity: 1; color: var(--fg); }

    .data-table tbody tr {
      border-bottom: 1px solid var(--border-soft);
      transition: background-color 150ms var(--ease);
      animation: rowFadeIn 190ms var(--ease) both;
    }
    .data-table tbody tr:last-child { border-bottom: none; }
    .data-table tbody tr.clickable { cursor: pointer; }
    .data-table tbody tr:hover { background: var(--surface-hover); }
    .data-table tbody tr.selected {
      background: var(--surface-selected);
      box-shadow: inset 3px 0 0 var(--select);
    }

    .data-table tbody td {
      padding: 12px 10px;
      vertical-align: middle;
      font-size: var(--text-body);
    }

    @keyframes rowFadeIn {
      from { opacity: 0; transform: translateY(2px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* 单元格排版 */
    .feed-cell-name {
      font-weight: 600;
      color: var(--fg);
      line-height: 1.35;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .feed-cell-url {
      font-size: var(--text-xs);
      color: var(--fg-subtle);
      max-width: 175px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin-top: 2px;
    }

    /* Plan 风格柔和胶囊标签（无阴影） */
    .soft-badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 10px;
      border-radius: var(--radius-pill);
      font-size: var(--text-xs);
      font-weight: 500;
      background: var(--subtle);
      color: var(--fg-muted);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .soft-badge.ai {
      background: var(--select-soft);
      color: var(--select-text);
    }

    /* 占比进度条单元格（复刻 Seats 列） */
    .ratio-cell {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
      font-size: var(--text-sm);
    }

    .ratio-track {
      width: 44px;
      height: 4px;
      border-radius: var(--radius-pill);
      background: var(--track);
      overflow: hidden;
      flex-shrink: 0;
    }

    .ratio-fill {
      height: 100%;
      border-radius: var(--radius-pill);
      background: var(--fg);
      transition: width 300ms var(--ease);
    }
    .ratio-fill.high-block { background: var(--warning); }

    .ratio-num {
      color: var(--fg-muted);
      font-size: var(--text-sm);
    }
    .ratio-num strong { color: var(--fg); font-weight: 600; }

    /* Status 语义圆点 + 文本（无外框，复刻参考图） */
    .status-dot-label {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: var(--text-sm);
      font-weight: 500;
      color: var(--fg);
      white-space: nowrap;
    }

    .status-dot {
      width: 7px;
      height: 7px;
      border-radius: var(--radius-pill);
      flex-shrink: 0;
    }
    .status-dot.active { background: var(--success); box-shadow: 0 0 0 3px var(--success-soft); }
    .status-dot.disabled { background: var(--fg-subtle); box-shadow: 0 0 0 3px var(--subtle); }
    .status-dot.ai { background: var(--select); }
    .status-dot.keyword { background: var(--warning); }
    .status-dot.regex { background: var(--violet); }

    .time-cell {
      font-size: var(--text-sm);
      color: var(--fg-muted);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }

    .row-actions {
      display: inline-flex;
      align-items: center;
      gap: 1px;
      justify-content: flex-end;
    }
    .row-actions .btn-icon {
      width: 30px;
      height: 30px;
    }

    /* ======================== 表格页脚与圆形分页器 ======================== */
    .table-footer {
      padding: 13px 22px;
      border-top: 1px solid var(--border-soft);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    .table-count {
      font-size: var(--text-sm);
      color: var(--fg-muted);
      font-variant-numeric: tabular-nums;
    }

    .pagination {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .page-btn {
      width: 32px;
      height: 32px;
      border-radius: var(--radius-pill);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: var(--text-sm);
      font-weight: 500;
      color: var(--fg-muted);
      font-variant-numeric: tabular-nums;
    }

    .page-btn:hover:not(:disabled):not(.active) {
      background: var(--subtle);
      color: var(--fg);
    }

    .page-btn.nav {
      background: var(--raised);
      box-shadow: var(--shadow-control);
      color: var(--fg);
    }
    html[data-theme="dark"] .page-btn.nav {
      background: rgb(255 255 255 / 0.06);
    }

    .page-btn.active {
      background: var(--surface-solid);
      color: var(--fg);
      font-weight: 650;
      box-shadow: var(--shadow-pill-active);
    }
    html[data-theme="dark"] .page-btn.active {
      background: rgb(255 255 255 / 0.16);
      color: #ffffff;
    }

    .page-ellipsis {
      width: 24px;
      height: 32px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--fg-subtle);
      font-size: var(--text-xs);
      user-select: none;
    }

    .pagination-sm .page-btn {
      width: 28px;
      height: 28px;
      font-size: var(--text-xs);
    }
    .pagination-sm .page-ellipsis {
      width: 18px;
      height: 28px;
    }

    /* ======================== 开关控件 ======================== */
    .switch {
      position: relative;
      display: inline-block;
      width: 34px;
      height: 20px;
      flex-shrink: 0;
      margin-right: 4px;
    }
    .switch input { opacity: 0; width: 0; height: 0; position: absolute; }
    .slider {
      position: absolute;
      inset: 0;
      background: var(--track);
      border-radius: var(--radius-pill);
      transition: background-color 180ms var(--ease);
      cursor: pointer;
    }
    .slider::before {
      content: "";
      position: absolute;
      width: 14px;
      height: 14px;
      left: 3px;
      top: 3px;
      border-radius: var(--radius-pill);
      background: #ffffff;
      box-shadow: 0 1px 2px rgb(0 0 0 / 0.2);
      transition: transform 200ms var(--ease-spring);
    }
    .switch input:checked + .slider { background: var(--select); }
    .switch input:checked + .slider::before { transform: translateX(14px); }

    /* ======================== 右侧：被过滤标题检视器 ======================== */
    .inspector-sticky {
      position: sticky;
      top: 84px;
      max-height: calc(100dvh - 106px);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .inspector-head {
      padding: 18px 20px 14px;
      border-bottom: 1px solid var(--border-soft);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .inspector-subbar {
      padding: 12px 20px;
      border-bottom: 1px solid var(--border-soft);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .inspector-chips {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .inspector-chips .chip {
      height: 28px;
      padding: 0 10px;
      font-size: var(--text-xs);
    }

    .inspector-list {
      overflow-y: auto;
      flex: 1;
      min-height: 260px;
    }

    .filtered-item {
      padding: 13px 20px;
      border-bottom: 1px solid var(--border-soft);
      display: flex;
      flex-direction: column;
      gap: 6px;
      transition: background-color 140ms var(--ease);
      animation: rowFadeIn 180ms var(--ease) both;
    }
    .filtered-item:last-child { border-bottom: none; }
    .filtered-item:hover { background: var(--surface-hover); }

    .filtered-title {
      font-size: var(--text-body);
      font-weight: 500;
      color: var(--fg);
      line-height: 1.45;
      word-break: break-word;
    }
    .filtered-title a {
      color: inherit;
      text-decoration: none;
    }
    .filtered-title a:hover { color: var(--select-text); text-decoration: underline; }

    .filtered-detail {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: var(--text-xs);
      color: var(--fg-muted);
      font-variant-numeric: tabular-nums;
      flex-wrap: wrap;
    }

    .reason-text {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: var(--fg-muted);
    }

    .score-track {
      width: 46px;
      height: 4px;
      border-radius: var(--radius-pill);
      background: var(--track);
      overflow: hidden;
      display: inline-block;
      vertical-align: middle;
    }
    .score-fill {
      display: block;
      height: 100%;
      background: var(--select);
      border-radius: var(--radius-pill);
    }

    .inspector-foot {
      padding: 11px 20px;
      border-top: 1px solid var(--border-soft);
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: var(--text-xs);
      color: var(--fg-muted);
    }

    /* ======================== 空状态 ======================== */
    .empty-state {
      padding: 44px 20px;
      text-align: center;
      color: var(--fg-muted);
      font-size: var(--text-sm);
    }

    /* ======================== 侧滑毛玻璃抽屉 ======================== */
    .drawer-backdrop {
      position: fixed;
      inset: 0;
      background: rgb(15 23 42 / 0.36);
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
      z-index: 60;
      opacity: 0;
      pointer-events: none;
      transition: opacity 220ms var(--ease);
    }
    .drawer-backdrop.open { opacity: 1; pointer-events: auto; }

    .drawer {
      position: fixed;
      top: 12px;
      right: 12px;
      bottom: 12px;
      width: calc(100% - 24px);
      max-width: 480px;
      background: var(--raised);
      backdrop-filter: var(--glass-blur);
      -webkit-backdrop-filter: var(--glass-blur);
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-overlay);
      z-index: 70;
      display: flex;
      flex-direction: column;
      transform: translateX(calc(100% + 24px));
      transition: transform 260ms var(--ease);
      overflow: hidden;
    }
    .drawer.open { transform: translateX(0); }

    .drawer-head {
      padding: 18px 22px;
      border-bottom: 1px solid var(--border-soft);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .drawer-head h2 {
      margin: 0;
      font-size: var(--text-heading);
      font-weight: 650;
      letter-spacing: -0.015em;
    }

    .drawer-body {
      padding: 20px 22px;
      overflow-y: auto;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .form-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .form-label {
      font-size: var(--text-sm);
      font-weight: 500;
      color: var(--fg);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .range-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .range-row input[type="range"] {
      flex: 1;
      accent-color: var(--select);
    }

    .drawer-foot {
      padding: 14px 22px;
      border-top: 1px solid var(--border-soft);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 10px;
    }

    /* ======================== 移动端卡片列表与抽屉 ======================== */
    .mobile-feed-cards { display: none; }
    .mobile-inspector-modal { display: none; }
    .mobile-only { display: none; }

    /* ======================== Toast 提示 ======================== */
    .toast-stack {
      position: fixed;
      bottom: 22px;
      right: 22px;
      z-index: 90;
      display: flex;
      flex-direction: column;
      gap: 8px;
      pointer-events: none;
    }

    .toast {
      background: var(--raised);
      backdrop-filter: var(--glass-blur-overlay);
      -webkit-backdrop-filter: var(--glass-blur-overlay);
      color: var(--fg);
      padding: 10px 16px;
      border-radius: var(--radius-pill);
      font-size: var(--text-sm);
      font-weight: 500;
      box-shadow: var(--shadow-overlay);
      pointer-events: auto;
      max-width: 340px;
      animation: toastIn 220ms var(--ease) both;
    }
    .toast.error {
      background: var(--danger);
      color: #ffffff;
    }

    @keyframes toastIn {
      from { opacity: 0; transform: translateY(8px) scale(0.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    /* ======================== 移动端专属响应式布局 (<= 980px) ======================== */
    @media (max-width: 980px) {
      .topbar-wrap { padding: calc(10px + env(safe-area-inset-top, 0px)) 12px 10px; }
      .topbar {
        border-radius: 20px;
        padding: 10px 12px;
        flex-wrap: wrap;
        gap: 10px;
      }
      .brand-group { width: 100%; justify-content: space-between; gap: 10px; }
      .topbar-actions { width: 100%; justify-content: flex-end; flex-wrap: nowrap; gap: 6px; }

      .shell { padding: 6px 12px calc(48px + env(safe-area-inset-bottom, 0px)); }
      .split-grid { grid-template-columns: 1fr; gap: 16px; }
      .desktop-inspector { display: none; }
      .mobile-only { display: inline-flex; }

      .card-header { padding: 16px 16px 14px; }
      .kpi-strip {
        margin: 0 16px 16px;
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .kpi-cell:nth-child(3)::before { display: none; }
      .kpi-cell:nth-child(n+3) { border-top: 1px solid var(--border); }

      .filter-bar {
        padding: 0 16px 16px;
        border-bottom: 1px solid var(--border-soft);
      }

      /* 移动端订阅源切换为单列毛玻璃卡片流，避免横向挤压 */
      .desktop-feeds-table { display: none; }
      .mobile-feed-cards {
        display: flex;
        flex-direction: column;
      }

      .m-feed-card {
        padding: 16px;
        border-bottom: 1px solid var(--border-soft);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .m-feed-card:last-child { border-bottom: none; }
      .m-feed-card.selected {
        background: var(--surface-selected);
        box-shadow: inset 3px 0 0 var(--select);
      }

      .m-feed-top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
      }

      .m-feed-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }

      .m-feed-actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-top: 10px;
        border-top: 1px solid var(--border-soft);
      }

      .btn, .btn-icon { min-height: 38px; }
      .btn-sm { min-height: 34px; padding: 0 12px; }
      .chip { height: 34px; }

      .table-footer { padding: 14px 16px 18px; }

      .drawer {
        top: calc(8px + env(safe-area-inset-top, 0px));
        right: 8px;
        left: 8px;
        bottom: calc(10px + env(safe-area-inset-bottom, 0px));
        width: auto;
        max-width: none;
      }
      .drawer-foot {
        padding-bottom: calc(14px + env(safe-area-inset-bottom, 0px));
      }

      .mobile-inspector-modal.open {
        display: flex;
        position: fixed;
        inset: 0;
        z-index: 65;
        background: var(--raised);
        backdrop-filter: var(--glass-blur);
        -webkit-backdrop-filter: var(--glass-blur);
        flex-direction: column;
        animation: rowFadeIn 200ms var(--ease) both;
      }
      .mobile-inspector-modal .inspector-head {
        padding-top: calc(16px + env(safe-area-inset-top, 0px));
      }
      .mobile-inspector-modal .inspector-foot {
        padding: 12px 16px calc(16px + env(safe-area-inset-bottom, 0px));
      }

      .toast-stack { left: 12px; right: 12px; bottom: calc(16px + env(safe-area-inset-bottom, 0px)); }
      .toast { max-width: 100%; border-radius: var(--radius-md); }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        transition-duration: 0.01ms !important;
        animation-duration: 0.01ms !important;
      }
    }
  </style>
</head>
<body>
  <div class="topbar-wrap">
    <header class="topbar">
      <div class="brand-group">
        <div class="brand">
          <span class="brand-mark" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>
          </span>
          <span>RSS Filter</span>
        </div>
        <nav class="nav-tabs" id="mainNav" style="display:none;" aria-label="视图切换">
          <span class="nav-indicator" id="navIndicator" aria-hidden="true"></span>
          <button class="nav-tab active" data-view="feeds" onclick="switchView('feeds')">订阅源</button>
          <button class="nav-tab" data-view="global" onclick="switchView('global')">拦截记录</button>
        </nav>
      </div>
      <div class="topbar-actions" id="topActions" style="display:none;">
        <button class="btn-icon glass-circle" id="backdropBtn" onclick="toggleBackdrop()" title="切换氛围光晕 / 素色背景" aria-label="切换背景光晕">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
        </button>
        <button class="btn-icon glass-circle" onclick="toggleTheme()" title="切换深浅主题" aria-label="切换深浅主题">
          <svg id="themeIcon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
        </button>
        <button class="btn btn-secondary btn-sm" id="syncAllBtn" onclick="syncBatchNow()">同步</button>
        <button class="btn btn-primary btn-sm" onclick="openEditor()">新增源</button>
        <button class="btn btn-ghost btn-sm" onclick="logout()">退出</button>
      </div>
    </header>
  </div>

  <main id="authView" class="auth-wrap" style="display:none;">
    <section class="glass-card auth-card">
      <h1>连接 RSS 过滤节点</h1>
      <p>输入 ADMIN_TOKEN 以管理订阅源与拦截记录。</p>
      <form onsubmit="event.preventDefault(); saveToken();">
        <div class="input-group">
          <input type="password" id="tokenInput" class="field-input" placeholder="输入 ADMIN_TOKEN" autocomplete="current-password" required />
          <button type="submit" class="btn btn-primary">进入</button>
        </div>
      </form>
    </section>
  </main>

  <main id="appView" class="shell" style="display:none;">
    <!-- 视图一：订阅源 Filterable Table + 检视器 -->
    <section id="viewFeeds">
      <div class="split-grid">
        <section class="glass-card" aria-label="RSS 订阅源列表">
          <div class="card-header">
            <div class="card-title-wrap">
              <h1 class="card-title">RSS 订阅源</h1>
              <div class="info-trigger">
                <button class="info-btn" type="button" onclick="toggleInfo('feedsInfo', event)" aria-label="查看过滤与同步说明">i</button>
                <div class="info-popover" id="feedsInfo">
                  <strong>过滤与同步机制</strong>
                  <ul>
                    <li>Cron 每 15 分钟自动拉取最久未同步的 5 个启用源。</li>
                    <li>先执行本地关键词与正则硬屏蔽，再由 Gemini Decision 语义打分。</li>
                    <li>点击任意源可查看该源被过滤的文章标题与拦截原因。</li>
                  </ul>
                </div>
              </div>
            </div>
            <span class="updated-stamp" id="feedsUpdatedAt">刚刚更新</span>
          </div>

          <!-- 4 格动态 KPI 汇总条（随筛选实时重算） -->
          <div class="kpi-strip" aria-label="当前视图统计">
            <div class="kpi-cell">
              <span class="kpi-label">视图内订阅源</span>
              <span class="kpi-value" id="kpiFeedsVal">0</span>
              <span class="kpi-sub" id="kpiFeedsSub">共 0 个源</span>
              <div class="kpi-bar-track"><div class="kpi-bar-fill" id="kpiFeedsBar"></div></div>
            </div>
            <div class="kpi-cell">
              <span class="kpi-label">已启用源</span>
              <span class="kpi-value" id="kpiEnabledVal">0</span>
              <span class="kpi-sub" id="kpiEnabledSub">0% 启用率</span>
              <div class="kpi-bar-track"><div class="kpi-bar-fill success" id="kpiEnabledBar"></div></div>
            </div>
            <div class="kpi-cell">
              <span class="kpi-label">已保留文章</span>
              <span class="kpi-value" id="kpiKeptVal">0</span>
              <span class="kpi-sub" id="kpiKeptSub">0% 留存率</span>
              <div class="kpi-bar-track"><div class="kpi-bar-fill accent" id="kpiKeptBar"></div></div>
            </div>
            <div class="kpi-cell">
              <span class="kpi-label">已拦截标题</span>
              <span class="kpi-value" id="kpiFilteredVal">0</span>
              <span class="kpi-sub" id="kpiFilteredSub">0% 拦截占比</span>
              <div class="kpi-bar-track"><div class="kpi-bar-fill warn" id="kpiFilteredBar"></div></div>
            </div>
          </div>

          <!-- 搜索框 + 胶囊筛选 Chips -->
          <div class="filter-bar">
            <div class="search-row">
              <div class="search-box">
                <svg class="search-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                <input type="search" id="feedSearch" class="field-input" placeholder="搜索 slug 或源地址..." oninput="onFeedSearchInput(this.value)" />
                <button type="button" class="search-clear" id="feedSearchClear" onclick="clearFeedSearch()" aria-label="清除搜索">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
              </div>
            </div>
            <div class="chips-row" id="feedChips" role="group" aria-label="按状态筛选"></div>
          </div>

          <!-- PC 端可排序表格 -->
          <div class="table-wrap desktop-feeds-table">
            <table class="data-table">
              <thead>
                <tr>
                  <th>
                    <button type="button" class="th-sort" data-sort="slug" onclick="toggleFeedSort('slug')">
                      <span>订阅源</span>
                      <span class="sort-arrow" id="sortIcon-slug"></span>
                    </button>
                  </th>
                  <th>模式</th>
                  <th>
                    <button type="button" class="th-sort" data-sort="filtered" onclick="toggleFeedSort('filtered')">
                      <span>拦截 / 保留</span>
                      <span class="sort-arrow" id="sortIcon-filtered"></span>
                    </button>
                  </th>
                  <th>状态</th>
                  <th>
                    <button type="button" class="th-sort" data-sort="last_fetched_at" onclick="toggleFeedSort('last_fetched_at')">
                      <span>最近同步</span>
                      <span class="sort-arrow" id="sortIcon-last_fetched_at"></span>
                    </button>
                  </th>
                  <th style="text-align:right;">操作</th>
                </tr>
              </thead>
              <tbody id="feedTableBody"></tbody>
            </table>
          </div>

          <!-- 移动端单列毛玻璃卡片流 -->
          <div class="mobile-feed-cards" id="mobileFeedCards"></div>

          <!-- 匹配计数 + 圆形分页器 -->
          <div class="table-footer">
            <span class="table-count" id="feedRangeLabel" role="status">0 个源</span>
            <div class="pagination" id="feedPagination" aria-label="分页导航"></div>
          </div>
        </section>

        <!-- PC 端右侧被过滤标题检视器 -->
        <aside class="glass-card inspector-sticky desktop-inspector" aria-label="被过滤标题检视器">
          <div id="desktopInspectorContent" style="display:flex;flex-direction:column;height:100%;min-height:0;"></div>
        </aside>
      </div>
    </section>

    <!-- 视图二：全局拦截记录 Filterable Table -->
    <section id="viewGlobal" style="display:none;">
      <div class="glass-card">
        <div class="card-header">
          <div class="card-title-wrap">
            <h1 class="card-title">拦截记录总览</h1>
            <div class="info-trigger">
              <button class="info-btn" type="button" onclick="toggleInfo('globalInfo', event)" aria-label="查看拦截记录说明">i</button>
              <div class="info-popover" id="globalInfo">
                <strong>拦截记录保留策略</strong>
                <ul>
                  <li>展示最近 30 天内所有订阅源被拦截的文章标题。</li>
                  <li>支持按源、原因类型、关键词检索，以及按时间或评分排序。</li>
                </ul>
              </div>
            </div>
          </div>
          <span class="updated-stamp" id="globalTotalLabel">0 条记录</span>
        </div>

        <div class="filter-bar">
          <div class="search-row">
            <div class="search-box">
              <svg class="search-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input type="search" id="globalSearch" class="field-input" placeholder="搜索被过滤文章标题..." oninput="onGlobalSearchInput(this.value)" />
              <button type="button" class="search-clear" id="globalSearchClear" onclick="clearGlobalSearch()" aria-label="清除搜索">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
            <select id="globalSlugFilter" class="field-select" style="width:170px;height:40px;" onchange="state.globalPage=1;loadGlobalFiltered()">
              <option value="">全部订阅源</option>
            </select>
          </div>
          <div class="chips-row" id="globalChips" role="group" aria-label="按拦截原因筛选"></div>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>所属源</th>
                <th>被过滤文章标题</th>
                <th>拦截原因</th>
                <th>
                  <button type="button" class="th-sort sorted" data-gsort="filtered_at" onclick="toggleGlobalSort('filtered_at')">
                    <span>拦截时间</span>
                    <span class="sort-arrow" id="gsortIcon-filtered_at"></span>
                  </button>
                </th>
              </tr>
            </thead>
            <tbody id="globalTableBody"></tbody>
          </table>
        </div>

        <div class="table-footer">
          <span class="table-count" id="globalRangeLabel" role="status">0 条记录</span>
          <div class="pagination" id="globalPagination" aria-label="分页导航"></div>
        </div>
      </div>
    </section>
  </main>

  <!-- 移动端被过滤标题全屏玻璃层 -->
  <div class="mobile-inspector-modal" id="mobileInspectorModal" aria-modal="true" role="dialog">
    <div id="mobileInspectorContent" style="display:flex;flex-direction:column;height:100%;"></div>
  </div>

  <!-- 新增/编辑 RSS 源侧滑毛玻璃抽屉 -->
  <div class="drawer-backdrop" id="editorBackdrop" onclick="closeEditor()"></div>
  <aside class="drawer" id="editorDrawer" aria-modal="true" role="dialog" aria-label="配置 RSS 源">
    <div class="drawer-head">
      <h2 id="editorTitle">新增 RSS 源</h2>
      <button class="btn-icon" onclick="closeEditor()" aria-label="关闭">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
      </button>
    </div>
    <div class="drawer-body">
      <div class="form-field">
        <label class="form-label" for="f_slug">路径标识 (slug)</label>
        <input type="text" id="f_slug" class="field-input" placeholder="v2ex" />
      </div>
      <div class="form-field">
        <label class="form-label" for="f_url">原始 RSS 链接</label>
        <input type="text" id="f_url" class="field-input" placeholder="https://www.v2ex.com/index.xml" />
      </div>
      <div class="form-field">
        <label class="form-label" for="f_keywords"><span>屏蔽关键词（每行一个）</span></label>
        <textarea id="f_keywords" class="field-textarea" placeholder="求职&#10;招聘"></textarea>
      </div>
      <div class="form-field">
        <label class="form-label" for="f_regex"><span>屏蔽正则（每行一个，忽略大小写）</span></label>
        <textarea id="f_regex" class="field-textarea" placeholder="推广|AFF&#10;^Ask HN:"></textarea>
      </div>
      <div class="form-field">
        <div class="form-label">
          <span>AI 相关性阈值</span>
          <span class="tabular" id="thresholdReadout" style="color:var(--select-text);font-weight:600;">0.50</span>
        </div>
        <div class="range-row">
          <input type="range" id="f_threshold_range" min="0" max="1" step="0.05" value="0.5" oninput="syncThreshold('range')" />
          <input type="number" id="f_threshold" class="field-input tabular" style="width:84px;" min="0" max="1" step="0.05" value="0.5" oninput="syncThreshold('num')" />
        </div>
      </div>
      <div class="form-field">
        <label class="form-label" for="f_profile">专属兴趣描述（留空使用全局默认）</label>
        <textarea id="f_profile" class="field-textarea" placeholder="输入该源专属的内容偏好与屏蔽方向"></textarea>
      </div>
      <div style="display:flex;gap:20px;align-items:center;padding-top:4px;">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:13px;">
          <input type="checkbox" id="f_ai" checked /> 开启 Gemini AI 过滤
        </label>
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:13px;">
          <input type="checkbox" id="f_enabled" checked /> 启用该源
        </label>
      </div>
    </div>
    <div class="drawer-foot">
      <button class="btn btn-secondary" onclick="closeEditor()">取消</button>
      <button class="btn btn-primary" id="saveFeedBtn" onclick="saveFeed()">保存配置</button>
    </div>
  </aside>

  <div class="toast-stack" id="toastStack"></div>

  <script>
    const state = {
      feeds: [],
      selectedSlug: null,
      statusFilter: 'all',
      feedQuery: '',
      feedSort: { key: 'filtered', dir: 'desc' },
      feedPage: 1,
      feedPageSize: 8,
      inspectorReason: 'all',
      inspectorQuery: '',
      inspectorPage: 1,
      inspectorPageSize: 10,
      inspectorData: null,
      globalItems: [],
      globalTotal: 0,
      globalReason: 'all',
      globalSortDir: 'desc',
      globalPage: 1,
      globalPageSize: 15,
      currentView: 'feeds',
    };

    const getToken = () => localStorage.getItem('rss_admin_token') || '';

    const ICON_SORT_BOTH = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>';
    const ICON_SORT_ASC = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>';
    const ICON_SORT_DESC = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
    const ICON_CHECK = '<svg class="chip-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
    const ICON_SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>';
    const ICON_MOON = '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>';

    function applyTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('rss_admin_theme', theme);
      const icon = document.getElementById('themeIcon');
      if (icon) icon.innerHTML = theme === 'dark' ? ICON_MOON : ICON_SUN;
    }

    function toggleTheme() {
      const curr = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(curr === 'dark' ? 'light' : 'dark');
    }

    function applyBackdrop(mode) {
      document.documentElement.setAttribute('data-backdrop', mode);
      localStorage.setItem('rss_admin_backdrop', mode);
    }

    function toggleBackdrop() {
      const curr = document.documentElement.getAttribute('data-backdrop') || 'dawn';
      const next = curr === 'dawn' ? 'plain' : 'dawn';
      applyBackdrop(next);
      toast(next === 'dawn' ? '已切换至氛围光晕背景' : '已切换至中性素色背景');
    }

    (function initAppearance() {
      const savedTheme = localStorage.getItem('rss_admin_theme');
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
      applyBackdrop(localStorage.getItem('rss_admin_backdrop') || 'dawn');
    })();

    function toast(msg, isError = false) {
      const stack = document.getElementById('toastStack');
      const el = document.createElement('div');
      el.className = 'toast' + (isError ? ' error' : '');
      el.textContent = msg;
      stack.appendChild(el);
      setTimeout(() => { el.remove(); }, 3200);
    }

    function escapeHtml(str) {
      return String(str ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
    }

    function formatTime(sec) {
      if (!sec) return '从未同步';
      const d = new Date(sec * 1000);
      return d.toLocaleString('zh-CN', { hour12: false, month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
    }

    function formatNowStamp() {
      const d = new Date();
      return '更新于 ' + d.toLocaleString('zh-CN', { hour12: false, month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
    }

    function copyText(text, msg = '已复制到剪贴板') {
      navigator.clipboard.writeText(text).then(() => toast(msg)).catch(() => toast('复制失败', true));
    }

    function toggleInfo(id, e) {
      e.stopPropagation();
      const target = document.getElementById(id);
      document.querySelectorAll('.info-popover.open').forEach(el => {
        if (el !== target) el.classList.remove('open');
      });
      if (target) target.classList.toggle('open');
    }
    document.addEventListener('click', () => {
      document.querySelectorAll('.info-popover.open').forEach(el => el.classList.remove('open'));
    });

    function updateNavIndicator() {
      const nav = document.getElementById('mainNav');
      const active = nav ? nav.querySelector('.nav-tab.active') : null;
      const ind = document.getElementById('navIndicator');
      if (!active || !ind) return;
      ind.style.width = active.offsetWidth + 'px';
      ind.style.transform = 'translateX(' + (active.offsetLeft - 3) + 'px)';
    }
    window.addEventListener('resize', updateNavIndicator);

    async function api(path, options = {}) {
      const resp = await fetch(path, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + getToken(),
          ...(options.headers || {}),
        },
      });
      if (resp.status === 401) {
        logout();
        throw new Error('Token 无效或已过期');
      }
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || '请求失败');
      return data;
    }

    function switchView(view) {
      state.currentView = view;
      document.querySelectorAll('#mainNav .nav-tab').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === view);
      });
      requestAnimationFrame(updateNavIndicator);
      document.getElementById('viewFeeds').style.display = view === 'feeds' ? 'block' : 'none';
      document.getElementById('viewGlobal').style.display = view === 'global' ? 'block' : 'none';
      if (view === 'global') loadGlobalFiltered();
    }

    async function loadFeeds(keepSelection = true) {
      try {
        const data = await api('/api/feeds');
        state.feeds = data.feeds || [];
        document.getElementById('authView').style.display = 'none';
        document.getElementById('appView').style.display = 'block';
        document.getElementById('mainNav').style.display = 'inline-flex';
        document.getElementById('topActions').style.display = 'flex';
        document.getElementById('feedsUpdatedAt').textContent = formatNowStamp();
        requestAnimationFrame(updateNavIndicator);

        updateGlobalSlugOptions();

        if (!keepSelection || !state.selectedSlug || !state.feeds.some(f => f.slug === state.selectedSlug)) {
          state.selectedSlug = state.feeds[0]?.slug || null;
        }
        renderFeeds();
        if (state.selectedSlug) {
          await loadFeedFiltered(state.selectedSlug);
        } else {
          renderInspectorEmpty();
        }
      } catch (e) {
        toast(e.message, true);
      }
    }

    function updateGlobalSlugOptions() {
      const sel = document.getElementById('globalSlugFilter');
      const current = sel.value;
      sel.innerHTML = '<option value="">全部订阅源</option>' +
        state.feeds.map(f => '<option value="' + escapeHtml(f.slug) + '">' + escapeHtml(f.slug) + '</option>').join('');
      sel.value = current;
    }

    function onFeedSearchInput(val) {
      state.feedQuery = val;
      state.feedPage = 1;
      document.getElementById('feedSearchClear').classList.toggle('visible', val.trim().length > 0);
      renderFeeds();
    }

    function clearFeedSearch() {
      document.getElementById('feedSearch').value = '';
      onFeedSearchInput('');
    }

    function setStatusFilter(status) {
      state.statusFilter = status;
      state.feedPage = 1;
      renderFeeds();
    }

    function clearFeedFilters() {
      state.statusFilter = 'all';
      document.getElementById('feedSearch').value = '';
      state.feedQuery = '';
      state.feedPage = 1;
      document.getElementById('feedSearchClear').classList.remove('visible');
      renderFeeds();
    }

    function toggleFeedSort(key) {
      if (state.feedSort.key === key) {
        state.feedSort.dir = state.feedSort.dir === 'asc' ? 'desc' : 'asc';
      } else {
        state.feedSort = { key, dir: key === 'slug' ? 'asc' : 'desc' };
      }
      state.feedPage = 1;
      renderFeeds();
    }

    function updateFeedSortIcons() {
      ['slug', 'filtered', 'last_fetched_at'].forEach(k => {
        const iconEl = document.getElementById('sortIcon-' + k);
        const btn = document.querySelector('.th-sort[data-sort="' + k + '"]');
        if (!iconEl || !btn) return;
        const isActive = state.feedSort.key === k;
        btn.classList.toggle('sorted', isActive);
        iconEl.innerHTML = !isActive ? ICON_SORT_BOTH : (state.feedSort.dir === 'asc' ? ICON_SORT_ASC : ICON_SORT_DESC);
      });
    }

    function buildPaginationHtml(page, totalPages, onPageFn, compact = false) {
      if (totalPages <= 1) return '';
      const pages = [];
      const sibling = compact ? 0 : 1;
      for (let p = 1; p <= totalPages; p++) {
        if (p === 1 || p === totalPages || (p >= page - sibling && p <= page + sibling)) {
          pages.push(p);
        } else if (pages[pages.length - 1] !== '...') {
          pages.push('...');
        }
      }
      const btns = [];
      btns.push('<button type="button" class="page-btn nav" ' + (page <= 1 ? 'disabled' : '') + ' onclick="' + onPageFn + '(' + (page - 1) + ')" aria-label="上一页"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg></button>');
      for (const p of pages) {
        if (p === '...') {
          btns.push('<span class="page-ellipsis" aria-hidden="true">…</span>');
        } else {
          btns.push('<button type="button" class="page-btn ' + (p === page ? 'active' : '') + '" onclick="' + onPageFn + '(' + p + ')">' + p + '</button>');
        }
      }
      btns.push('<button type="button" class="page-btn nav" ' + (page >= totalPages ? 'disabled' : '') + ' onclick="' + onPageFn + '(' + (page + 1) + ')" aria-label="下一页"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></button>');
      return btns.join('');
    }

    function goFeedPage(p) {
      state.feedPage = p;
      renderFeeds();
    }

    function updateKpiStrip(viewFeeds) {
      const totalAll = state.feeds.length;
      const inView = viewFeeds.length;
      const enabled = viewFeeds.filter(f => f.enabled === 1).length;
      const kept = viewFeeds.reduce((acc, f) => acc + (f.kept_count || 0), 0);
      const filtered = viewFeeds.reduce((acc, f) => acc + (f.filtered_count || 0), 0);
      const totalArticles = kept + filtered;

      const viewPct = totalAll ? Math.round((inView / totalAll) * 100) : 0;
      const enabledPct = inView ? Math.round((enabled / inView) * 100) : 0;
      const keptPct = totalArticles ? Math.round((kept / totalArticles) * 100) : 0;
      const filteredPct = totalArticles ? Math.round((filtered / totalArticles) * 100) : 0;

      document.getElementById('kpiFeedsVal').textContent = String(inView);
      document.getElementById('kpiFeedsSub').textContent = '共 ' + totalAll + ' 个订阅源';
      document.getElementById('kpiFeedsBar').style.width = viewPct + '%';

      document.getElementById('kpiEnabledVal').textContent = String(enabled);
      document.getElementById('kpiEnabledSub').textContent = enabledPct + '% 启用中';
      document.getElementById('kpiEnabledBar').style.width = enabledPct + '%';

      document.getElementById('kpiKeptVal').textContent = kept.toLocaleString();
      document.getElementById('kpiKeptSub').textContent = keptPct + '% 留存占比';
      document.getElementById('kpiKeptBar').style.width = keptPct + '%';

      document.getElementById('kpiFilteredVal').textContent = filtered.toLocaleString();
      const filteredSubEl = document.getElementById('kpiFilteredSub');
      filteredSubEl.textContent = filtered > 0 ? filteredPct + '% 已过滤拦截' : '暂无拦截记录';
      filteredSubEl.classList.toggle('warn', filtered > 0);
      document.getElementById('kpiFilteredBar').style.width = filteredPct + '%';
    }

    function renderFeedChips() {
      const q = state.feedQuery.trim().toLowerCase();
      const base = q
        ? state.feeds.filter(f => f.slug.toLowerCase().includes(q) || f.url.toLowerCase().includes(q))
        : state.feeds;

      const counts = {
        all: base.length,
        enabled: base.filter(f => f.enabled === 1).length,
        disabled: base.filter(f => f.enabled !== 1).length,
        ai: base.filter(f => f.ai_filter === 1).length,
      };

      const defs = [
        { id: 'all', label: '全部', count: counts.all },
        { id: 'enabled', label: '已启用', count: counts.enabled },
        { id: 'disabled', label: '已停用', count: counts.disabled },
        { id: 'ai', label: 'AI 过滤', count: counts.ai },
      ];

      const hasActiveFilter = state.statusFilter !== 'all' || q.length > 0;
      const html = defs.map(d => {
        const active = state.statusFilter === d.id;
        const showCheck = active && d.id !== 'all';
        return '<button type="button" class="chip ' + (active ? 'active' : '') + (showCheck ? ' show-check' : '') + '" onclick="setStatusFilter(\\'' + d.id + '\\')">' +
          ICON_CHECK +
          '<span>' + d.label + '</span>' +
          '<span class="chip-count">' + d.count + '</span>' +
        '</button>';
      }).join('') + (hasActiveFilter ? '<button type="button" class="chip-clear-btn" onclick="clearFeedFilters()">清除筛选</button>' : '');

      document.getElementById('feedChips').innerHTML = html;
    }

    function renderFeeds() {
      renderFeedChips();
      updateFeedSortIcons();

      const q = state.feedQuery.trim().toLowerCase();
      let filtered = state.feeds.filter(f => {
        if (state.statusFilter === 'enabled' && f.enabled !== 1) return false;
        if (state.statusFilter === 'disabled' && f.enabled === 1) return false;
        if (state.statusFilter === 'ai' && f.ai_filter !== 1) return false;
        if (q && !f.slug.toLowerCase().includes(q) && !f.url.toLowerCase().includes(q)) return false;
        return true;
      });

      const { key, dir } = state.feedSort;
      const mul = dir === 'asc' ? 1 : -1;
      filtered.sort((a, b) => {
        if (key === 'slug') return a.slug.localeCompare(b.slug) * mul;
        if (key === 'filtered') return ((a.filtered_count || 0) - (b.filtered_count || 0)) * mul;
        if (key === 'last_fetched_at') return ((a.last_fetched_at || 0) - (b.last_fetched_at || 0)) * mul;
        return 0;
      });

      updateKpiStrip(filtered);

      const total = filtered.length;
      const totalPages = Math.max(1, Math.ceil(total / state.feedPageSize));
      if (state.feedPage > totalPages) state.feedPage = totalPages;
      const startIdx = (state.feedPage - 1) * state.feedPageSize;
      const pageItems = filtered.slice(startIdx, startIdx + state.feedPageSize);

      document.getElementById('feedRangeLabel').textContent = total
        ? (startIdx + 1) + '–' + (startIdx + pageItems.length) + ' / 共 ' + total + ' 个源'
        : '0 个匹配源';
      document.getElementById('feedPagination').innerHTML = buildPaginationHtml(state.feedPage, totalPages, 'goFeedPage');

      const tbody = document.getElementById('feedTableBody');
      const mobileCards = document.getElementById('mobileFeedCards');

      if (!pageItems.length) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">暂无匹配的 RSS 订阅源</td></tr>';
        mobileCards.innerHTML = '<div class="empty-state">暂无匹配的 RSS 订阅源</div>';
        return;
      }

      tbody.innerHTML = pageItems.map(f => {
        const isSel = f.slug === state.selectedSlug;
        const safeSlug = escapeHtml(f.slug);
        const subUrl = location.origin + '/' + encodeURIComponent(f.slug);
        const kept = f.kept_count || 0;
        const blk = f.filtered_count || 0;
        const sum = kept + blk;
        const blkPct = sum ? Math.round((blk / sum) * 100) : 0;
        const modeBadge = f.ai_filter
          ? '<span class="soft-badge ai">AI ' + Number(f.threshold ?? 0.5).toFixed(2) + '</span>'
          : '<span class="soft-badge">本地规则</span>';
        const statusHtml = f.enabled
          ? '<span class="status-dot-label"><span class="status-dot active"></span>已启用</span>'
          : '<span class="status-dot-label"><span class="status-dot disabled"></span>已停用</span>';

        return '<tr class="clickable ' + (isSel ? 'selected' : '') + '" onclick="selectFeed(\\'' + safeSlug + '\\')">' +
          '<td>' +
            '<div class="feed-cell-name">' + safeSlug + '</div>' +
            '<div class="feed-cell-url" title="' + escapeHtml(f.url) + '">' + escapeHtml(f.url) + '</div>' +
          '</td>' +
          '<td>' + modeBadge + '</td>' +
          '<td>' +
            '<div class="ratio-cell" title="拦截 ' + blk + ' / 保留 ' + kept + '">' +
              '<div class="ratio-track"><div class="ratio-fill ' + (blkPct >= 50 ? 'high-block' : '') + '" style="width:' + blkPct + '%;"></div></div>' +
              '<span class="ratio-num"><strong>' + blk + '</strong>/' + (sum || 0) + '</span>' +
            '</div>' +
          '</td>' +
          '<td>' + statusHtml + '</td>' +
          '<td class="time-cell">' + formatTime(f.last_fetched_at) + '</td>' +
          '<td style="text-align:right;" onclick="event.stopPropagation()">' +
            '<div class="row-actions">' +
              '<label class="switch" title="启用或停用"><input type="checkbox" ' + (f.enabled ? 'checked' : '') + ' onchange="toggleFeed(\\'' + safeSlug + '\\', this.checked)" /><span class="slider"></span></label>' +
              '<button class="btn-icon" onclick="syncSingleFeed(\\'' + safeSlug + '\\', this)" title="立即同步" aria-label="立即同步">' +
                '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>' +
              '</button>' +
              '<button class="btn-icon" onclick="copyText(\\'' + subUrl + '\\', \\'已复制 /' + safeSlug + ' 订阅链接\\')" title="复制订阅链接" aria-label="复制订阅链接">' +
                '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>' +
              '</button>' +
              '<button class="btn-icon" onclick="openEditor(\\'' + safeSlug + '\\')" title="编辑" aria-label="编辑">' +
                '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>' +
              '</button>' +
              '<button class="btn-icon" style="color:var(--danger);" onclick="deleteFeed(\\'' + safeSlug + '\\')" title="删除" aria-label="删除">' +
                '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>' +
              '</button>' +
            '</div>' +
          '</td>' +
        '</tr>';
      }).join('');

      mobileCards.innerHTML = pageItems.map(f => {
        const isSel = f.slug === state.selectedSlug;
        const safeSlug = escapeHtml(f.slug);
        const subUrl = location.origin + '/' + encodeURIComponent(f.slug);
        const kept = f.kept_count || 0;
        const blk = f.filtered_count || 0;
        const sum = kept + blk;
        const blkPct = sum ? Math.round((blk / sum) * 100) : 0;
        const modeBadge = f.ai_filter
          ? '<span class="soft-badge ai">AI ' + Number(f.threshold ?? 0.5).toFixed(2) + '</span>'
          : '<span class="soft-badge">本地规则</span>';

        return '<div class="m-feed-card ' + (isSel ? 'selected' : '') + '" onclick="selectFeed(\\'' + safeSlug + '\\', true)">' +
          '<div class="m-feed-top">' +
            '<div style="min-width:0;">' +
              '<div class="feed-cell-name">' +
                '<span class="status-dot ' + (f.enabled ? 'active' : 'disabled') + '"></span>' +
                '<span>' + safeSlug + '</span>' +
              '</div>' +
              '<div class="feed-cell-url" style="max-width:none;">' + escapeHtml(f.url) + '</div>' +
            '</div>' +
            modeBadge +
          '</div>' +
          '<div class="m-feed-meta">' +
            '<div class="ratio-cell">' +
              '<div class="ratio-track"><div class="ratio-fill ' + (blkPct >= 50 ? 'high-block' : '') + '" style="width:' + blkPct + '%;"></div></div>' +
              '<span class="ratio-num">拦截 <strong>' + blk + '</strong> / 保留 ' + kept + '</span>' +
            '</div>' +
            '<span class="time-cell">' + formatTime(f.last_fetched_at) + '</span>' +
          '</div>' +
          '<div class="m-feed-actions" onclick="event.stopPropagation()">' +
            '<button class="btn btn-secondary btn-sm" onclick="selectFeed(\\'' + safeSlug + '\\', true)">查看拦截 (' + blk + ')</button>' +
            '<div class="row-actions">' +
              '<label class="switch"><input type="checkbox" ' + (f.enabled ? 'checked' : '') + ' onchange="toggleFeed(\\'' + safeSlug + '\\', this.checked)" /><span class="slider"></span></label>' +
              '<button class="btn-icon" onclick="syncSingleFeed(\\'' + safeSlug + '\\', this)" aria-label="同步"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg></button>' +
              '<button class="btn-icon" onclick="copyText(\\'' + subUrl + '\\', \\'已复制 /' + safeSlug + ' 订阅链接\\')" aria-label="复制"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg></button>' +
              '<button class="btn-icon" onclick="openEditor(\\'' + safeSlug + '\\')" aria-label="编辑"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    async function selectFeed(slug, openMobileSheet = false) {
      state.selectedSlug = slug;
      state.inspectorReason = 'all';
      state.inspectorQuery = '';
      state.inspectorPage = 1;
      renderFeeds();
      await loadFeedFiltered(slug);
      if (openMobileSheet || window.innerWidth <= 980) {
        document.getElementById('mobileInspectorModal').classList.add('open');
      }
    }

    function closeMobileInspector() {
      document.getElementById('mobileInspectorModal').classList.remove('open');
    }

    async function loadFeedFiltered(slug) {
      try {
        const params = new URLSearchParams();
        if (state.inspectorReason !== 'all') params.set('reason', state.inspectorReason);
        if (state.inspectorQuery) params.set('q', state.inspectorQuery);
        params.set('page', String(state.inspectorPage));
        params.set('pageSize', String(state.inspectorPageSize));
        const data = await api('/api/feeds/' + encodeURIComponent(slug) + '/filtered?' + params.toString());
        const total = Number(data.total ?? (data.items || []).length);
        const totalPages = Math.max(1, Math.ceil(total / state.inspectorPageSize));
        if (state.inspectorPage > totalPages) {
          state.inspectorPage = totalPages;
          return loadFeedFiltered(slug);
        }
        state.inspectorData = data;
        renderInspector();
      } catch (e) {
        toast('加载拦截记录失败：' + e.message, true);
      }
    }

    function goInspectorPage(p) {
      state.inspectorPage = Math.max(1, p);
      if (state.selectedSlug) loadFeedFiltered(state.selectedSlug);
    }

    function renderInspectorEmpty() {
      const html = '<div class="empty-state">在左侧选择一个订阅源，查看该源被拦截的文章标题。</div>';
      document.getElementById('desktopInspectorContent').innerHTML = html;
      document.getElementById('mobileInspectorContent').innerHTML = html;
    }

    function setInspectorReason(reason) {
      state.inspectorReason = reason;
      state.inspectorPage = 1;
      if (state.selectedSlug) loadFeedFiltered(state.selectedSlug);
    }

    let inspectorTimer;
    function onInspectorSearch(val) {
      state.inspectorQuery = val.trim();
      state.inspectorPage = 1;
      clearTimeout(inspectorTimer);
      inspectorTimer = setTimeout(() => {
        if (state.selectedSlug) loadFeedFiltered(state.selectedSlug);
      }, 220);
    }

    function formatReasonHtml(item) {
      if (item.reason === 'keyword') {
        return '<span class="reason-text"><span class="status-dot keyword"></span>关键词：' + escapeHtml(item.matched_rule || '') + '</span>';
      }
      if (item.reason === 'regex') {
        return '<span class="reason-text"><span class="status-dot regex"></span>正则：' + escapeHtml(item.matched_rule || '') + '</span>';
      }
      const score = typeof item.score === 'number' ? item.score : 0;
      const pct = Math.max(0, Math.min(100, Math.round(score * 100)));
      return '<span class="reason-text">' +
        '<span class="status-dot ai"></span>' +
        '<span>AI ' + score.toFixed(2) + '</span>' +
        '<span class="score-track"><span class="score-fill" style="width:' + pct + '%;"></span></span>' +
      '</span>';
    }

    function buildInspectorHtml(isMobile) {
      const data = state.inspectorData;
      if (!data) return '<div class="empty-state">加载中...</div>';
      const safeSlug = escapeHtml(data.slug);
      const counts = data.counts || { all: 0, ai: 0, keyword: 0, regex: 0 };
      const items = data.items || [];

      const chipDefs = [
        { id: 'all', label: '全部', count: counts.all },
        { id: 'ai', label: 'AI', count: counts.ai },
        { id: 'keyword', label: '关键词', count: counts.keyword },
        { id: 'regex', label: '正则', count: counts.regex },
      ];

      const chipsHtml = chipDefs.map(c => {
        const active = state.inspectorReason === c.id;
        return '<button type="button" class="chip ' + (active ? 'active' : '') + '" onclick="setInspectorReason(\\'' + c.id + '\\')">' +
          '<span>' + c.label + '</span>' +
          '<span class="chip-count">' + c.count + '</span>' +
        '</button>';
      }).join('');

      const itemsHtml = items.length ? items.map(item =>
        '<div class="filtered-item">' +
          '<div class="filtered-title">' +
            (item.link
              ? '<a href="' + escapeHtml(item.link) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(item.title) + ' ↗</a>'
              : escapeHtml(item.title)) +
          '</div>' +
          '<div class="filtered-detail">' +
            formatReasonHtml(item) +
            '<span>' + formatTime(item.filtered_at) + '</span>' +
          '</div>' +
        '</div>'
      ).join('') : '<div class="empty-state">当前条件下暂无被拦截标题</div>';

      const total = Number(data.total ?? items.length);
      const page = Number(data.page || state.inspectorPage || 1);
      const pageSize = Number(data.pageSize || state.inspectorPageSize || 10);
      const totalPages = Math.max(1, Math.ceil(total / pageSize));
      const startIdx = (page - 1) * pageSize;
      const rangeText = total
        ? (startIdx + 1) + '–' + (startIdx + items.length) + ' / 共 ' + total + ' 条'
        : '共 0 条拦截';
      const pagerHtml = buildPaginationHtml(page, totalPages, 'goInspectorPage', true);

      return '<div class="inspector-head">' +
          '<div class="card-title-wrap">' +
            (isMobile ? '<button class="btn btn-secondary btn-sm" onclick="closeMobileInspector()">返回</button>' : '') +
            '<h2 class="card-title" style="font-size:16px;">' + safeSlug + '</h2>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:6px;">' +
            (counts.all > 0 ? '<button class="btn btn-ghost btn-sm" style="color:var(--danger);padding:0 10px;" onclick="clearFeedFiltered(\\'' + safeSlug + '\\')">清空</button>' : '') +
            '<button class="btn btn-secondary btn-sm" onclick="syncSingleFeed(\\'' + safeSlug + '\\', this)">同步此源</button>' +
          '</div>' +
        '</div>' +
        '<div class="inspector-subbar">' +
          '<div class="inspector-chips">' + chipsHtml + '</div>' +
          '<div class="search-box" style="min-width:0;">' +
            '<svg class="search-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>' +
            '<input type="search" class="field-input" style="height:36px;" placeholder="检索拦截标题..." value="' + escapeHtml(state.inspectorQuery) + '" oninput="onInspectorSearch(this.value)" />' +
          '</div>' +
        '</div>' +
        '<div class="inspector-list">' + itemsHtml + '</div>' +
        '<div class="inspector-foot">' +
          '<span class="tabular">' + rangeText + '</span>' +
          (pagerHtml ? '<div class="pagination pagination-sm" aria-label="拦截记录分页">' + pagerHtml + '</div>' : '') +
        '</div>';
    }

    function renderInspector() {
      document.getElementById('desktopInspectorContent').innerHTML = buildInspectorHtml(false);
      document.getElementById('mobileInspectorContent').innerHTML = buildInspectorHtml(true);
    }

    async function clearFeedFiltered(slug) {
      try {
        await api('/api/feeds/' + encodeURIComponent(slug) + '/filtered', { method: 'DELETE' });
        toast('已清空 ' + slug + ' 的拦截记录');
        await loadFeeds(true);
      } catch (e) {
        toast(e.message, true);
      }
    }

    async function toggleFeed(slug, enabled) {
      try {
        await api('/api/feeds/' + encodeURIComponent(slug) + '/toggle', {
          method: 'POST',
          body: JSON.stringify({ enabled }),
        });
        toast(slug + (enabled ? ' 已启用' : ' 已停用'));
        await loadFeeds(true);
      } catch (e) {
        toast(e.message, true);
        await loadFeeds(true);
      }
    }

    async function syncSingleFeed(slug, btnEl) {
      if (btnEl) btnEl.disabled = true;
      try {
        const res = await api('/api/feeds/' + encodeURIComponent(slug) + '/sync', { method: 'POST' });
        toast(slug + ' 同步完成：保留 ' + res.keptCount + ' 篇，拦截 ' + res.filteredCount + ' 篇');
        await loadFeeds(true);
      } catch (e) {
        toast('同步失败：' + e.message, true);
      } finally {
        if (btnEl) btnEl.disabled = false;
      }
    }

    async function syncBatchNow() {
      const btn = document.getElementById('syncAllBtn');
      btn.disabled = true;
      btn.textContent = '同步中...';
      try {
        const res = await api('/api/sync', { method: 'POST' });
        toast('同步完成：处理 ' + res.synced + ' 个源，保留 ' + res.itemsSaved + ' 篇，拦截 ' + (res.itemsFiltered || 0) + ' 篇');
        await loadFeeds(true);
      } catch (e) {
        toast('同步失败：' + e.message, true);
      } finally {
        btn.disabled = false;
        btn.textContent = '同步一批';
      }
    }

    /* ======================== 全局拦截记录总览 ======================== */
    function setGlobalReason(reason) {
      state.globalReason = reason;
      state.globalPage = 1;
      loadGlobalFiltered();
    }

    let globalTimer;
    function onGlobalSearchInput(val) {
      document.getElementById('globalSearchClear').classList.toggle('visible', val.trim().length > 0);
      state.globalPage = 1;
      clearTimeout(globalTimer);
      globalTimer = setTimeout(loadGlobalFiltered, 220);
    }

    function clearGlobalSearch() {
      document.getElementById('globalSearch').value = '';
      onGlobalSearchInput('');
    }

    function clearGlobalFilters() {
      state.globalReason = 'all';
      document.getElementById('globalSlugFilter').value = '';
      document.getElementById('globalSearch').value = '';
      document.getElementById('globalSearchClear').classList.remove('visible');
      state.globalPage = 1;
      loadGlobalFiltered();
    }

    function toggleGlobalSort() {
      state.globalSortDir = state.globalSortDir === 'desc' ? 'asc' : 'desc';
      state.globalPage = 1;
      loadGlobalFiltered();
    }

    function goGlobalPage(p) {
      state.globalPage = Math.max(1, p);
      loadGlobalFiltered();
    }

    function renderGlobalChips() {
      const slug = document.getElementById('globalSlugFilter').value;
      const q = (document.getElementById('globalSearch').value || '').trim();
      const hasActive = state.globalReason !== 'all' || !!slug || q.length > 0;
      const defs = [
        { id: 'all', label: '全部' },
        { id: 'ai', label: 'AI 评分' },
        { id: 'keyword', label: '关键词' },
        { id: 'regex', label: '正则' },
      ];
      document.getElementById('globalChips').innerHTML = defs.map(d => {
        const active = state.globalReason === d.id;
        const showCheck = active && d.id !== 'all';
        return '<button type="button" class="chip ' + (active ? 'active' : '') + (showCheck ? ' show-check' : '') + '" onclick="setGlobalReason(\\'' + d.id + '\\')">' +
          ICON_CHECK + '<span>' + d.label + '</span>' +
        '</button>';
      }).join('') + (hasActive ? '<button type="button" class="chip-clear-btn" onclick="clearGlobalFilters()">清除筛选</button>' : '');
    }

    async function loadGlobalFiltered() {
      try {
        const params = new URLSearchParams();
        const slug = document.getElementById('globalSlugFilter').value;
        const q = (document.getElementById('globalSearch').value || '').trim();
        if (slug) params.set('slug', slug);
        if (state.globalReason !== 'all') params.set('reason', state.globalReason);
        if (q) params.set('q', q);
        params.set('sort', state.globalSortDir);
        params.set('page', String(state.globalPage));
        params.set('pageSize', String(state.globalPageSize));

        const data = await api('/api/filtered?' + params.toString());
        state.globalItems = data.items || [];
        state.globalTotal = Number(data.total ?? state.globalItems.length);
        const totalPages = Math.max(1, Math.ceil(state.globalTotal / state.globalPageSize));
        if (state.globalPage > totalPages) {
          state.globalPage = totalPages;
          return loadGlobalFiltered();
        }
        document.getElementById('globalTotalLabel').textContent = state.globalTotal.toLocaleString() + ' 条记录';
        renderGlobalChips();
        renderGlobalTable();
      } catch (e) {
        toast('加载总览失败：' + e.message, true);
      }
    }

    function renderGlobalTable() {
      const gIcon = document.getElementById('gsortIcon-filtered_at');
      if (gIcon) gIcon.innerHTML = state.globalSortDir === 'asc' ? ICON_SORT_ASC : ICON_SORT_DESC;

      const total = state.globalTotal;
      const totalPages = Math.max(1, Math.ceil(total / state.globalPageSize));
      const startIdx = (state.globalPage - 1) * state.globalPageSize;
      const pageItems = state.globalItems;

      document.getElementById('globalRangeLabel').textContent = total
        ? (startIdx + 1) + '–' + (startIdx + pageItems.length) + ' / 共 ' + total.toLocaleString() + ' 条记录'
        : '0 条匹配记录';
      document.getElementById('globalPagination').innerHTML = buildPaginationHtml(state.globalPage, totalPages, 'goGlobalPage');

      const tbody = document.getElementById('globalTableBody');
      if (!pageItems.length) {
        tbody.innerHTML = '<tr><td colspan="4" class="empty-state">暂无匹配的拦截记录</td></tr>';
        return;
      }

      tbody.innerHTML = pageItems.map(item =>
        '<tr>' +
          '<td><span class="soft-badge">' + escapeHtml(item.feed_slug) + '</span></td>' +
          '<td style="max-width:520px;word-break:break-word;font-weight:500;">' +
            (item.link
              ? '<a href="' + escapeHtml(item.link) + '" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:none;">' + escapeHtml(item.title) + ' ↗</a>'
              : escapeHtml(item.title)) +
          '</td>' +
          '<td>' + formatReasonHtml(item) + '</td>' +
          '<td class="time-cell">' + formatTime(item.filtered_at) + '</td>' +
        '</tr>'
      ).join('');
    }

    /* ======================== 侧滑编辑器 ======================== */
    function syncThreshold(source) {
      const range = document.getElementById('f_threshold_range');
      const num = document.getElementById('f_threshold');
      const val = source === 'range' ? range.value : num.value;
      range.value = val;
      num.value = val;
      document.getElementById('thresholdReadout').textContent = Number(val || 0).toFixed(2);
    }

    function openEditor(slug = null) {
      const toLines = (jsonStr) => { try { return JSON.parse(jsonStr || '[]').join('\\n'); } catch { return ''; } };
      if (slug) {
        const f = state.feeds.find(x => x.slug === slug);
        if (!f) return;
        document.getElementById('editorTitle').textContent = '编辑源：' + f.slug;
        document.getElementById('f_slug').value = f.slug;
        document.getElementById('f_slug').disabled = true;
        document.getElementById('f_url').value = f.url;
        document.getElementById('f_keywords').value = toLines(f.block_keywords);
        document.getElementById('f_regex').value = toLines(f.block_regex);
        document.getElementById('f_threshold').value = f.threshold ?? 0.5;
        document.getElementById('f_threshold_range').value = f.threshold ?? 0.5;
        document.getElementById('thresholdReadout').textContent = Number(f.threshold ?? 0.5).toFixed(2);
        document.getElementById('f_profile').value = f.interest_profile || '';
        document.getElementById('f_ai').checked = f.ai_filter === 1;
        document.getElementById('f_enabled').checked = f.enabled === 1;
      } else {
        document.getElementById('editorTitle').textContent = '新增 RSS 源';
        document.getElementById('f_slug').disabled = false;
        ['f_slug', 'f_url', 'f_keywords', 'f_regex', 'f_profile'].forEach(id => document.getElementById(id).value = '');
        document.getElementById('f_threshold').value = '0.5';
        document.getElementById('f_threshold_range').value = '0.5';
        document.getElementById('thresholdReadout').textContent = '0.50';
        document.getElementById('f_ai').checked = true;
        document.getElementById('f_enabled').checked = true;
      }
      document.getElementById('editorBackdrop').classList.add('open');
      document.getElementById('editorDrawer').classList.add('open');
    }

    function closeEditor() {
      document.getElementById('editorBackdrop').classList.remove('open');
      document.getElementById('editorDrawer').classList.remove('open');
    }

    async function saveFeed() {
      const splitLines = (val) => val.split('\\n').map(s => s.trim()).filter(Boolean);
      const btn = document.getElementById('saveFeedBtn');
      btn.disabled = true;
      const payload = {
        slug: document.getElementById('f_slug').value,
        url: document.getElementById('f_url').value,
        block_keywords: splitLines(document.getElementById('f_keywords').value),
        block_regex: splitLines(document.getElementById('f_regex').value),
        threshold: parseFloat(document.getElementById('f_threshold').value),
        interest_profile: document.getElementById('f_profile').value,
        ai_filter: document.getElementById('f_ai').checked,
        enabled: document.getElementById('f_enabled').checked,
      };
      try {
        await api('/api/feeds', { method: 'POST', body: JSON.stringify(payload) });
        toast('配置已保存并清理缓存');
        closeEditor();
        state.selectedSlug = payload.slug.trim().toLowerCase();
        await loadFeeds(true);
      } catch (e) {
        toast(e.message, true);
      } finally {
        btn.disabled = false;
      }
    }

    async function deleteFeed(slug) {
      if (!confirm('确定删除订阅源 ' + slug + ' 及其所有缓存与拦截记录吗？')) return;
      try {
        await api('/api/feeds/' + encodeURIComponent(slug), { method: 'DELETE' });
        toast('已删除 ' + slug);
        if (state.selectedSlug === slug) state.selectedSlug = null;
        await loadFeeds(false);
      } catch (e) {
        toast(e.message, true);
      }
    }

    function saveToken() {
      const val = document.getElementById('tokenInput').value.trim();
      if (!val) return;
      localStorage.setItem('rss_admin_token', val);
      loadFeeds(false);
    }

    function logout() {
      localStorage.removeItem('rss_admin_token');
      document.getElementById('appView').style.display = 'none';
      document.getElementById('mainNav').style.display = 'none';
      document.getElementById('topActions').style.display = 'none';
      document.getElementById('authView').style.display = 'grid';
    }

    if (getToken()) { loadFeeds(false); } else { logout(); }
  </script>
</body>
</html>`;
