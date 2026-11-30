"use client";

import { useState } from "react";
import { CommandMapChart, type CheckpointId } from "@/components/CommandMapChart";
import { ShiftCoverageChart } from "@/components/ShiftCoverageChart";

export function GuardCommandFlowDiagram() {
  return (
    <div className="bc-bezel-outer-light">
      <div className="bc-bezel-inner-light overflow-hidden text-[#09090B]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E7E2] bg-[#F7F8F5] px-5 sm:px-6 py-3.5 text-[0.8125rem]">
          <span className="font-semibold text-[#09090B]">
            Illustrative architecture · Guard to Estate record
          </span>
          <span className="text-[#565F56]">Not a live deployment</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#E4E7E2]">
          <div className="p-5 sm:p-6 space-y-2 bg-[#FFFFFF]">
            <div className="text-[0.8125rem] font-medium text-[#565F56]">
              01 · Field mobile app
            </div>
            <h3 className="text-[1.0625rem] font-semibold text-[#09090B]">Black Carapace Guard</h3>
            <p className="text-[0.875rem] leading-relaxed text-[#3D453D] m-0">
              Captures shift check-ins, incident notes, and private in-app site photos with
              low-glare night workflow and safety overrides.
            </p>
          </div>

          <div className="p-5 sm:p-6 space-y-2 bg-[#FFFFFF]">
            <div className="text-[0.8125rem] font-medium text-[#565F56]">
              02 · Sync &amp; alerts
            </div>
            <h3 className="text-[1.0625rem] font-semibold text-[#09090B]">
              Sync layer (in development)
            </h3>
            <p className="text-[0.875rem] leading-relaxed text-[#3D453D] m-0">
              Offline syncing (in development) queues check-ins ahead of photos when signal drops.
              Emergency escalation routing is also in development.
            </p>
          </div>

          <div className="p-5 sm:p-6 space-y-2 bg-[#09090B] text-[#F5F5EF]">
            <div className="text-[0.8125rem] font-medium text-[#B5CF84]">03 · Web portal</div>
            <h3 className="text-[1.0625rem] font-semibold text-[#F5F5EF]">
              Black Carapace Command
            </h3>
            <p className="text-[0.875rem] leading-relaxed text-[#B8BEB5] m-0">
              Two-factor sign-in for supervisors (tested internally) to review gate posts, patrol
              timelines, and shift exceptions.
            </p>
          </div>

          <div className="p-5 sm:p-6 space-y-2 bg-[#FFFFFF]">
            <div className="text-[0.8125rem] font-medium text-[#2C4020]">
              04 · Estate continuity
            </div>
            <h3 className="text-[1.0625rem] font-semibold text-[#09090B]">Estate workspace</h3>
            <p className="text-[0.875rem] leading-relaxed text-[#3D453D] m-0">
              Retains perimeter boundaries, fixed gate posts, and historical shift logs even when
              contracted security companies rotate.
            </p>
          </div>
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
  const [mapFocus, setMapFocus] = useState<CheckpointId>("north");

  if (stage === "configure") {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-[#8D948B] border-b border-white/[0.08] pb-3">
          <span className="font-medium text-[#F5F5EF]">01 · Site &amp; boundary setup</span>
          <span>Illustrative preview</span>
        </div>
        <CommandMapChart selectedId={mapFocus} onSelect={setMapFocus} compact />
        <p className="text-[0.875rem] text-[#B8BEB5] m-0">
          Supervisors define estate boundaries, fixed gate posts, and day/night references. Active
          shifts stay locked to their starting rules.
        </p>
      </div>
    );
  }

  if (stage === "assign") {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-[#8D948B] border-b border-white/[0.08] pb-3">
          <span className="font-medium text-[#F5F5EF]">02 · Rosters &amp; duty assignment</span>
          <span>Illustrative preview</span>
        </div>
        <div className="space-y-2.5">
          {[
            { post: "Main Gate Post", shift: "18:30 – 06:30", assignment: "Fixed post hold" },
            { post: "North & East Sector", shift: "18:30 – 06:30", assignment: "Roving patrol" },
            { post: "Supervisor oversight", shift: "2-step sign-in", assignment: "Portal access" },
          ].map((row) => (
            <div
              key={row.post}
              className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-white/[0.08] bg-[#09090B] px-4 py-3 text-[0.875rem]"
            >
              <div>
                <div className="font-semibold text-[#F5F5EF]">{row.post}</div>
                <div className="bc-tabular text-[0.75rem] text-[#8D948B]">{row.shift}</div>
              </div>
              <span className="text-[0.8125rem] font-medium text-[#B5CF84]">{row.assignment}</span>
            </div>
          ))}
        </div>
        <p className="text-[0.875rem] text-[#B8BEB5] m-0">
          Guards see clear shift hours, patrol sectors, and gate handover duties. Approval-based
          onboarding and 2FA supervisor login are verified in internal testing.
        </p>
      </div>
    );
  }

  if (stage === "operate") {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-[#8D948B] border-b border-white/[0.08] pb-3">
          <span className="font-medium text-[#F5F5EF]">03 · Field execution &amp; safety</span>
          <span>Illustrative preview</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[0.875rem]">
          <div className="rounded-[10px] border border-white/[0.08] bg-[#09090B] p-4 space-y-1">
            <div className="font-semibold text-[#F5F5EF]">Guided checks</div>
            <p className="text-[0.8125rem] text-[#B8BEB5] m-0">
              Non-routine sector sequence keeps patrols varied and clear to review.
            </p>
          </div>
          <div className="rounded-[10px] border border-white/[0.08] bg-[#09090B] p-4 space-y-1">
            <div className="font-semibold text-[#F5F5EF]">No-flash &amp; private photos</div>
            <p className="text-[0.8125rem] text-[#B8BEB5] m-0">
              Discreet night capture keeps photos inside the app, never in personal galleries.
            </p>
          </div>
          <div className="rounded-[10px] border border-white/[0.08] bg-[#09090B] p-4 space-y-1">
            <div className="font-semibold text-[#F5F5EF]">
              Offline syncing <span className="text-[#8D948B] font-normal">(in dev)</span>
            </div>
            <p className="text-[0.8125rem] text-[#B8BEB5] m-0">
              Queues check-ins locally during weak signal and syncs once connection returns.
            </p>
          </div>
          <div className="rounded-[10px] border border-white/[0.08] bg-[#09090B] p-4 space-y-1">
            <div className="font-semibold text-[#F5F5EF]">
              Emergency escalation <span className="text-[#8D948B] font-normal">(in dev)</span>
            </div>
            <p className="text-[0.8125rem] text-[#B8BEB5] m-0">
              Direct alert routing and fallback handling are in active field testing.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-[#8D948B] border-b border-white/[0.08] pb-3">
        <span className="font-medium text-[#F5F5EF]">04 · Supervisor review &amp; fairness</span>
        <span>Illustrative preview</span>
      </div>
      <ShiftCoverageChart compact />
      <p className="text-[0.875rem] text-[#B8BEB5] m-0">
        Signal outages and delayed uploads (offline syncing in development) are separated clearly
        from missed checks so supervisor reviews preserve full context.
      </p>
    </div>
  );
}
