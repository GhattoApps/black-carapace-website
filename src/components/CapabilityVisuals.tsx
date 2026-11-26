interface CapabilityVisualProps {
  variant: "operations" | "patrols" | "emergency" | "visibility" | "offline";
}

/**
 * Architectural diagrams and structured capability visuals (not generic icon cards).
 */
export function CapabilityVisual({ variant }: CapabilityVisualProps) {
  if (variant === "operations") {
    return (
      <div className="rounded-[8px] border border-[#D9DDD4] bg-[#FFFFFF] p-6 md:p-7">
        <div className="flex items-center justify-between border-b border-[#D9DDD4] pb-3.5 text-[0.75rem] uppercase tracking-[0.1em] text-[#555F55]">
          <span>Product preview · Estate Structure</span>
          <span className="font-medium text-[#232923]">Foundation Verified</span>
        </div>
        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between rounded-[6px] border border-[#D9DDD4] bg-[#F5F5EF] px-4 py-3">
            <div>
              <div className="text-[0.875rem] font-semibold text-[#101311]">Main Gate Anchor</div>
              <div className="text-[0.8125rem] text-[#3D453D]">Anchor hold · Min 1 Guard required</div>
            </div>
            <span className="text-[0.75rem] font-medium text-[#232923] border border-[#D9DDD4] bg-[#FFFFFF] px-2.5 py-1 rounded-sm">
              Anchor Post
            </span>
          </div>
          <div className="flex items-center justify-between rounded-[6px] border border-[#D9DDD4] bg-[#FFFFFF] px-4 py-3">
            <div>
              <div className="text-[0.875rem] font-semibold text-[#101311]">North &amp; East Perimeter</div>
              <div className="text-[0.8125rem] text-[#3D453D]">4 roving waypoints · 15–35 min cadence</div>
            </div>
            <span className="text-[0.75rem] font-medium text-[#232923] border border-[#D9DDD4] bg-[#F5F5EF] px-2.5 py-1 rounded-sm">
              Roving Sector
            </span>
          </div>
          <div className="flex items-center justify-between rounded-[6px] border border-[#D9DDD4] bg-[#FFFFFF] px-4 py-3">
            <div>
              <div className="text-[0.875rem] font-semibold text-[#101311]">Immutable Config Snapshots</div>
              <div className="text-[0.8125rem] text-[#3D453D]">Active shifts retain their original boundary rules</div>
            </div>
            <span className="bc-tabular text-[0.75rem] font-medium text-[#3D453D]">Snapshot v4</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "patrols") {
    return (
      <div className="rounded-[8px] border border-[#D9DDD4] bg-[#FFFFFF] p-6 md:p-7">
        <div className="flex items-center justify-between border-b border-[#D9DDD4] pb-3.5 text-[0.75rem] uppercase tracking-[0.1em] text-[#555F55]">
          <span>Product preview · Patrol Evidence Flow</span>
          <span className="font-medium text-[#232923]">Active Development</span>
        </div>
        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-3 gap-3 text-left">
            <div className="rounded-[6px] border border-[#D9DDD4] bg-[#F5F5EF] p-3.5">
              <div className="bc-tabular text-[0.75rem] font-semibold text-[#555F55]">Step 1</div>
              <div className="mt-1 text-[0.875rem] font-semibold text-[#101311]">Sector Prompt</div>
              <p className="mt-1 text-[0.75rem] text-[#3D453D] m-0">Unpredictable waypoint order</p>
            </div>
            <div className="rounded-[6px] border border-[#D9DDD4] bg-[#F5F5EF] p-3.5">
              <div className="bc-tabular text-[0.75rem] font-semibold text-[#555F55]">Step 2</div>
              <div className="mt-1 text-[0.875rem] font-semibold text-[#101311]">Signed Event</div>
              <p className="mt-1 text-[0.75rem] text-[#3D453D] m-0">Metadata bound to photo digest</p>
            </div>
            <div className="rounded-[6px] border border-[#D9DDD4] bg-[#101311] p-3.5 text-[#F5F5EF]">
              <div className="bc-tabular text-[0.75rem] font-semibold text-[#B5CF84]">Step 3</div>
              <div className="mt-1 text-[0.875rem] font-semibold">Supervisor Review</div>
              <p className="mt-1 text-[0.75rem] text-[#C2C8BC] m-0">Day/Night baseline context</p>
            </div>
          </div>
          <p className="text-[0.8125rem] text-[#3D453D] border-t border-[#D9DDD4] pt-3.5 m-0">
            Includes one-tap Stealth / No-Flash and Unsafe-to-Capture safety overrides so documentation never compromises personal safety.
          </p>
        </div>
      </div>
    );
  }

  if (variant === "emergency") {
    return (
      <div className="rounded-[8px] border border-[#262B30] bg-[#101311] p-6 md:p-7 text-[#F5F5EF]">
        <div className="flex items-center justify-between border-b border-[rgba(245,245,239,0.14)] pb-3.5 text-[0.75rem] uppercase tracking-[0.1em] text-[#9DA699]">
          <span>Product preview · Escalation Chain</span>
          <span className="font-medium text-[#B5CF84]">Active Development</span>
        </div>
        <div className="mt-5 space-y-3">
          {[
            { tier: "Tier 1 · Immediate", target: "Estate Supervisor & Gatehouse", note: "Direct platform & SMS escalation" },
            { tier: "Tier 2 · +90s", target: "Area CSO & Active Peers", note: "Continues if unacknowledged" },
            { tier: "Tier 3 · +180s", target: "Client CSO & Operations Desk", note: "Halts only on human acknowledgement" },
          ].map((row) => (
            <div
              key={row.tier}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 rounded-[6px] border border-[rgba(245,245,239,0.14)] bg-[#14171A] px-4 py-3"
            >
              <div>
                <div className="bc-tabular text-[0.75rem] font-semibold text-[#B5CF84]">{row.tier}</div>
                <div className="text-[0.875rem] font-medium text-[#F5F5EF]">{row.target}</div>
              </div>
              <div className="text-[0.75rem] text-[#C2C8BC]">{row.note}</div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[0.8125rem] text-[#9DA699] m-0">
          When data connectivity is unavailable, the device falls back transparently to native SMS composer and direct emergency dialling.
        </p>
      </div>
    );
  }

  if (variant === "visibility") {
    return (
      <div className="rounded-[8px] border border-[#D9DDD4] bg-[#FFFFFF] p-6 md:p-7">
        <div className="flex items-center justify-between border-b border-[#D9DDD4] pb-3.5 text-[0.75rem] uppercase tracking-[0.1em] text-[#555F55]">
          <span>Product preview · Command &amp; Records</span>
          <span className="font-medium text-[#232923]">Shell Verified · Feeds In Progress</span>
        </div>
        <div className="mt-5 divide-y divide-[#D9DDD4] border border-[#D9DDD4] rounded-[6px]">
          <div className="flex items-center justify-between px-4 py-3 text-[0.875rem]">
            <span className="font-medium text-[#101311]">Duty-state &amp; Gate Anchor status</span>
            <span className="text-[0.75rem] text-[#3D453D]">On-duty hold</span>
          </div>
          <div className="flex items-center justify-between px-4 py-3 text-[0.875rem]">
            <span className="font-medium text-[#101311]">Neutral connectivity reporting</span>
            <span className="text-[0.75rem] text-[#3D453D]">Telemetry offline</span>
          </div>
          <div className="flex items-center justify-between px-4 py-3 text-[0.875rem]">
            <span className="font-medium text-[#101311]">Shift appraisal revision trail</span>
            <span className="text-[0.75rem] text-[#3D453D]">7-day dispute review</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[8px] border border-[#D9DDD4] bg-[#FFFFFF] p-6 md:p-7">
      <div className="flex items-center justify-between border-b border-[#D9DDD4] pb-3.5 text-[0.75rem] uppercase tracking-[0.1em] text-[#555F55]">
        <span>Product preview · Decoupled Local Sync</span>
        <span className="font-medium text-[#232923]">Crypto Primitives Verified</span>
      </div>
      <div className="mt-5 space-y-3">
        <div className="rounded-[6px] border border-[#D9DDD4] bg-[#F5F5EF] p-4">
          <div className="text-[0.8125rem] font-semibold text-[#101311]">
            1. Protected local storage
          </div>
          <p className="mt-1 text-[0.8125rem] text-[#3D453D] m-0">
            Patrol records and encrypted evidence wait inside an isolated device vault — never saved to the phone&apos;s public photo gallery.
          </p>
        </div>
        <div className="rounded-[6px] border border-[#D9DDD4] bg-[#FFFFFF] p-4">
          <div className="text-[0.8125rem] font-semibold text-[#101311]">
            2. Metadata first, media when ready
          </div>
          <p className="mt-1 text-[0.8125rem] text-[#3D453D] m-0">
            Compact signed records synchronize first over weak cellular links, while compressed photos upload when bandwidth improves.
          </p>
        </div>
      </div>
    </div>
  );
}
