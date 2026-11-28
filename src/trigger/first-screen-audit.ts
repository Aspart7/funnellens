import { captureFirstScreen } from "@/lib/auditor/capture";
import { analyzeFirstScreenWithGemini } from "@/lib/auditor/gemini-analyzer";
import {
  createAuditJob,
  transitionAuditJob,
  type AuditJobState,
} from "@/lib/jobs/audit-job";
import type { Locale } from "@/lib/i18n/dictionaries";

export interface FirstScreenAuditTaskInput {
  jobId: string;
  targetUrl: string;
  ownerId: string | null;
  locale: Locale;
}

/**
 * Orchestration runner aligned with Trigger.dev v3 task semantics:
 * transitions job states (`queued -> capturing -> analyzing -> validating -> completed | failed`).
 */
export async function runFirstScreenAuditTask(
  input: FirstScreenAuditTaskInput,
  onProgress?: (state: AuditJobState) => void
) {
  let state = createAuditJob(input.jobId, input.targetUrl, input.ownerId);
  onProgress?.(state);

  try {
    state = transitionAuditJob(state, "capturing");
    onProgress?.(state);
    const capture = await captureFirstScreen(input.targetUrl);

    state = transitionAuditJob(state, "analyzing");
    onProgress?.(state);
    const analysis = await analyzeFirstScreenWithGemini({
      screenshotBase64: capture.screenshotBase64,
      anchors: capture.anchors,
      pageTitle: capture.pageTitle,
      pageUrl: capture.finalUrl,
      outputLocale: input.locale,
    });

    state = transitionAuditJob(state, "validating");
    onProgress?.(state);

    state = transitionAuditJob(state, "completed", { auditId: input.jobId });
    onProgress?.(state);

    return { state, capture, analysis };
  } catch (err) {
    state = transitionAuditJob(state, "failed", {
      errorCode:
        err && typeof err === "object" && "code" in err
          ? String((err as { code: unknown }).code)
          : "UPSTREAM_ERROR",
      errorMessage: err instanceof Error ? err.message : "Task failed.",
    });
    onProgress?.(state);
    throw err;
  }
}
