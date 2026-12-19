// Confusion Button — View Templates (Student, Teacher Dashboard, Portfolio, Subject Modal)

(function () {
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ---------------------------------------------------------------------------
  // 1. STUDENT INTERFACE VIEW — Simple, distraction-free, 100% anonymous
  // ---------------------------------------------------------------------------
  function renderStudentView(state, studentFeedbackState) {
    const subj = window.CB_STORE.getActiveSubject();
    const lastFeedback = studentFeedbackState && studentFeedbackState.active
      ? studentFeedbackState
      : null;

    const feedbackBannerMap = {
      gotIt: {
        cls: 'border-emerald-200 bg-emerald-50 text-emerald-900',
        dot: 'bg-emerald-500',
        bar: 'bg-emerald-500',
        text: 'Anonymous click recorded: Got it'
      },
      unsure: {
        cls: 'border-amber-200 bg-amber-50 text-amber-900',
        dot: 'bg-amber-500',
        bar: 'bg-amber-500',
        text: 'Anonymous click recorded: A little confused'
      },
      confused: {
        cls: 'border-rose-200 bg-rose-50 text-rose-900',
        dot: 'bg-rose-500',
        bar: 'bg-rose-500',
        text: 'Anonymous click recorded: Completely confused'
      }
    };

    const banner = lastFeedback ? feedbackBannerMap[lastFeedback.status] : null;

    return `
      <section class="view-enter mx-auto max-w-2xl px-4 py-6 sm:py-10 flex flex-col min-h-[calc(100vh-140px)] justify-between">
        <!-- Active Lecture Header Card -->
        <div class="space-y-6">
          <div class="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div class="flex items-center gap-2 mb-1.5">
                  <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    <span class="h-1.5 w-1.5 rounded-full bg-emerald-500 live-dot"></span>
                    Live Lecture
                  </span>
                  <span class="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                    <svg class="w-3 h-3 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                    100% Anonymous
                  </span>
                </div>
                <h1 class="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
                  ${esc(subj.code)} - ${esc(subj.name)}
                </h1>
                <p class="mt-1 text-sm text-slate-500">
                  Current topic: <span class="font-semibold text-slate-700">${esc(subj.currentTopic)}</span>
                  <span class="mx-1.5 text-slate-300">·</span>
                  <span>${esc(subj.room)}</span>
                </p>
              </div>
              <div class="text-right hidden sm:block">
                <div class="text-[11px] font-medium uppercase tracking-wider text-slate-400">Instructor</div>
                <div class="text-sm font-semibold text-slate-700">${esc(subj.instructor)}</div>
              </div>
            </div>
          </div>

          <!-- Prompt Copy -->
          <div class="text-center px-2">
            <h2 class="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">How well are you following right now?</h2>
            <p class="mt-1 text-sm text-slate-500">Tap any button below — your response is completely private and helps the teacher pace the class.</p>
          </div>

          <!-- Subtle Success Confirmation State (appears temporarily after clicking) -->
          <div class="h-14 flex items-center justify-center">
            ${banner ? `
              <div class="relative overflow-hidden w-full rounded-2xl border ${banner.cls} px-4 py-3 shadow-sm flex items-center justify-between gap-3">
                <div class="flex items-center gap-2.5 text-sm font-semibold">
                  <span class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${banner.dot} text-white">
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                      <path d="m5 12 5 5L20 7" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </span>
                  <span>${banner.text}</span>
                </div>
                <span class="text-[11px] font-medium opacity-75 shrink-0 tabular-nums">${esc(lastFeedback.time)}</span>
                <div class="absolute bottom-0 left-0 h-0.5 ${banner.bar} toast-progress"></div>
              </div>
            ` : `
              <div class="inline-flex items-center gap-2 text-xs text-slate-400">
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>
                </svg>
                No name, roll number, or device ID is ever stored.
              </div>
            `}
          </div>

          <!-- 3 Prominent Clickable Feedback Buttons -->
          <div class="grid grid-cols-1 gap-4">
            <!-- Got It (Green) -->
            <button type="button" data-action="student-feedback" data-status="gotIt"
              class="feedback-btn feedback-btn-green group relative w-full overflow-hidden rounded-3xl bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-6 sm:py-7 text-left focus:outline-none focus:ring-4 focus:ring-emerald-200 ${lastFeedback && lastFeedback.status === 'gotIt' ? 'is-pressed ring-4 ring-emerald-200' : ''}">
              ${lastFeedback && lastFeedback.status === 'gotIt' ? '<span class="pointer-events-none absolute inset-0 rounded-3xl border-4 border-white/70 pulse-ring"></span>' : ''}
              <div class="flex items-center justify-between gap-4">
                <div class="flex items-center gap-4">
                  <span class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                    <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                      <circle cx="12" cy="12" r="9.5"/>
                      <path d="m8.2 12.3 2.6 2.6 5.2-5.4" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </span>
                  <div>
                    <div class="text-2xl font-extrabold tracking-tight">Got it</div>
                    <div class="text-sm font-medium text-emerald-50 mt-0.5">Everything makes sense, keep going!</div>
                  </div>
                </div>
                <kbd class="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/20 text-xs font-bold text-white border border-white/25">1</kbd>
              </div>
            </button>

            <!-- A Little Confused (Yellow) -->
            <button type="button" data-action="student-feedback" data-status="unsure"
              class="feedback-btn feedback-btn-amber group relative w-full overflow-hidden rounded-3xl bg-amber-400 hover:bg-amber-500 text-amber-950 px-6 py-6 sm:py-7 text-left focus:outline-none focus:ring-4 focus:ring-amber-200 ${lastFeedback && lastFeedback.status === 'unsure' ? 'is-pressed ring-4 ring-amber-200' : ''}">
              ${lastFeedback && lastFeedback.status === 'unsure' ? '<span class="pointer-events-none absolute inset-0 rounded-3xl border-4 border-white/80 pulse-ring"></span>' : ''}
              <div class="flex items-center justify-between gap-4">
                <div class="flex items-center gap-4">
                  <span class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-950/10">
                    <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                      <circle cx="12" cy="12" r="9.5"/>
                      <path d="M9.5 9.2a2.5 2.5 0 0 1 4.9.8c0 1.7-2.4 2.1-2.4 3.5" stroke-linecap="round"/>
                      <circle cx="12" cy="17" r="0.8" fill="currentColor" stroke="none"/>
                    </svg>
                  </span>
                  <div>
                    <div class="text-2xl font-extrabold tracking-tight">A little confused</div>
                    <div class="text-sm font-semibold text-amber-900/80 mt-0.5">Could you slow down or share one more example?</div>
                  </div>
                </div>
                <kbd class="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-xl bg-amber-950/10 text-xs font-bold text-amber-950 border border-amber-950/15">2</kbd>
              </div>
            </button>

            <!-- Completely Confused (Red) -->
            <button type="button" data-action="student-feedback" data-status="confused"
              class="feedback-btn feedback-btn-red group relative w-full overflow-hidden rounded-3xl bg-rose-500 hover:bg-rose-600 text-white px-6 py-6 sm:py-7 text-left focus:outline-none focus:ring-4 focus:ring-rose-200 ${lastFeedback && lastFeedback.status === 'confused' ? 'is-pressed ring-4 ring-rose-200' : ''}">
              ${lastFeedback && lastFeedback.status === 'confused' ? '<span class="pointer-events-none absolute inset-0 rounded-3xl border-4 border-white/70 pulse-ring"></span>' : ''}
              <div class="flex items-center justify-between gap-4">
                <div class="flex items-center gap-4">
                  <span class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                    <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                      <path d="M12 3.5 2.8 19.5a1 1 0 0 0 .87 1.5h16.66a1 1 0 0 0 .87-1.5L12 3.5Z" stroke-linejoin="round"/>
                      <path d="M12 9.5v4.5" stroke-linecap="round"/>
                      <circle cx="12" cy="17.2" r="0.85" fill="currentColor" stroke="none"/>
                    </svg>
                  </span>
                  <div>
                    <div class="text-2xl font-extrabold tracking-tight">Completely confused</div>
                    <div class="text-sm font-medium text-rose-50 mt-0.5">Please pause and re-explain this step.</div>
                  </div>
                </div>
                <kbd class="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/20 text-xs font-bold text-white border border-white/25">3</kbd>
              </div>
            </button>
          </div>
        </div>

        <!-- Minimal Footer Note -->
        <div class="mt-8 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 px-1">
          <span>Tip: Press keys <kbd class="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-slate-600">1</kbd> <kbd class="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-slate-600">2</kbd> <kbd class="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-slate-600">3</kbd> on a laptop.</span>
          <button type="button" data-action="switch-view" data-view="teacher" class="font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1">
            Open Teacher Dashboard
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14m-6-6 6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
      </section>
    `;
  }

  // ---------------------------------------------------------------------------
  // 2. LIVE TEACHER DASHBOARD VIEW
  // ---------------------------------------------------------------------------
  function renderTeacherView(state) {
    const subj = window.CB_STORE.getActiveSubject();
    const { gotIt, unsure, confused } = subj.counts;
    const total = gotIt + unsure + confused;
    const pct = (n) => (total > 0 ? Math.round((n / total) * 100) : 0);

    const gotPct = pct(gotIt);
    const unsPct = pct(unsure);
    const conPct = pct(confused);
    const isAlertTriggered = confused >= subj.threshold;
    const isDismissed = state.dismissedAlertSubjectIds.includes(subj.id);
    const showAlert = isAlertTriggered && !isDismissed;
    const analytics = window.CB_STORE.getPostClassAnalytics(subj);

    const subjectEvents = state.recentEvents
      .filter((e) => e.subjectId === subj.id)
      .slice(0, 6);

    const bump = state.lastBumpStatus;

    return `
      <section class="view-enter mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        <!-- Top Header & Fully Functional Subject / Class Switcher -->
        <div class="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
          <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <span class="h-1.5 w-1.5 rounded-full bg-emerald-500 live-dot"></span>
                  Live Classroom Sync
                </span>
                <span class="text-xs font-medium text-slate-500">${esc(subj.lectureDate)}</span>
                <span class="text-slate-300">·</span>
                <span class="text-xs font-medium text-slate-500">${esc(subj.instructor)} (${esc(subj.room)})</span>
              </div>
              <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                ${esc(subj.code)} — ${esc(subj.name)}
              </h1>
            </div>

            <!-- Action Controls -->
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" data-action="toggle-sim"
                class="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                  state.autoSimulate
                    ? 'border-indigo-300 bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }">
                <span class="h-2 w-2 rounded-full ${state.autoSimulate ? 'bg-indigo-600 live-dot' : 'bg-slate-300'}"></span>
                ${state.autoSimulate ? 'Stop Live Sim' : 'Simulate Class'}
              </button>
              <button type="button" data-action="export-csv"
                class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-3 py-2 text-xs font-semibold transition-colors">
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" stroke-linecap="round" stroke-linejoin="round"/></svg>
                Export CSV
              </button>
              <button type="button" data-action="reset-subject"
                class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-3 py-2 text-xs font-semibold transition-colors">
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                Reset
              </button>
            </div>
          </div>

          <!-- Subject Switcher + Active Topic + Threshold Controls Bar -->
          <div class="mt-5 pt-5 border-t border-slate-100 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <!-- Change Subject Dropdown -->
            <div class="md:col-span-4">
              <label for="subject-switcher" class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Active Subject / Class
              </label>
              <div class="flex items-center gap-2">
                <select id="subject-switcher" data-action="change-subject"
                  class="w-full rounded-xl border border-slate-300 bg-slate-50 hover:bg-white focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 px-3 py-2.5 text-sm font-semibold text-slate-900 outline-none transition-colors">
                  ${state.subjects.map((s) => `
                    <option value="${esc(s.id)}" ${s.id === subj.id ? 'selected' : ''}>
                      ${esc(s.code)} — ${esc(s.name)}
                    </option>
                  `).join('')}
                </select>
              </div>
            </div>

            <!-- Active Lecture Topic Switcher -->
            <div class="md:col-span-4">
              <label for="topic-switcher" class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Current Lecture Topic
              </label>
              <select id="topic-switcher" data-action="change-topic"
                class="w-full rounded-xl border border-slate-300 bg-slate-50 hover:bg-white focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 px-3 py-2.5 text-sm font-medium text-slate-800 outline-none transition-colors">
                ${subj.topics.map((t) => `
                  <option value="${esc(t)}" ${t === subj.currentTopic ? 'selected' : ''}>${esc(t)}</option>
                `).join('')}
              </select>
            </div>

            <!-- Alert Threshold Control -->
            <div class="md:col-span-2">
              <label for="threshold-input" class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Alert Threshold
              </label>
              <div class="flex items-center gap-1.5">
                <input id="threshold-input" type="number" min="1" max="50" value="${subj.threshold}"
                  data-action="change-threshold"
                  class="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-rose-400 focus:ring-2 focus:ring-rose-100 px-3 py-2.5 text-sm font-semibold text-slate-900 tabular-nums outline-none" />
                <span class="text-[11px] text-slate-400 shrink-0">pts</span>
              </div>
            </div>

            <!-- Manage Subjects Buttons (+ New / Edit) -->
            <div class="md:col-span-2 flex items-center gap-1.5">
              <button type="button" data-action="open-add-subject"
                class="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2.5 text-xs font-semibold shadow-sm transition-colors">
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>
                New
              </button>
              <button type="button" data-action="open-edit-subject" title="Edit current subject"
                class="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-3 py-2.5 text-xs font-semibold transition-colors">
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- High Confusion Alert Banner (triggers when Confused >= threshold) -->
        ${showAlert ? `
          <div class="alert-glow rounded-2xl border-2 border-rose-400 bg-gradient-to-r from-rose-600 via-rose-600 to-red-600 text-white p-4 sm:p-5 shadow-md">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="flex items-start gap-3.5">
                <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                  <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                    <path d="M12 3.5 2.8 19.5a1 1 0 0 0 .87 1.5h16.66a1 1 0 0 0 .87-1.5L12 3.5Z" stroke-linejoin="round"/>
                    <path d="M12 9.5v4.5" stroke-linecap="round"/>
                    <circle cx="12" cy="17.2" r="0.85" fill="currentColor" stroke="none"/>
                  </svg>
                </span>
                <div>
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="rounded-full bg-white/25 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest">Alert Active</span>
                    <span class="text-xs font-medium text-rose-100 tabular-nums">${confused} confused (threshold: ${subj.threshold})</span>
                  </div>
                  <h2 class="mt-1 text-lg sm:text-xl font-extrabold tracking-tight">
                    HIGH CONFUSION: Topic: ${esc(subj.currentTopic)}
                  </h2>
                  <p class="mt-0.5 text-sm text-rose-50">
                    ${conPct}% of active responses signal high confusion. Consider pausing for a quick worked example or recap before advancing.
                  </p>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <button type="button" data-action="dismiss-alert"
                  class="rounded-xl bg-white text-rose-700 hover:bg-rose-50 px-3.5 py-2 text-xs font-bold shadow-sm transition-colors">
                  Mark Reviewed
                </button>
              </div>
            </div>
          </div>
        ` : isAlertTriggered && isDismissed ? `
          <div class="rounded-2xl border border-rose-200 bg-rose-50/70 px-4 py-2.5 flex items-center justify-between gap-3 text-xs text-rose-800">
            <span>High confusion alert for <strong>${esc(subj.currentTopic)}</strong> (${confused} students) was marked reviewed.</span>
            <button type="button" data-action="reset-subject" class="font-semibold underline underline-offset-2 hover:text-rose-950">Reset alerts</button>
          </div>
        ` : `
          <div class="rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-emerald-900">
            <div class="flex items-center gap-2 font-medium">
              <span class="h-2 w-2 rounded-full bg-emerald-500"></span>
              <span><strong>Classroom pace looks healthy.</strong> Confused count (${confused}) is below your alert threshold (${subj.threshold}).</span>
            </div>
            <span class="text-xs text-emerald-700 font-semibold">${gotPct}% following clearly</span>
          </div>
        `}

        <!-- Real-Time Counters Grid -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <!-- Got It Counter -->
          <div class="rounded-2xl border border-emerald-200 bg-white p-4 sm:p-5 shadow-sm relative overflow-hidden">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-emerald-700">Got it</span>
              <span class="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m5 12 5 5L20 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </span>
            </div>
            <div class="mt-2 flex items-baseline gap-2">
              <span class="text-3xl sm:text-4xl font-extrabold text-slate-900 tabular-nums ${bump === 'gotIt' ? 'count-bump' : ''}">${gotIt}</span>
              <span class="text-sm font-semibold text-emerald-600 tabular-nums">${gotPct}%</span>
            </div>
            <div class="mt-3 h-1.5 w-full rounded-full bg-emerald-100 overflow-hidden">
              <div class="h-full rounded-full bg-emerald-500 transition-all duration-300" style="width: ${gotPct}%"></div>
            </div>
          </div>

          <!-- Unsure Counter -->
          <div class="rounded-2xl border border-amber-200 bg-white p-4 sm:p-5 shadow-sm relative overflow-hidden">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-amber-700">Unsure</span>
              <span class="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="9"/><path d="M9.7 9.5a2.3 2.3 0 0 1 4.5.7c0 1.5-2.2 1.8-2.2 3.1" stroke-linecap="round"/><circle cx="12" cy="16.5" r="0.8" fill="currentColor" stroke="none"/></svg>
              </span>
            </div>
            <div class="mt-2 flex items-baseline gap-2">
              <span class="text-3xl sm:text-4xl font-extrabold text-slate-900 tabular-nums ${bump === 'unsure' ? 'count-bump' : ''}">${unsure}</span>
              <span class="text-sm font-semibold text-amber-600 tabular-nums">${unsPct}%</span>
            </div>
            <div class="mt-3 h-1.5 w-full rounded-full bg-amber-100 overflow-hidden">
              <div class="h-full rounded-full bg-amber-400 transition-all duration-300" style="width: ${unsPct}%"></div>
            </div>
          </div>

          <!-- Confused Counter -->
          <div class="rounded-2xl border ${isAlertTriggered ? 'border-rose-300 bg-rose-50/40' : 'border-rose-200 bg-white'} p-4 sm:p-5 shadow-sm relative overflow-hidden">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-rose-700">Confused</span>
              <span class="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 3.5 2.8 19.5a1 1 0 0 0 .87 1.5h16.66a1 1 0 0 0 .87-1.5L12 3.5Z" stroke-linejoin="round"/><path d="M12 9.5v4.5" stroke-linecap="round"/><circle cx="12" cy="17.2" r="0.85" fill="currentColor" stroke="none"/></svg>
              </span>
            </div>
            <div class="mt-2 flex items-baseline gap-2">
              <span class="text-3xl sm:text-4xl font-extrabold ${isAlertTriggered ? 'text-rose-600' : 'text-slate-900'} tabular-nums ${bump === 'confused' ? 'count-bump' : ''}">${confused}</span>
              <span class="text-sm font-semibold text-rose-600 tabular-nums">${conPct}%</span>
            </div>
            <div class="mt-3 h-1.5 w-full rounded-full bg-rose-100 overflow-hidden">
              <div class="h-full rounded-full bg-rose-500 transition-all duration-300" style="width: ${conPct}%"></div>
            </div>
          </div>

          <!-- Total Responses / Quick Demo Inject -->
          <div class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Total Live</span>
                <span class="text-[11px] font-medium text-slate-400 tabular-nums">of ${subj.enrolled}</span>
              </div>
              <div class="mt-2 flex items-baseline gap-2">
                <span class="text-3xl sm:text-4xl font-extrabold text-slate-900 tabular-nums">${total}</span>
                <span class="text-xs font-medium text-slate-500">votes</span>
              </div>
            </div>
            <!-- Quick Test Buttons so teacher can test live response inline -->
            <div class="mt-3 flex items-center gap-1" title="Quickly record a test anonymous click">
              <button type="button" data-action="quick-click" data-status="gotIt" class="flex-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 py-1 text-[10px] font-bold transition-colors">+1 Got</button>
              <button type="button" data-action="quick-click" data-status="unsure" class="flex-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 py-1 text-[10px] font-bold transition-colors">+1 Unsure</button>
              <button type="button" data-action="quick-click" data-status="confused" class="flex-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 py-1 text-[10px] font-bold transition-colors">+1 Conf</button>
            </div>
          </div>
        </div>

        <!-- Core Analytics Grid: Confusion Timeline (Left 8) + Post-Class Analytics Card (Right 4) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- Confusion Timeline Interactive Chart -->
          <div class="lg:col-span-8 rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
            <div class="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div>
                <h2 class="text-lg font-extrabold text-slate-900 tracking-tight">Confusion Timeline</h2>
                <p class="text-xs sm:text-sm text-slate-500">Continuous student comprehension mapped across the lecture timeline.</p>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <!-- Chart Type Toggle -->
                <div class="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-0.5">
                  <button type="button" data-action="chart-mode" data-mode="line"
                    class="rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${state.chartMode === 'line' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}">
                    Line
                  </button>
                  <button type="button" data-action="chart-mode" data-mode="bar"
                    class="rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${state.chartMode === 'bar' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}">
                    Bar
                  </button>
                </div>
              </div>
            </div>

            <!-- Series Filter Pills -->
            <div class="flex flex-wrap items-center gap-2 mb-3">
              <button type="button" data-action="toggle-series" data-series="gotIt"
                class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all ${state.seriesVisible.gotIt ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-slate-200 bg-slate-50 text-slate-400 line-through'}">
                <span class="h-2 w-2 rounded-full bg-emerald-500"></span>Got it
              </button>
              <button type="button" data-action="toggle-series" data-series="unsure"
                class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all ${state.seriesVisible.unsure ? 'border-amber-200 bg-amber-50 text-amber-800' : 'border-slate-200 bg-slate-50 text-slate-400 line-through'}">
                <span class="h-2 w-2 rounded-full bg-amber-400"></span>Unsure
              </button>
              <button type="button" data-action="toggle-series" data-series="confused"
                class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all ${state.seriesVisible.confused ? 'border-rose-200 bg-rose-50 text-rose-800' : 'border-slate-200 bg-slate-50 text-slate-400 line-through'}">
                <span class="h-2 w-2 rounded-full bg-rose-500"></span>Confused
              </button>
            </div>

            ${window.CB_CHARTS.renderTimelineChart({
              timeline: subj.timeline,
              threshold: subj.threshold,
              chartMode: state.chartMode,
              seriesVisible: state.seriesVisible,
              selectedSpikeIndex: state.selectedSpikeIndex
            })}
          </div>

          <!-- Post-Class Analytics Summary Card -->
          <div class="lg:col-span-4 space-y-5">
            <div class="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
              <div class="flex items-center justify-between gap-2 mb-4">
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Summary Report</span>
                  <h2 class="text-lg font-extrabold text-slate-900 tracking-tight">Post-Class Analytics</h2>
                </div>
                <span class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 17v-6M13 17V7M17 17v-4M3 3v18h18" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </span>
              </div>

              <!-- 3 Key Summary Metrics -->
              <div class="space-y-3">
                <div class="rounded-2xl border border-rose-100 bg-rose-50/70 p-3.5">
                  <div class="text-[11px] font-bold uppercase tracking-wider text-rose-600">Most Confusing Section</div>
                  <div class="mt-1 text-lg font-extrabold text-slate-900">${esc(analytics.mostConfusingSection)}</div>
                </div>
                <div class="grid grid-cols-2 gap-3">
                  <div class="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
                    <div class="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">Peak Confusion Time</div>
                    <div class="mt-1 text-lg font-extrabold text-slate-900 tabular-nums">${esc(analytics.peakConfusionTime)}</div>
                  </div>
                  <div class="rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5">
                    <div class="text-[10.5px] font-bold uppercase tracking-wider text-amber-700">Students Affected</div>
                    <div class="mt-1 text-lg font-extrabold text-amber-900 tabular-nums">${analytics.studentsAffectedPct}%</div>
                  </div>
                </div>
              </div>

              <!-- Section Friction Breakdown -->
              <div class="mt-5 pt-4 border-t border-slate-100">
                <div class="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                  <span>Section Friction</span>
                  <span>% Affected</span>
                </div>
                <div class="space-y-2.5">
                  ${(analytics.breakdown || []).slice(0, 5).map((row) => `
                    <div>
                      <div class="flex items-center justify-between text-xs mb-1">
                        <span class="font-semibold text-slate-700 truncate pr-2">${esc(row.topic)}</span>
                        <span class="font-bold tabular-nums ${row.affectedPct >= 50 ? 'text-rose-600' : row.affectedPct >= 35 ? 'text-amber-600' : 'text-emerald-600'}">${row.affectedPct}%</span>
                      </div>
                      <div class="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div class="h-full rounded-full ${row.affectedPct >= 50 ? 'bg-rose-500' : row.affectedPct >= 35 ? 'bg-amber-400' : 'bg-emerald-500'}" style="width: ${Math.min(100, row.affectedPct)}%"></div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- Live Anonymous Event Stream -->
            <div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div class="flex items-center justify-between mb-3">
                <h3 class="text-sm font-bold text-slate-900">Recent Anonymous Events</h3>
                <span class="text-[11px] text-slate-400 font-medium">Web & ESP32</span>
              </div>
              <div class="space-y-2">
                ${subjectEvents.length === 0 ? `
                  <p class="text-xs text-slate-400 py-3 text-center">No recent events for this subject yet.</p>
                ` : subjectEvents.map((ev) => {
                  const style = ev.status === 'gotIt'
                    ? { dot: 'bg-emerald-500', label: 'Got it', text: 'text-emerald-700' }
                    : ev.status === 'unsure'
                    ? { dot: 'bg-amber-400', label: 'Unsure', text: 'text-amber-700' }
                    : { dot: 'bg-rose-500', label: 'Confused', text: 'text-rose-700' };
                  return `
                    <div class="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs">
                      <div class="flex items-center gap-2 min-w-0">
                        <span class="h-2 w-2 shrink-0 rounded-full ${style.dot}"></span>
                        <span class="font-bold ${style.text}">${style.label}</span>
                        <span class="text-slate-400 truncate">· ${esc(ev.topic)}</span>
                      </div>
                      <div class="flex items-center gap-1.5 shrink-0">
                        <span class="rounded bg-white border border-slate-200 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-slate-500">${esc(ev.source)}</span>
                        <span class="text-[11px] text-slate-400 tabular-nums">${esc(ev.time)}</span>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // ---------------------------------------------------------------------------
  // 3. PROJECT DOCUMENTATION & PORTFOLIO VIEW
  // ---------------------------------------------------------------------------
  function renderPortfolioView(state) {
    const teamColor = {
      indigo: { bg: 'bg-indigo-50', text: 'text-indigo-700', avatar: 'bg-indigo-600 text-white', border: 'border-indigo-100' },
      emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', avatar: 'bg-emerald-600 text-white', border: 'border-emerald-100' },
      amber: { bg: 'bg-amber-50', text: 'text-amber-800', avatar: 'bg-amber-500 text-white', border: 'border-amber-100' },
      rose: { bg: 'bg-rose-50', text: 'text-rose-700', avatar: 'bg-rose-600 text-white', border: 'border-rose-100' }
    };

    return `
      <section class="view-enter mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
        <!-- Hero Header -->
        <div class="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-7 sm:p-10 shadow-md">
          <div class="relative z-10 max-w-3xl">
            <div class="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-indigo-200 mb-4">
              Design Thinking Project Documentation
            </div>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Project Portfolio: The Confusion Button
            </h1>
            <p class="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
              An anonymous, real-time classroom comprehension system uniting human-centric software design with low-cost ESP32 hardware prototyping.
            </p>
            <div class="mt-6 flex flex-wrap items-center gap-2.5 no-print">
              <button type="button" data-action="switch-view" data-view="student"
                class="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors">
                Try Student View
              </button>
              <button type="button" data-action="switch-view" data-view="teacher"
                class="rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white px-4 py-2.5 text-sm font-semibold transition-colors">
                View Live Dashboard
              </button>
              <button type="button" onclick="window.print()"
                class="rounded-xl bg-transparent hover:bg-white/10 text-slate-300 hover:text-white px-4 py-2.5 text-sm font-medium transition-colors">
                Print Portfolio
              </button>
            </div>
          </div>
          <!-- Subtle decorative rings -->
          <div class="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-indigo-500/20 blur-2xl"></div>
          <div class="pointer-events-none absolute -bottom-20 right-24 h-56 w-56 rounded-full bg-emerald-500/15 blur-2xl"></div>
        </div>

        <!-- Abstract Section (~150 words, verbatim from brief) -->
        <article class="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div class="flex items-center gap-2.5 mb-3">
            <span class="h-1.5 w-6 rounded-full bg-indigo-600"></span>
            <h2 class="text-xs font-bold uppercase tracking-widest text-indigo-600">Abstract</h2>
          </div>
          <p class="text-base sm:text-[17px] text-slate-700 leading-8 font-normal">
            The 'Confusion Button' is an innovative classroom feedback system designed through a human-centric Design Thinking framework. Traditional lecture formats often suffer from a systemic student pain point: the hesitation to ask questions due to peer embarrassment. This software and hardware solution addresses this barrier by providing students with an entirely anonymous, real-time three-button interface (Got It, Unsure, Confused) to signal comprehension deficits. By continuous logging of responses into a centralized backend database, the system synthesizes data into a live 'Confusion Timeline' dashboard for instructors. This enables educators to dynamically pivot their instructional strategy during peaks of high confusion, reducing misplaced learning outcomes and significantly optimizing engagement without compromising student privacy.
          </p>
        </article>

        <!-- Introduction & Functionality ("Why" & "How") + Design Thinking Process -->
        <div class="space-y-5">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600 mb-3">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 .5c0 1.5-2.5 2-2.5 3.5M12 17h.01" stroke-linecap="round"/></svg>
              </div>
              <h2 class="text-xl font-extrabold text-slate-900">Introduction — The "Why"</h2>
              <p class="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                In lecture halls of 30 to 150 students, hesitation to raise a hand creates an invisible comprehension gap. Students fear peer judgment or interrupting the instructor's pace—so they remain silent and fall behind silently. Faculty only discover the gap weeks later during quizzes or exams, long after the moment to clarify has passed.
              </p>
            </div>
            <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 mb-3">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" stroke-linejoin="round"/></svg>
              </div>
              <h2 class="text-xl font-extrabold text-slate-900">Functionality — The "How"</h2>
              <p class="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                The Confusion Button removes all friction through a calm, three-button interface available both on student devices and as a tactile ESP32 desk unit. Every anonymous press is tagged with the active subject and timestamp, logged continuously, and synthesized into live counters, threshold alert banners, and an interactive Confusion Timeline so teachers can adapt mid-lecture.
              </p>
            </div>
          </div>

          <!-- 5-Stage Design Thinking Strip -->
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            ${window.CB_DATA.designThinkingStages.map((s) => `
              <div class="rounded-2xl border border-slate-200 bg-white p-4">
                <span class="text-[10px] font-extrabold uppercase tracking-widest text-indigo-600">Stage ${s.step}</span>
                <h3 class="mt-1 text-sm font-bold text-slate-900">${s.name}</h3>
                <p class="mt-1 text-xs text-slate-500 leading-relaxed">${s.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Prior Art Section (Existing Solutions Analysis) -->
        <div class="space-y-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-widest text-indigo-600">Existing Solutions Analysis</span>
            <h2 class="text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">Prior Art Comparison</h2>
            <p class="text-sm text-slate-500 mt-1">Evaluating current classroom feedback approaches to demonstrate why a continuous, anonymous Confusion Timeline is uniquely effective.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            ${window.CB_DATA.priorArt.map((item) => {
              const isOurs = item.tone === 'indigo';
              return `
                <div class="rounded-3xl border ${isOurs ? 'border-indigo-300 bg-indigo-50/40 ring-1 ring-indigo-200' : 'border-slate-200 bg-white'} p-5 sm:p-6 shadow-sm flex flex-col justify-between">
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-3">
                      <span class="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        isOurs ? 'bg-indigo-600 text-white' : item.tone === 'amber' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                      }">${item.badge}</span>
                    </div>
                    <h3 class="text-lg font-extrabold text-slate-900">${item.title}</h3>
                    ${item.subtitle ? `<p class="text-xs font-medium text-slate-500 mt-0.5">${item.subtitle}</p>` : ''}
                    <p class="mt-3 text-sm text-slate-600 leading-relaxed">${item.summary}</p>
                  </div>
                  <dl class="mt-5 pt-4 border-t ${isOurs ? 'border-indigo-200/70' : 'border-slate-100'} grid grid-cols-2 gap-2 text-xs">
                    <div><dt class="text-slate-400">Anonymity</dt><dd class="font-bold text-slate-800 mt-0.5">${item.metrics.anonymity}</dd></div>
                    <div><dt class="text-slate-400">Lecture Flow</dt><dd class="font-bold text-slate-800 mt-0.5">${item.metrics.flow}</dd></div>
                    <div><dt class="text-slate-400">Granularity</dt><dd class="font-bold text-slate-800 mt-0.5">${item.metrics.granularity}</dd></div>
                    <div><dt class="text-slate-400">Hardware</dt><dd class="font-bold text-slate-800 mt-0.5">${item.metrics.hardware}</dd></div>
                  </dl>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- System Architecture & Interactive Diagrams -->
        <div class="space-y-5">
          <div>
            <span class="text-xs font-bold uppercase tracking-widest text-indigo-600">System Architecture</span>
            <h2 class="text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">Interactive Architecture & Hardware Diagrams</h2>
            <p class="text-sm text-slate-500 mt-1">Click any stage or block to inspect payloads, wiring pins, and implementation code. Use the simulate buttons to see data move end-to-end.</p>
          </div>

          ${window.CB_DIAGRAMS.renderFlowDiagram(state.selectedFlowNodeId)}
          ${window.CB_DIAGRAMS.renderHardwareDiagram(state.selectedHardwareNodeId)}
        </div>

        <!-- Tech Stack & Hardware Specifications -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <!-- Software Stack -->
          <div class="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 class="text-xl font-extrabold text-slate-900 mb-4">Software Tech Stack</h2>
            <div class="space-y-3">
              ${window.CB_DATA.softwareStack.map((sw) => `
                <div class="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">${sw.layer}</span>
                    <span class="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[11px] font-bold text-slate-700">${sw.tech}</span>
                  </div>
                  <p class="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">${sw.detail}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Hardware Specifications & Pinout -->
          <div class="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 class="text-xl font-extrabold text-slate-900 mb-4">Hardware Specifications</h2>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr class="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    <th class="pb-2.5 pr-3">Component</th>
                    <th class="pb-2.5 pr-3">Qty</th>
                    <th class="pb-2.5">Specification & Role</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${window.CB_DATA.hardwareSpecs.map((hw) => `
                    <tr>
                      <td class="py-2.5 pr-3 font-bold text-slate-900 whitespace-nowrap">${hw.item}</td>
                      <td class="py-2.5 pr-3 font-semibold text-indigo-600 tabular-nums whitespace-nowrap">${hw.qty}</td>
                      <td class="py-2.5 text-slate-600">${hw.spec}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>

            <!-- ESP32 Pinout Mini-Table -->
            <div class="mt-5 pt-4 border-t border-slate-100">
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">ESP32 Prototype Pinout Mapping</div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                ${window.CB_DATA.pinout.map((p) => `
                  <div class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
                    <div class="font-bold text-slate-800">${p.signal}</div>
                    <div class="text-slate-500 mt-0.5">Btn: <code class="text-slate-800 font-semibold">${p.gpio}</code> · LED: <code class="text-slate-800 font-semibold">${p.led}</code></div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Team Roles Component (4-Member Grid: 1 col mobile, 2x2 tablet, 4x1 desktop) -->
        <div class="space-y-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-widest text-indigo-600">Project Team</span>
            <h2 class="text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">Team Roles & Responsibilities</h2>
            <p class="text-sm text-slate-500 mt-1">Four-member interdisciplinary structure combining software engineering, IoT prototyping, and human-centered design research.</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            ${window.CB_DATA.team.map((member) => {
              const c = teamColor[member.color] || teamColor.indigo;
              return `
                <div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors">
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-4">
                      <span class="inline-flex h-11 w-11 items-center justify-center rounded-2xl ${c.avatar} text-sm font-extrabold tracking-wide shadow-sm">
                        ${member.initials}
                      </span>
                      <span class="rounded-full ${c.bg} ${c.text} border ${c.border} px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                        ${member.number}
                      </span>
                    </div>
                    <h3 class="text-[15px] font-extrabold text-slate-900 leading-snug">${member.role}</h3>
                    <p class="mt-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">${member.summary}</p>
                  </div>
                  <div class="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                    ${member.highlights.map((tag) => `
                      <span class="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">${tag}</span>
                    `).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>
    `;
  }

  // ---------------------------------------------------------------------------
  // 4. SUBJECT ADD / EDIT MODAL
  // ---------------------------------------------------------------------------
  function renderSubjectModal(modalState) {
    if (!modalState || !modalState.open) return '';
    const isEdit = modalState.mode === 'edit';
    const subj = isEdit ? window.CB_STORE.getActiveSubject() : null;
    const canDelete = isEdit && window.CB_STORE.getState().subjects.length > 1;

    return `
      <div class="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-sm p-4" data-action="close-modal-backdrop">
        <div class="w-full max-w-lg rounded-3xl border border-slate-200 bg-white shadow-2xl overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div>
              <h2 id="modal-title" class="text-lg font-extrabold text-slate-900">${isEdit ? 'Edit Subject Settings' : 'Add New Subject / Class'}</h2>
              <p class="text-xs text-slate-500">Changes update both the Teacher Dashboard and Student Interface immediately.</p>
            </div>
            <button type="button" data-action="close-modal" class="rounded-lg p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12" stroke-linecap="round"/></svg>
            </button>
          </div>

          <form id="subject-form" data-mode="${modalState.mode}" data-subject-id="${subj ? esc(subj.id) : ''}" class="p-6 space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Course Code *</label>
                <input name="code" required maxlength="16" placeholder="e.g., CS204"
                  value="${subj ? esc(subj.code) : ''}"
                  class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none" />
              </div>
              <div class="sm:col-span-2">
                <label class="block text-xs font-bold text-slate-700 mb-1">Subject Name *</label>
                <input name="name" required maxlength="60" placeholder="e.g., Operating Systems"
                  value="${subj ? esc(subj.name) : ''}"
                  class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none" />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Instructor Name</label>
                <input name="instructor" placeholder="e.g., Dr. Priya Sharma"
                  value="${subj ? esc(subj.instructor) : ''}"
                  class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Room / Schedule</label>
                <input name="room" placeholder="e.g., LH-302"
                  value="${subj ? esc(subj.room) : ''}"
                  class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none" />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div class="sm:col-span-1">
                <label class="block text-xs font-bold text-slate-700 mb-1">Alert Threshold</label>
                <input name="threshold" type="number" min="1" max="50" value="${subj ? subj.threshold : 5}"
                  class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none" />
              </div>
              <div class="sm:col-span-1">
                <label class="block text-xs font-bold text-slate-700 mb-1">Class Size</label>
                <input name="enrolled" type="number" min="5" max="500" value="${subj ? subj.enrolled : 40}"
                  class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none" />
              </div>
              <div class="sm:col-span-1">
                <label class="block text-xs font-bold text-slate-700 mb-1">Current Topic</label>
                <input name="currentTopic" placeholder="e.g., Deadlocks"
                  value="${subj ? esc(subj.currentTopic) : ''}"
                  class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none" />
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Lecture Topics / Sections (comma-separated)</label>
              <textarea name="topics" rows="2" placeholder="e.g., Processes, CPU Scheduling, Mutex Locks, Deadlocks"
                class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none">${subj ? esc(subj.topics.join(', ')) : ''}</textarea>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
              <div>
                ${canDelete ? `
                  <button type="button" data-action="delete-subject" data-subject-id="${esc(subj.id)}"
                    class="rounded-xl px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors">
                    Delete Subject
                  </button>
                ` : ''}
              </div>
              <div class="flex items-center gap-2">
                <button type="button" data-action="close-modal"
                  class="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors">
                  Cancel
                </button>
                <button type="submit"
                  class="rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors">
                  ${isEdit ? 'Save Changes' : 'Create Subject'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  window.CB_VIEWS = {
    renderStudentView,
    renderTeacherView,
    renderPortfolioView,
    renderSubjectModal
  };
})();
