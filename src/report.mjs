const impacts = ["critical", "serious", "moderate", "minor"];

export function toMarkdownReport(report) {
  const lines = [
    "# A11yProof audit report",
    "",
    `- Target: ${report.target}`,
    `- Findings: ${report.summary.total}`,
    ...impacts.map(impact => `- ${impact}: ${report.summary[impact]}`),
    "",
    "> Automated checks cover only a subset of accessibility barriers. Manual review and assistive-technology testing are still required.",
    ""
  ];
  for (const item of report.findings) {
    lines.push(`## ${item.impact.toUpperCase()} — ${item.title}`, "", `- Rule: ${item.ruleId}`, `- Target: \`${item.target}\``, "", item.description, "", `**Remediation:** ${item.remediation}`, "");
  }
  if (report.findings.length === 0) lines.push("No findings were produced by the selected automated checks.", "");
  return lines.join("\n");
}
