type TokenTone = 'keyword' | 'fn' | 'string' | 'type' | 'muted' | 'plain';

interface CodeToken {
  text: string;
  tone?: TokenTone;
}

const CODE_LINES: CodeToken[][] = [
  [
    { text: 'import', tone: 'keyword' },
    { text: ' { Router } ', tone: 'plain' },
    { text: 'from', tone: 'keyword' },
    { text: " 'express'", tone: 'string' },
    { text: ';', tone: 'muted' },
  ],
  [
    { text: 'import', tone: 'keyword' },
    { text: ' { enquirySchema } ', tone: 'plain' },
    { text: 'from', tone: 'keyword' },
    { text: " '@/shared/validation'", tone: 'string' },
    { text: ';', tone: 'muted' },
  ],
  [
    { text: 'import', tone: 'keyword' },
    { text: ' { dispatchWhatsApp } ', tone: 'plain' },
    { text: 'from', tone: 'keyword' },
    { text: " '@/lib/automation'", tone: 'string' },
    { text: ';', tone: 'muted' },
  ],
  [{ text: '', tone: 'plain' }],
  [
    { text: 'export interface ', tone: 'keyword' },
    { text: 'WorkflowTrigger', tone: 'type' },
    { text: ' {', tone: 'muted' },
  ],
  [
    { text: '  channel: ', tone: 'plain' },
    { text: "'whatsapp' | 'webhook' | 'invoice'", tone: 'string' },
    { text: ';', tone: 'muted' },
  ],
  [
    { text: '  retries: ', tone: 'plain' },
    { text: 'number', tone: 'type' },
    { text: ';', tone: 'muted' },
  ],
  [{ text: '}', tone: 'muted' }],
  [{ text: '', tone: 'plain' }],
  [
    { text: 'export async function ', tone: 'keyword' },
    { text: 'handleClientEnquiry', tone: 'fn' },
    { text: '(payload: ', tone: 'muted' },
    { text: 'unknown', tone: 'type' },
    { text: ') {', tone: 'muted' },
  ],
  [
    { text: '  const ', tone: 'keyword' },
    { text: 'parsed = enquirySchema.', tone: 'plain' },
    { text: 'safeParse', tone: 'fn' },
    { text: '(payload);', tone: 'muted' },
  ],
  [
    { text: '  if ', tone: 'keyword' },
    { text: '(!parsed.success) ', tone: 'muted' },
    { text: 'return ', tone: 'keyword' },
    { text: '{ ok: false }', tone: 'plain' },
    { text: ';', tone: 'muted' },
  ],
  [{ text: '', tone: 'plain' }],
  [
    { text: '  await ', tone: 'keyword' },
    { text: 'dispatchWhatsApp', tone: 'fn' },
    { text: '({', tone: 'muted' },
  ],
  [
    { text: '    client: parsed.data.name,', tone: 'plain' },
  ],
  [
    { text: '    service: parsed.data.service,', tone: 'plain' },
  ],
  [
    { text: '    priority: ', tone: 'plain' },
    { text: "'immediate'", tone: 'string' },
    { text: ',', tone: 'muted' },
  ],
  [{ text: '  });', tone: 'muted' }],
  [{ text: '}', tone: 'muted' }],
  [{ text: '', tone: 'plain' }],
  [
    { text: 'export function ', tone: 'keyword' },
    { text: 'ProjectShowcaseCard', tone: 'fn' },
    { text: '({ project }: ', tone: 'muted' },
    { text: 'WorkProps', tone: 'type' },
    { text: ') {', tone: 'muted' },
  ],
  [
    { text: '  return ', tone: 'keyword' },
    { text: '(', tone: 'muted' },
  ],
  [
    { text: '    <article ', tone: 'keyword' },
    { text: 'className=', tone: 'plain' },
    { text: '"rounded-xl border border-slate-800"', tone: 'string' },
    { text: '>', tone: 'keyword' },
  ],
  [
    { text: '      <ProjectVisual ', tone: 'type' },
    { text: 'project={project}', tone: 'plain' },
    { text: ' />', tone: 'type' },
  ],
  [
    { text: '      <h3 ', tone: 'keyword' },
    { text: 'className=', tone: 'plain' },
    { text: '"text-lg font-bold text-white"', tone: 'string' },
    { text: '>', tone: 'keyword' },
  ],
  [
    { text: '        {project.title}', tone: 'plain' },
  ],
  [
    { text: '      </h3>', tone: 'keyword' },
  ],
  [
    { text: '    </article>', tone: 'keyword' },
  ],
  [{ text: '  );', tone: 'muted' }],
  [{ text: '}', tone: 'muted' }],
  [{ text: '', tone: 'plain' }],
  [
    { text: 'const ', tone: 'keyword' },
    { text: 'triggerInvoicePipeline', tone: 'fn' },
    { text: ' = ', tone: 'muted' },
    { text: 'async ', tone: 'keyword' },
    { text: '(orderId: ', tone: 'plain' },
    { text: 'string', tone: 'type' },
    { text: ') => {', tone: 'muted' },
  ],
  [
    { text: '  const ', tone: 'keyword' },
    { text: 'invoice = ', tone: 'plain' },
    { text: 'await ', tone: 'keyword' },
    { text: 'buildTaxPdf', tone: 'fn' },
    { text: '(orderId);', tone: 'muted' },
  ],
  [
    { text: '  await ', tone: 'keyword' },
    { text: 'syncPaymentLedger', tone: 'fn' },
    { text: '(invoice.id);', tone: 'muted' },
  ],
  [
    { text: '  return ', tone: 'keyword' },
    { text: '{ status: ', tone: 'plain' },
    { text: "'dispatched'", tone: 'string' },
    { text: ' };', tone: 'muted' },
  ],
  [{ text: '};', tone: 'muted' }],
  [{ text: '', tone: 'plain' }],
];

const TONE_CLASS: Record<TokenTone, string> = {
  keyword: 'text-[#38BDF8]',
  fn: 'text-cyan-300',
  string: 'text-sky-200/90',
  type: 'text-cyan-200/85',
  muted: 'text-slate-500',
  plain: 'text-slate-300',
};

function CodeBlock() {
  return (
    <div className="space-y-1 pb-6">
      {CODE_LINES.map((tokens, lineIdx) => (
        <div key={lineIdx} className="min-h-[1.35rem] whitespace-pre font-mono text-[11px] leading-relaxed sm:text-xs">
          {tokens.map((token, tokenIdx) => (
            <span key={tokenIdx} className={TONE_CLASS[token.tone ?? 'plain']}>
              {token.text}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function AboutCodeBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 z-0 w-[82%] overflow-hidden bg-transparent select-none sm:w-[58%] md:w-[46%] lg:w-[42%]"
    >
      {/* Left gradient shield on smaller viewports so left hero text remains ultra crisp */}
      <div className="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#050811] via-[#050811]/75 to-transparent sm:w-28 md:w-24" />

      <div className="code-scroll-mask h-full w-full px-4 opacity-[0.09] sm:px-6 sm:opacity-[0.15] md:opacity-[0.21] lg:opacity-[0.23]">
        <div className="code-scroll-track">
          <CodeBlock />
          <CodeBlock />
        </div>
      </div>
    </div>
  );
}
