import { Workspace } from "@/components/workspace/Workspace";
import { OrgTransformationSubmission } from "@/components/submission/OrgTransformationSubmission";
import orgTransformationData from "@/data/org-transformation.json";
import { orgTransformationCaseSchema } from "@/lib/org-transformation/schema";

export default function Page() {
  const result = orgTransformationCaseSchema.safeParse(orgTransformationData);

  if (!result.success) {
    throw new Error(
      `org-transformation.json: ${result.error.issues[0]?.message}`,
    );
  }

  const orgCase = result.data;

  return (
    <>
      <div className="h-screen">
        <Workspace orgCase={orgCase} />
      </div>
      <OrgTransformationSubmission
        toolName={orgCase.toolName}
        caseName={orgCase.caseName}
      />
    </>
  );
}
