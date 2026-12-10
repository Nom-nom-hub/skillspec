import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { validatePackage } from "../src/validate.js";

for (const name of ["code-reviewer", "test-writer", "implementer", "security-reviewer", "debugger", "docs-writer", "architect", "api-designer", "skill-author", "refactorer", "frontend", "performance", "dependency-manager", "data-migrations", "devops-release", "incident-responder", "skill-improver", "product-manager", "skill-router", "ux-designer", "user-researcher", "data-analyst", "estimator", "qa-verifier", "code-archaeologist", "merge-resolver", "flaky-hunter", "accessibility-auditor", "i18n", "legal-compliance", "support-agent", "growth-marketer", "cost-optimizer", "prompt-engineer", "context-manager", "explainer-mentor", "design-director"]) {
  test(`example ${name} validates`, () => {
    const dir = path.join(process.cwd(), "examples", name);
    const res = validatePackage(dir);
    assert.deepEqual(res.errors, []);
  });
}
