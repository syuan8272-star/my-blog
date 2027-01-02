// port of the app's chunk(): must match src/pages/index.astro (LIM 480)
export const LIM = 480;
const sents = (t) => (t.match(/[^.!?]+(?:[.!?]+["')\]]*|$)\s*/g) || [t]).map((x) => x.trim()).filter(Boolean);
export const chunk = (body) => {
  const out = []; let cur = '';
  const add = (x, sep) => { if (cur && (cur + sep + x).length > LIM) { out.push(cur); cur = x; } else cur = cur ? cur + sep + x : x; };
  for (const para of body.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean)) {
    if (para.length <= LIM) add(para, '\n\n'); else sents(para).forEach((x, n) => add(x, n ? ' ' : '\n\n'));
  }
  if (cur) out.push(cur);
  return out;
};
