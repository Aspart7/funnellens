import { describe, expect, it } from "vitest";
import { localizeAuditForLocale } from "@/lib/auditor/localized-samples";
import { getSampleAuditById } from "@/lib/auditor/sample-audits";
import {
  buildAuditReportPath,
  resolveInitialIssueId,
} from "@/lib/auditor/selection";

describe("FunnelLens deep-link (?lang= & ?issue=) transition", () => {
  it("selects friction.fields on LedgerLane and returns Russian copy when lang=ru", () => {
    const sample = getSampleAuditById("ledgerlane")!;
    const selection = resolveInitialIssueId(sample.issues, "friction.fields");
    expect(selection.activeIssueId).toBe("friction.fields");
    expect(selection.unknownRequestedId).toBeNull();

    const localized = localizeAuditForLocale(sample, "ru");
    const phoneIssue = localized.issues.find((i) => i.id === selection.activeIssueId);
    expect(phoneIssue?.title).toContain("Обязательный рабочий телефон");
    expect(phoneIssue?.impact).toContain("Человек ещё не видел продукт");
  });

  it("falls back safely to top issue when an unknown issue ID is provided", () => {
    const sample = getSampleAuditById("ledgerlane")!;
    const selection = resolveInitialIssueId(sample.issues, "does.not.exist");
    expect(selection.activeIssueId).toBe(sample.issues[0]!.id);
    expect(selection.unknownRequestedId).toBe("does.not.exist");
  });

  it("builds stable deep-link paths preserving language and selected issue", () => {
    expect(buildAuditReportPath("ledgerlane", "ru", "friction.fields")).toBe(
      "/audit/ledgerlane?lang=ru&issue=friction.fields"
    );
  });
});
