const rows = Array.from({ length: 26 }, (_, rowIndex) => ({
  id: rowIndex,
  top: `${(rowIndex / 26) * 100}%`,
  delay: `${Math.random() * -20}s`,
  duration: `${18 + Math.random() * 16}s`,
  opacity: 0.12 + Math.random() * 0.44,
}))

const codeSnippets = [
  '010101 DATA SQL PYTHON AI AUTOMATION RAG VECTOR INDEX',
  'const model = await buildWorkflow(data, signal, memory)',
  'SELECT insight FROM systems WHERE noise < signal',
  'function automate(task) { return repeatable_process }',
  'LLM EMBEDDING FAISS OLLAMA SQLITE GITHUB ACTIONS',
  'while learning: build(); test(); deploy(); improve();',
]

export function MatrixBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-slate-50 dark:bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.24),transparent_36rem)] dark:bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.28),transparent_36rem)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(248,250,252,0.1),rgba(248,250,252,0.86))] dark:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.2),rgba(0,0,0,0.86))]" />

      {rows.map((row, index) => (
        <div
          key={row.id}
          className="matrix-row absolute left-[-120%] whitespace-nowrap font-mono text-sm tracking-[0.28em] text-sky-950 dark:text-emerald-300"
          style={{
            top: row.top,
            animationDelay: row.delay,
            animationDuration: row.duration,
            opacity: row.opacity,
          }}
        >
          {Array.from({ length: 5 }, (_, repeatIndex) => (
            <span key={repeatIndex} className="mr-16">
              {codeSnippets[(index + repeatIndex) % codeSnippets.length]}
            </span>
          ))}
        </div>
      ))}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,transparent,rgba(248,250,252,0.7))] dark:bg-[radial-gradient(circle_at_top_left,transparent,rgba(0,0,0,0.72))]" />
    </div>
  )
}