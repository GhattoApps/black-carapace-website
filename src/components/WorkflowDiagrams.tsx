/**
 * Custom architectural SVG diagrams for Platform and How It Works pages.
 */

export function GuardCommandFlowDiagram() {
  return (
    <div className="rounded-[8px] border border-[#D9DDD4] bg-[#FFFFFF] p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9DDD4] pb-4 text-[0.75rem] uppercase tracking-[0.1em] text-[#555F55]">
        <span>Product preview · Architecture</span>
        <span className="font-medium text-[#232923]">How Guard &amp; Command connect</span>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-11 gap-5 items-center">
        <div className="md:col-span-4 rounded-[6px] border border-[#D9DDD4] bg-[#F5F5EF] p-5 space-y-2">
          <div className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#3D453D]">
            Field Mobile App
          </div>
          <div className="text-[1.0625rem] font-semibold text-[#101311]">
            Black Carapace Guard
          </div>
          <p className="text-[0.875rem] text-[#3D453D] m-0">
            Captures shift check-ins, site photos and safety overrides offline inside private app storage.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col items-center justify-center py-2">
          <svg
            viewBox="0 0 180 64"
            className="w-full max-w-[180px] h-auto hidden md:block"
            aria-hidden="true"
          >
            <line
              x1="8"
              y1="20"
              x2="172"
              y2="20"
              stroke="#232923"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <polygon points="172,20 164,15 164,25" fill="#232923" />
            <line x1="172" y1="44" x2="8" y2="44" stroke="#555F55" strokeWidth="1.5" />
            <polygon points="8,44 16,39 16,49" fill="#555F55" />
          </svg>
          <div className="text-center space-y-1">
            <div className="text-[0.75rem] font-semibold text-[#101311]">
              Protected Sync Layer
            </div>
            <div className="text-[0.75rem] text-[#3D453D]">
              Check-ins sync first · Photos follow
            </div>
          </div>
        </div>

        <div className="md:col-span-4 rounded-[6px] border border-[#232923] bg-[#101311] p-5 text-[#F5F5EF] space-y-2">
          <div className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#B5CF84]">
            Web Portal
          </div>
          <div className="text-[1.0625rem] font-semibold">Black Carapace Command</div>
          <p className="text-[0.875rem] text-[#C2C8BC] m-0">
            Brings gate posts, patrol timelines, exception reviews and incident escalation into one view.
          </p>
        </div>
      </div>
    </div>
  );
}

