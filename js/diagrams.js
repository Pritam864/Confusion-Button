// Confusion Button — Interactive System Architecture & Hardware Block Diagrams

(function () {
  const ACCENT_MAP = {
    emerald: {
      ring: 'border-emerald-400 ring-4 ring-emerald-100 bg-emerald-50/70',
      badge: 'bg-emerald-100 text-emerald-700',
      icon: 'bg-emerald-600 text-white'
    },
    indigo: {
      ring: 'border-indigo-400 ring-4 ring-indigo-100 bg-indigo-50/70',
      badge: 'bg-indigo-100 text-indigo-700',
      icon: 'bg-indigo-600 text-white'
    },
    sky: {
      ring: 'border-sky-400 ring-4 ring-sky-100 bg-sky-50/70',
      badge: 'bg-sky-100 text-sky-700',
      icon: 'bg-sky-600 text-white'
    },
    amber: {
      ring: 'border-amber-400 ring-4 ring-amber-100 bg-amber-50/70',
      badge: 'bg-amber-100 text-amber-700',
      icon: 'bg-amber-500 text-white'
    },
    rose: {
      ring: 'border-rose-400 ring-4 ring-rose-100 bg-rose-50/70',
      badge: 'bg-rose-100 text-rose-700',
      icon: 'bg-rose-600 text-white'
    }
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function getIconSvg(name) {
    const cls = 'w-5 h-5';
    switch (name) {
      case 'touch':
        return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8l-1.3-1.3a1.8 1.8 0 0 0-2.5 2.5l4.4 4.4A4 4 0 0 0 9.4 21H15a5 5 0 0 0 5-5v-3a2 2 0 0 0-2-2Z" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      case 'database':
        return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>`;
      case 'chart':
        return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18" stroke-linecap="round"/><path d="m7 15 4-4 3 3 5-6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      case 'buttons':
        return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="12" r="2.5"/><circle cx="12" cy="12" r="2.5"/><circle cx="18" cy="12" r="2.5"/></svg>`;
      case 'chip':
        return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3"/></svg>`;
      case 'wifi':
        return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" stroke-linecap="round"/></svg>`;
      case 'server':
        return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h.01M6 17.5h.01" stroke-linecap="round"/></svg>`;
      default:
        return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/></svg>`;
    }
  }

  function renderArrow(active) {
    return `
      <div class="hidden md:flex items-center justify-center shrink-0 px-1">
        <svg class="w-9 h-6" viewBox="0 0 36 24" fill="none">
          <line x1="2" y1="12" x2="28" y2="12" stroke="${active ? '#4f46e5' : '#cbd5e1'}" stroke-width="2.2" class="${active ? 'diagram-edge-active' : ''}" />
          <path d="M25 6.5 31.5 12 25 17.5" stroke="${active ? '#4f46e5' : '#cbd5e1'}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
      <div class="flex md:hidden items-center justify-center py-1">
        <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none">
          <line x1="12" y1="2" x2="12" y2="18" stroke="${active ? '#4f46e5' : '#cbd5e1'}" stroke-width="2" />
          <path d="m7 14 5 5 5-5" stroke="${active ? '#4f46e5' : '#cbd5e1'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    `;
  }

  function renderFlowDiagram(selectedId) {
    const nodes = window.CB_DATA.flowDiagramNodes;
    const selected = nodes.find((n) => n.id === selectedId) || nodes[0];
    const selectedAccent = ACCENT_MAP[selected.accent] || ACCENT_MAP.indigo;

    const nodesHtml = nodes.map((node, idx) => {
      const isActive = node.id === selected.id;
      const accent = ACCENT_MAP[node.accent] || ACCENT_MAP.indigo;
      return `
        <button type="button" data-action="select-flow-node" data-id="${node.id}" id="diag-node-${node.id}"
          class="diagram-node flex-1 text-left rounded-2xl border p-4 transition-all cursor-pointer ${
            isActive ? accent.ring : 'border-slate-200 bg-white hover:border-slate-300 shadow-sm'
          }">
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl ${isActive ? accent.icon : 'bg-slate-100 text-slate-600'}">
              ${getIconSvg(node.icon)}
            </span>
            <span class="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${isActive ? accent.badge : 'bg-slate-100 text-slate-500'}">
              Step ${idx + 1}
            </span>
          </div>
          <h4 class="text-sm font-bold text-slate-900">${node.title}</h4>
          <p class="text-xs text-slate-500 mt-0.5">${node.subtitle}</p>
        </button>
        ${idx < nodes.length - 1 ? renderArrow(true) : ''}
      `;
    }).join('');

    return `
      <div class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Interactive Software Flow</span>
            <h3 class="text-lg font-bold text-slate-900">Student Click → Database Log → Dashboard Render</h3>
          </div>
          <button type="button" data-action="animate-flow"
            class="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-2 text-xs font-semibold shadow-sm transition-colors">
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            Simulate Data Flow
          </button>
        </div>

        <div class="flex flex-col md:flex-row items-stretch md:items-center gap-2">
          ${nodesHtml}
        </div>

        <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
          <div class="lg:col-span-6 space-y-2.5">
            <div class="flex items-center gap-2">
              <span class="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${selectedAccent.badge}">Selected Stage</span>
              <span class="text-sm font-bold text-slate-900">${selected.title}</span>
            </div>
            <p class="text-sm text-slate-600 leading-relaxed">${selected.summary}</p>
            <div class="grid grid-cols-2 gap-2 pt-1">
              ${selected.meta.map((m) => `
                <div class="rounded-lg border border-slate-200 bg-white px-3 py-2">
                  <div class="text-[10px] font-semibold uppercase tracking-wide text-slate-400">${m.label}</div>
                  <div class="text-xs font-semibold text-slate-800 mt-0.5">${m.value}</div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="lg:col-span-6">
            <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Example Payload / Query</div>
            <pre class="rounded-xl bg-slate-900 text-slate-100 p-3.5 text-[11px] leading-relaxed overflow-x-auto custom-scroll"><code>${escapeHtml(selected.payload)}</code></pre>
          </div>
        </div>
      </div>
    `;
  }

  function renderHardwareDiagram(selectedId) {
    const nodes = window.CB_DATA.hardwareDiagramNodes;
    const selected = nodes.find((n) => n.id === selectedId) || nodes[0];
    const selectedAccent = ACCENT_MAP[selected.accent] || ACCENT_MAP.indigo;

    const nodesHtml = nodes.map((node, idx) => {
      const isActive = node.id === selected.id;
      const accent = ACCENT_MAP[node.accent] || ACCENT_MAP.indigo;
      return `
        <button type="button" data-action="select-hw-node" data-id="${node.id}" id="diag-node-${node.id}"
          class="diagram-node flex-1 min-w-[115px] text-left rounded-2xl border p-3.5 transition-all cursor-pointer ${
            isActive ? accent.ring : 'border-slate-200 bg-white hover:border-slate-300 shadow-sm'
          }">
          <div class="flex items-center justify-between gap-2 mb-2.5">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-xl ${isActive ? accent.icon : 'bg-slate-100 text-slate-600'}">
              ${getIconSvg(node.icon)}
            </span>
            <span class="text-[10px] font-bold text-slate-400">0${idx + 1}</span>
          </div>
          <h4 class="text-[13px] font-bold text-slate-900 leading-tight">${node.title}</h4>
          <p class="text-[11px] text-slate-500 mt-0.5 leading-tight">${node.subtitle}</p>
        </button>
        ${idx < nodes.length - 1 ? renderArrow(true) : ''}
      `;
    }).join('');

    return `
      <div class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-wider text-amber-600">Interactive Hardware Block Diagram</span>
            <h3 class="text-lg font-bold text-slate-900">Push Buttons → ESP32 → Wi-Fi → Server → Dashboard</h3>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-[11px] font-medium text-slate-500 mr-1">Simulate ESP32 Press:</span>
            <button type="button" data-action="hw-press" data-status="gotIt"
              class="rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 px-2.5 py-1.5 text-[11px] font-semibold transition-colors">
              ● Green
            </button>
            <button type="button" data-action="hw-press" data-status="unsure"
              class="rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-700 px-2.5 py-1.5 text-[11px] font-semibold transition-colors">
              ● Yellow
            </button>
            <button type="button" data-action="hw-press" data-status="confused"
              class="rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 px-2.5 py-1.5 text-[11px] font-semibold transition-colors">
              ● Red
            </button>
          </div>
        </div>

        <div class="flex flex-col md:flex-row items-stretch md:items-center gap-1.5 overflow-x-auto pb-1 custom-scroll">
          ${nodesHtml}
        </div>

        <div class="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
          <div class="lg:col-span-6 space-y-2.5">
            <div class="flex items-center gap-2">
              <span class="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${selectedAccent.badge}">Hardware Block</span>
              <span class="text-sm font-bold text-slate-900">${selected.title}</span>
            </div>
            <p class="text-sm text-slate-600 leading-relaxed">${selected.summary}</p>
            <div class="grid grid-cols-2 gap-2 pt-1">
              ${selected.meta.map((m) => `
                <div class="rounded-lg border border-slate-200 bg-white px-3 py-2">
                  <div class="text-[10px] font-semibold uppercase tracking-wide text-slate-400">${m.label}</div>
                  <div class="text-xs font-semibold text-slate-800 mt-0.5">${m.value}</div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="lg:col-span-6">
            <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Implementation Snippet</div>
            <pre class="rounded-xl bg-slate-900 text-emerald-200 p-3.5 text-[11px] leading-relaxed overflow-x-auto custom-scroll"><code>${escapeHtml(selected.code)}</code></pre>
          </div>
        </div>
      </div>
    `;
  }

  window.CB_DIAGRAMS = {
    renderFlowDiagram,
    renderHardwareDiagram
  };
})();
