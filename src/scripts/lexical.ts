/** Seed ve içe aktarma için basit metinden Lexical zengin metin üretir. "## " ile başlayan satır başlık, "- " madde olur. */
type Node = Record<string, unknown>
const text = (t: string): Node => ({ type: 'text', text: t, detail: 0, format: 0, mode: 'normal', style: '', version: 1 })
const para = (t: string): Node => ({ type: 'paragraph', children: [text(t)], direction: 'ltr', format: '', indent: 0, textFormat: 0, version: 1 })
const heading = (t: string, tag = 'h2'): Node => ({ type: 'heading', tag, children: [text(t)], direction: 'ltr', format: '', indent: 0, version: 1 })
const list = (items: string[]): Node => ({
  type: 'list', listType: 'bullet', tag: 'ul', start: 1, direction: 'ltr', format: '', indent: 0, version: 1,
  children: items.map((t, i) => ({ type: 'listitem', value: i + 1, children: [text(t)], direction: 'ltr', format: '', indent: 0, version: 1 })),
})

export function richText(src: string) {
  const children: Node[] = []
  let bullets: string[] = []
  const flush = () => { if (bullets.length) { children.push(list(bullets)); bullets = [] } }
  for (const raw of src.split('\n')) {
    const line = raw.trim()
    if (!line) { flush(); continue }
    if (line.startsWith('- ')) { bullets.push(line.slice(2)); continue }
    flush()
    if (line.startsWith('### ')) children.push(heading(line.slice(4), 'h3'))
    else if (line.startsWith('## ')) children.push(heading(line.slice(3)))
    else children.push(para(line))
  }
  flush()
  return { root: { type: 'root', children, direction: 'ltr', format: '', indent: 0, version: 1 } } as any
}
