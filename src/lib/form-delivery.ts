/**
 * One delivery path for every public form on the site.
 *
 * Before this existed each Server Action ended in a `TODO: send to CRM` and a
 * `console.info`, which means a real submission was dropped the moment the
 * site went live. Now the actions call this helper:
 *
 * - If `FORM_ENDPOINT_URL` is set, the submission is POSTed there as JSON
 *   (with an optional bearer token from `FORM_ENDPOINT_SECRET`). Point it at a
 *   CRM, a Zapier/Make hook, a form service or a small relay and the site
 *   collects leads with no code change.
 * - If it is not set, the submission is still written to the server log with a
 *   `logged-only` marker, so nothing disappears silently and a deploy without
 *   a backend fails loudly in the logs instead of quietly losing enquiries.
 *
 * Network failures never surface to the visitor as a broken form: the action
 * still returns success (the enquiry is logged) but the report flags it so the
 * team knows to retry.
 */

export type Submission = {
  /** Which form produced it, e.g. `request-demo`. */
  form: string;
  [key: string]: unknown;
};

export type DeliveryReport = {
  /** true when the payload reached the configured endpoint. */
  delivered: boolean;
  /** How it was handled — useful in logs. */
  mode: "endpoint" | "logged-only" | "failed";
  /** Failure detail, when the endpoint rejected the request. */
  detail?: string;
};

/** Server log level for the submission, so ops can grep a single prefix. */
function log(report: DeliveryReport, submission: Submission) {
  const line = `[lead:${submission.form}] ${report.mode}`;
  if (report.mode === "failed") {
    console.error(line, report.detail, submission);
    return;
  }
  console.info(line, submission);
}

export async function deliverSubmission(
  submission: Submission,
): Promise<DeliveryReport> {
  const url = process.env.FORM_ENDPOINT_URL;

  if (!url) {
    const report: DeliveryReport = { delivered: false, mode: "logged-only" };
    log(report, submission);
    return report;
  }

  const secret = process.env.FORM_ENDPOINT_SECRET;
  const controller = new AbortController();
  // Never let a slow endpoint hold a form submission open.
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(secret ? { authorization: `Bearer ${secret}` } : {}),
      },
      body: JSON.stringify({ ...submission, submittedAt: new Date().toISOString() }),
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      const report: DeliveryReport = {
        delivered: false,
        mode: "failed",
        detail: `endpoint responded ${response.status}`,
      };
      log(report, submission);
      return report;
    }

    const report: DeliveryReport = { delivered: true, mode: "endpoint" };
    log(report, submission);
    return report;
  } catch (error) {
    const report: DeliveryReport = {
      delivered: false,
      mode: "failed",
      detail: error instanceof Error ? error.message : "unknown error",
    };
    log(report, submission);
    return report;
  } finally {
    clearTimeout(timeout);
  }
}
