/** Prosty endpoint dla HEALTHCHECK w Dockerze. */
export function GET() {
  return Response.json({ status: "ok" });
}
