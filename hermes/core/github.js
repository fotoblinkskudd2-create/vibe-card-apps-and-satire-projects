/**
 * Henter faktiske metrikker for frø-repositoriene når nettet er tilgjengelig.
 *
 * Uten nett (eller uten token, ved rate limit) returnerer vi tomt kart, og
 * GitHub Hunter merker resultatene `estimated: true` i stedet for å finne på tall.
 */

const API = 'https://api.github.com/repos/';

export async function fetchRepoMetrics(slugs, { env = process.env, concurrency = 6, timeoutMs = 8000 } = {}) {
  if (env.HERMES_OFFLINE === '1') return { metrics: new Map(), live: false, reason: 'offline-flagg satt' };

  const headers = {
    accept: 'application/vnd.github+json',
    'user-agent': 'hermes-agent-system'
  };
  const token = env.GITHUB_TOKEN || env.GH_TOKEN;
  if (token) headers.authorization = `Bearer ${token}`;

  const metrics = new Map();
  const queue = slugs.slice();
  let hardFailures = 0;
  let succeeded = 0;

  async function worker() {
    while (queue.length > 0) {
      const slug = queue.shift();
      if (hardFailures > 5) return; // nettet er nede — ikke bruk mer tid
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const res = await fetch(API + slug, { headers, signal: controller.signal });
        if (res.status === 403 || res.status === 429) {
          hardFailures = 99; // rate limit: stopp hele runden
          return;
        }
        if (!res.ok) continue; // f.eks. omdøpt repo — hopp over, ikke gjett
        const d = await res.json();
        metrics.set(slug, {
          stars: d.stargazers_count ?? null,
          forks: d.forks_count ?? null,
          openIssues: d.open_issues_count ?? null,
          pushedAt: d.pushed_at ?? null,
          license: d.license?.spdx_id ?? 'UNKNOWN',
          topics: d.topics ?? [],
          description: d.description ?? null,
          archived: Boolean(d.archived),
          homepage: d.homepage || null
        });
        succeeded++;
      } catch {
        hardFailures++;
      } finally {
        clearTimeout(timer);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, slugs.length) }, worker));

  return {
    metrics,
    live: succeeded > 0,
    reason: succeeded > 0 ? `${succeeded}/${slugs.length} hentet` : 'ingen svar fra GitHub API'
  };
}

/** Dager siden siste push. Brukes som aktivitetssignal. */
export function daysSince(iso, now = Date.now()) {
  if (!iso) return null;
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return null;
  return Math.max(0, Math.round((now - t) / 86400000));
}
