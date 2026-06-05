"use client";

/**
 * 組織変革思考OS — 4ペイン Workspace（workspace-plan.md SSoT）
 *
 * Pane1: 問題現象マップ（Sidebar）
 * Pane2: 組織ハザードマップ
 * Pane3: 構造仮説マップ
 * Pane4: 次の一手 + 今回の学び
 */

import { useCallback, useMemo, useState } from "react";

import {
  DEFAULT_PHENOMENON_ID,
  type OrgTransformationCase,
} from "@/lib/org-transformation/schema";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { OrgGlobalHeader } from "@/components/workspace/OrgGlobalHeader";
import { PhenomenonPane } from "@/components/workspace/PhenomenonPane";
import { HazardMapPane } from "@/components/workspace/HazardMapPane";
import { StructureMapPane } from "@/components/workspace/StructureMapPane";
import { NextActionPane } from "@/components/workspace/NextActionPane";

type WorkspaceProps = {
  orgCase: OrgTransformationCase;
};

export function Workspace({ orgCase }: WorkspaceProps) {
  const [selectedPhenomenonId, setSelectedPhenomenonId] = useState(
    DEFAULT_PHENOMENON_ID,
  );
  const [pane4Open, setPane4Open] = useState(true);

  const selectedPhenomenon = useMemo(
    () =>
      orgCase.phenomena.find((p) => p.id === selectedPhenomenonId) ??
      orgCase.phenomena[0],
    [orgCase.phenomena, selectedPhenomenonId],
  );

  const nextAction = useMemo(() => {
    return (
      orgCase.nextActionsByPhenomenonId[selectedPhenomenonId] ??
      orgCase.nextActionsByPhenomenonId[DEFAULT_PHENOMENON_ID]
    );
  }, [orgCase.nextActionsByPhenomenonId, selectedPhenomenonId]);

  const selectPhenomenon = useCallback((id: string) => {
    setSelectedPhenomenonId(id);
  }, []);

  const togglePane4 = useCallback(() => {
    setPane4Open((v) => !v);
  }, []);

  return (
    <SidebarProvider
      defaultOpen
      className="h-screen w-full overflow-hidden bg-background text-foreground"
    >
      <PhenomenonPane
        toolName={orgCase.toolName}
        phenomena={orgCase.phenomena}
        selectedPhenomenonId={selectedPhenomenonId}
        onSelectPhenomenon={selectPhenomenon}
      />
      <SidebarInset className="flex min-w-0 flex-col bg-background">
        <OrgGlobalHeader
          caseName={orgCase.caseName}
          selectedPhenomenonLabel={selectedPhenomenon.label}
        />
        <div className="flex min-h-0 flex-1">
          <HazardMapPane
            phenomena={orgCase.phenomena}
            selectedPhenomenonId={selectedPhenomenonId}
          />
          <StructureMapPane
            nodes={orgCase.structureNodes}
            edges={orgCase.structureEdges}
            primaryPath={orgCase.primaryPath}
            selectedPhenomenon={selectedPhenomenon}
          />
          <NextActionPane
            selectedPhenomenon={selectedPhenomenon}
            nextAction={nextAction}
            learnings={orgCase.learnings}
            pane4Open={pane4Open}
            onTogglePane4={togglePane4}
          />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
