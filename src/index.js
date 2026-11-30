// Release Readiness Copilot — action dispatcher stub (Phase 1 implements these).
// Each action is a pure-ish function over Forge API results so the scoring
// logic stays unit-testable outside the tenant (see PLAN.md Phase 1).

const handlers = {
  getReleaseBlockers: async (payload) => { throw new Error('not implemented yet (Phase 1)'); },
  getLinkedWorkStatus: async (payload) => { throw new Error('not implemented yet (Phase 1)'); },
  getPullRequestStatus: async (payload) => { throw new Error('not implemented yet (Phase 1)'); },
  getReleaseNotesCoverage: async (payload) => { throw new Error('not implemented yet (Phase 1)'); },
  draftReleaseNotes: async (payload) => { throw new Error('not implemented yet (Phase 1)'); },
  postReadinessReport: async (payload) => { throw new Error('not implemented yet (Phase 1)'); },
};

export async function run(payload) {
  const handler = handlers[payload?.actionType];
  if (!handler) throw new Error(`unknown actionType: ${payload?.actionType}`);
  return handler(payload);
}
