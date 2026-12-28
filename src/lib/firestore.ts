import type { Signup } from "./signup";

export interface FirestoreTarget {
  projectId: string;
  apiKey: string;
  /** Overridden only by the tests, to reach the local emulator. */
  origin?: string;
}

/**
 * Body of a Firestore `commit` that creates one sign-up. The creation date is
 * set by the server, so a visitor's clock cannot falsify it.
 */
export function buildCommit(projectId: string, id: string, signup: Signup) {
  const fields = Object.fromEntries(
    Object.entries(signup)
      .filter(([, value]) => value !== undefined)
      .map(([key, value]) => [
        key,
        typeof value === "boolean" ? { booleanValue: value } : { stringValue: value },
      ]),
  );
  return {
    writes: [
      {
        update: {
          name: `projects/${projectId}/databases/(default)/documents/signups/${id}`,
          fields,
        },
        updateTransforms: [{ fieldPath: "createdAt", setToServerValue: "REQUEST_TIME" }],
        currentDocument: { exists: false },
      },
    ],
  };
}

/** Uses the REST API because the Firebase SDK would add far more code for one write. */
export async function saveSignup(target: FirestoreTarget, signup: Signup): Promise<void> {
  const { projectId, apiKey, origin = "https://firestore.googleapis.com" } = target;
  const url = `${origin}/v1/projects/${projectId}/databases/(default)/documents:commit?key=${encodeURIComponent(apiKey)}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(buildCommit(projectId, crypto.randomUUID(), signup)),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`Firestore answered ${response.status}`);
}
