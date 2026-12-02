/*
 * Search-engine verification codes from Settings → General.
 *
 * People paste whatever Search Console shows them: the whole tag
 * (<meta name="google-site-verification" content="abc…" />), only the code,
 * or — for the HTML-file method — the file name (google1a2b3c.html). Older
 * saves may even hold a cut-off tag. This pulls the real codes out of any of
 * those, several at once (one per line or comma), so the tag on the page is
 * always exactly what Google expects.
 */
const TOKEN = /^[A-Za-z0-9_-]{10,120}$/;

function pieces(raw: string): string[] {
  return String(raw || '')
    .split(/[\n,]+|\s{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** The meta-tag codes (content values) in a saved verification setting. */
export function verificationCodes(raw?: string | null): string[] {
  const out: string[] = [];
  for (const piece of pieces(raw || '')) {
    const content = /content\s*=\s*["']?([A-Za-z0-9_-]{10,120})/i.exec(piece);
    if (content) out.push(content[1]!);
    else if (/\.html?$/i.test(piece)) continue; // a file name, not a meta code
    else {
      const bare = piece.replace(/^["']|["'/\s]+$/g, '');
      if (TOKEN.test(bare)) out.push(bare);
    }
  }
  return [...new Set(out)];
}

/** HTML-file method: the file names (google1a2b3c.html) in the setting. */
export function verificationFiles(raw?: string | null): string[] {
  return [...new Set(pieces(raw || '').map((p) => /(google[a-z0-9]+\.html)/i.exec(p)?.[1]?.toLowerCase()).filter((f): f is string => Boolean(f)))];
}
