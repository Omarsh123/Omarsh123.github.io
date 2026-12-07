/**
 * Remark plugin: removes `<mark class="todo">…</mark>` placeholders from markdown, then anything
 * they leave empty: the paragraph, the list item, the list, and an h2 whose section is now empty.
 * Enabled in astro.config.mjs whenever placeholders are hidden (the built site, by default).
 */
const isOpen = (n) => n.type === 'html' && /^<mark\b[^>]*class="[^"]*\btodo\b/.test(n.value);
const isClose = (n) => n.type === 'html' && /^<\/mark>/.test(n.value);
const isBlank = (n) =>
  (n.type === 'text' && !n.value.trim()) || (n.type === 'html' && /^<!--[\s\S]*-->$/.test(n.value.trim()));

/** Drop every todo mark (opening tag, contents, closing tag) from a list of inline nodes. */
function stripMarks(children) {
  const out = [];
  let depth = 0;
  for (const n of children) {
    if (depth === 0 && isOpen(n)) { depth = 1; continue; }
    if (depth > 0) {
      if (isOpen(n) || (n.type === 'html' && /^<mark\b/.test(n.value))) depth++;
      else if (isClose(n)) depth--;
      continue;
    }
    out.push(n);
  }
  // Tidy whitespace left where a mark sat at the end of a sentence.
  const last = out[out.length - 1];
  if (last && last.type === 'text') last.value = last.value.replace(/\s+$/, '');
  return out;
}

function prune(node) {
  if (!node.children) return node;
  node.children = node.children
    .map((c) => {
      if (c.type === 'paragraph') c.children = stripMarks(c.children);
      return prune(c);
    })
    .filter((c) => {
      if (c.type === 'paragraph') return c.children.some((k) => !isBlank(k));
      if (c.type === 'listItem' || c.type === 'list') return c.children.length > 0;
      return true;
    });
  return node;
}

export default function remarkHideTodos() {
  return (tree) => {
    prune(tree);
    // An h2 followed directly by another h2 (or the end) has lost its whole section.
    const kids = tree.children;
    tree.children = kids.filter((n, i) => {
      if (n.type !== 'heading' || n.depth !== 2) return true;
      const next = kids.slice(i + 1).find((k) => !isBlank(k));
      return next && !(next.type === 'heading' && next.depth <= 2);
    });
  };
}