export function WorkflowStageSchematic({
  stage,
}: {
  stage: "configure" | "assign" | "operate" | "review";
}) {
  if (stage === "configure") {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[0.75rem] text-[#9CA3AF] border-b border-[#262B30] pb-3">
          <span className="font-medium text-[#F5F5EF]">01 · Site &amp; Boundary Setup</span>
          <span className="text-[#B5CF84]">Product preview</span>
        </div>
        <svg viewBox="0 0 360 190" className="w-full h-auto" aria-hidden="true">
          <polygon
            points="44,154 96,36 296,42 320,148 164,168"
            fill="rgba(181,207,132,0.06)"
            stroke="#B5CF84"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <rect x="66" y="128" width="68" height="24" rx="4" fill="#14171A" stroke="#B5CF84" />
          <text x="100" y="144" textAnchor="middle" fill="#F5F5EF" fontSize="10.5">
            Gate Post
          </text>
          <circle cx="176" cy="54" r="6" fill="#3B82F6" />
          <text x="190" y="58" fill="#D9DDD4" fontSize="10.5">
            Checkpoint A
          </text>
          <circle cx="284" cy="112" r="6" fill="#3B82F6" />
          <text x="200" y="116" fill="#D9DDD4" fontSize="10.5">
            Checkpoint B
          </text>
        </svg>
        <p className="text-[0.8125rem] text-[#C2C8BC] m-0">
          Supervisors define estate boundaries, fixed gate posts and day/night site references. Active shifts remain locked to their starting rules.
        </p>
      </div>
    );
  }

  if (stage === "assign") {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[0.75rem] text-[#9CA3AF] border-b border-[#262B30] pb-3">
          <span className="font-medium text-[#F5F5EF]">02 · Rosters &amp; Duty Assignment</span>
          <span className="text-[#B5CF84]">Product preview</span>
        </div>
        <div className="space-y-2.5">
          {[
            { post: "Main Gate Post", shift: "18:30 – 06:30", assignment: "Fixed Post Hold" },
            { post: "North & East Sector", shift: "18:30 – 06:30", assignment: "Roving Patrol" },
            { post: "Supervisor Oversight", shift: "2-Step Login", assignment: "Verified Access" },
          ].map((row) => (
            <div
              key={row.post}
              className="flex flex-wrap items-center justify-between gap-2 rounded-[6px] border border-[#262B30] bg-[#14171A] px-3.5 py-2.5 text-[0.8125rem]"
            >
              <div>
                <div className="font-semibold text-[#F5F5EF]">{row.post}</div>
                <div className="bc-tabular text-[0.75rem] text-[#9CA3AF]">{row.shift}</div>
              </div>
              <span className="text-[0.75rem] font-medium text-[#B5CF84]">{row.assignment}</span>
            </div>
          ))}
        </div>
        <p className="text-[0.8125rem] text-[#C2C8BC] m-0">
          Guards see clear shift hours, patrol sectors and gate handover expectations before stepping on duty.
        </p>
      </div>
    );
  }

  if (stage === "operate") {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[0.75rem] text-[#9CA3AF] border-b border-[#262B30] pb-3">
          <span className="font-medium text-[#F5F5EF]">03 · Field Execution &amp; Safety</span>
          <span className="text-[#B5CF84]">Product preview</span>
        </div>
        <div className="grid grid-cols-2 gap-3 text-[0.8125rem]">
          <div className="rounded-[6px] border border-[#262B30] bg-[#14171A] p-3.5 space-y-1">
            <div className="font-semibold text-[#F5F5EF]">Guided Checks</div>
            <p className="text-[0.75rem] text-[#9CA3AF] m-0">
              Unpredictable sector order keeps patrols non-routine.
            </p>
          </div>
          <div className="rounded-[6px] border border-[#262B30] bg-[#14171A] p-3.5 space-y-1">
            <div className="font-semibold text-[#F5F5EF]">Offline Storage</div>
            <p className="text-[0.75rem] text-[#9CA3AF] m-0">
              Photos stay private inside the app until signal returns.
            </p>
          </div>
          <div className="rounded-[6px] border border-[rgba(181,207,132,0.35)] bg-[rgba(181,207,132,0.08)] p-3.5 space-y-1">
            <div className="font-semibold text-[#B5CF84]">No-Flash Mode</div>
            <p className="text-[0.75rem] text-[#D9DDD4] m-0">
              Discreet night capture protects personal safety.
            </p>
          </div>
          <div className="rounded-[6px] border border-[rgba(239,68,68,0.38)] bg-[rgba(239,68,68,0.08)] p-3.5 space-y-1">
            <div className="font-semibold text-[#FCA5A5]">Emergency Help</div>
            <p className="text-[0.75rem] text-[#D9DDD4] m-0">
              Stays unlocked with automatic SMS fallback.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[0.75rem] text-[#9CA3AF] border-b border-[#262B30] pb-3">
        <span className="font-medium text-[#F5F5EF]">04 · Supervisor Review &amp; Fairness</span>
        <span className="text-[#B5CF84]">Product preview</span>
      </div>
      <div className="space-y-2.5 text-[0.8125rem]">
        <div className="flex items-center justify-between gap-2 rounded-[6px] border border-[#262B30] bg-[#14171A] px-3.5 py-2.5">
          <span className="text-[#F5F5EF] font-medium">Completed sector patrols</span>
          <span className="text-[#B5CF84]">Verified on timeline</span>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-[6px] border border-[#262B30] bg-[#14171A] px-3.5 py-2.5">
          <span className="text-[#F5F5EF] font-medium">Weak cellular dead zone</span>
          <span className="text-[#C2C8BC]">Labeled as signal gap</span>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-[6px] border border-[#262B30] bg-[#14171A] px-3.5 py-2.5">
          <span className="text-[#F5F5EF] font-medium">7-day review &amp; dispute window</span>
          <span className="text-[#C2C8BC]">Human-led adjudication</span>
        </div>
      </div>
      <p className="text-[0.8125rem] text-[#C2C8BC] m-0">
        Every review preserves full edit history so honest guards and estate managers share the same clear facts.
      </p>
    </div>
  );
}
