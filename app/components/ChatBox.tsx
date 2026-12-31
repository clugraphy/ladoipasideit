'use client';

import Link from 'next/link';
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode
} from 'react';
import { chatUrl, siteUrl } from '@/lib/site';

type Turn = { role: 'user' | 'assistant'; content: string };

const questions = [
  'La ce lucrează Cătălin acum?',
  'Ce proiecte a construit?',
  'Cum îl pot contacta?'
];

const problems: Record<string, string> = {
  minute: 'Prea multe mesaje deodată. Încearcă din nou peste un minut.',
  visitor: 'Ai ajuns la limita de mesaje pentru azi. Revino mâine sau folosește',
  day: 'Echo a răspuns la toate mesajele pe care le poate primi azi. Revino mâine sau folosește',
  failed: 'Echo nu a putut răspunde. Încearcă din nou sau folosește'
};

const linkPattern =
  /(https?:\/\/[^\s<>"']*[^\s<>"'.,;:!?)]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

/** Answers are plain text; only addresses in them become links. */
function withLinks(text: string, onLeave: () => void): ReactNode[] {
  return text.split(linkPattern).map((part, index) => {
    if (index % 2 === 0) return part;
    if (!/^https?:/.test(part)) return <a key={index} href={`mailto:${part}`}>{part}</a>;
    if (part === siteUrl.origin || part.startsWith(siteUrl.origin + '/')) {
      return (
        <Link key={index} href={part.slice(siteUrl.origin.length) || '/'} onClick={onLeave}>
          {part.replace('https://', '')}
        </Link>
      );
    }
    return (
      <a key={index} href={part} target="_blank" rel="noopener noreferrer">
        {part.replace(/^https?:\/\/(www\.)?/, '')}
      </a>
    );
  });
}

export function ChatBox() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState('');
  const [waiting, setWaiting] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const panel = useRef<HTMLElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    // On a phone, focusing the field would cover the greeting with a keyboard.
    if (matchMedia('(pointer: fine)').matches) input.current?.focus();
    else panel.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [open, turns, waiting, problem]);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  // The panel covers the page on a phone, so a followed link closes it.
  function leave() {
    if (matchMedia('(max-width: 639px)').matches) setOpen(false);
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || waiting) return;
    const next: Turn[] = [...turns, { role: 'user', content }];
    setTurns(next);
    setDraft('');
    setProblem(null);
    setWaiting(true);
    try {
      const response = await fetch(chatUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-5) }),
        signal: AbortSignal.timeout(45_000)
      });
      const reply: { answer?: string; error?: string } = await response.json();
      if (typeof reply.answer !== 'string') throw new Error(reply.error);
      setTurns([...next, { role: 'assistant', content: reply.answer }]);
    } catch (error) {
      // Give the message back, so it can be sent again without retyping it.
      setTurns(turns);
      setDraft(content);
      const code = error instanceof Error ? error.message : '';
      setProblem(Object.hasOwn(problems, code) ? code : 'failed');
    } finally {
      setWaiting(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void send(draft);
  }

  function onInputKey(event: KeyboardEvent) {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    void send(draft);
  }

  return (
    <div className="chat">
      {open && (
        <section
          ref={panel}
          id="chat-panel"
          role="dialog"
          aria-label="Chat cu Echo"
          tabIndex={-1}
          className="chat-panel"
          onKeyDown={(event) => event.key === 'Escape' && close()}
        >
          <header className="chat-header">
            <Echo size={32} />
            <div>
              <strong>Echo</strong>
              <span>Asistent AI al site-ului</span>
            </div>
            <button type="button" aria-label="Închide chatul" onClick={close}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </header>

          <div ref={log} role="log" aria-live="polite" className="chat-log">
            <p className="chat-text">
              Salut! Sunt Echo, robotul AI al acestui site. Întreabă-mă despre Cătălin, proiectele
              sau articolele lui.
            </p>
            {turns.length === 0 && (
              <div className="chat-questions">
                {questions.map((question) => (
                  <button key={question} type="button" onClick={() => send(question)}>
                    {question}
                  </button>
                ))}
              </div>
            )}
            {turns.map(({ role, content }, index) => (
              <p key={index} className={role === 'user' ? 'chat-text chat-own' : 'chat-text'}>
                <span className="sr-only">{role === 'user' ? 'Tu: ' : 'Echo: '}</span>
                {role === 'user' ? content : withLinks(content, leave)}
              </p>
            ))}
            {waiting && <p className="chat-text chat-waiting">Echo scrie…</p>}
            {problem && (
              <p role="alert" className="chat-text chat-problem">
                {problems[problem]}
                {problem !== 'minute' && (
                  <>
                    {' '}
                    <Link href="/contact" onClick={leave}>pagina de contact</Link>.
                  </>
                )}
              </p>
            )}
          </div>

          <form className="chat-form" onSubmit={onSubmit}>
            <textarea
              ref={input}
              rows={2}
              maxLength={500}
              value={draft}
              aria-label="Mesajul tău"
              placeholder="Scrie un mesaj…"
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onInputKey}
            />
            <button type="submit" disabled={waiting || !draft.trim()}>
              Trimite
            </button>
          </form>
          <p className="chat-note">
            Răspunsurile sunt generate de AI și pot fi greșite. Mesajele sunt procesate prin
            Cloudflare și nu le salvăm. Nu scrie date personale.
          </p>
        </section>
      )}
      <button
        ref={launcher}
        type="button"
        className="chat-launcher"
        aria-expanded={open}
        aria-controls={open ? 'chat-panel' : undefined}
        aria-label={open ? 'Închide chatul' : 'Deschide chatul cu Echo'}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <Echo size={40} />
      </button>
    </div>
  );
}

/** Echo's portrait from DurableBots, drawn on a 24 pixel grid. */
function Echo({ size }: { size: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" shapeRendering="crispEdges" fill="#232438">
      <path d="M11 7V5H8V4H7V1h4v1h1v2h1V2h2V1h3v3h-2v1h-3v2z" />
      <path fill="#55dab2" d="M8 2h2v1H8zm6 1h2V2h1v1h-1v1h-2z" />
      <path d="M7 16h10v2h2v4h-2v1h-4v-2h-2v2H7v-1H5v-4h2z" />
      <path fill="#1ab28b" d="M6 19h2v2H6zm10 0h2v2h-2zm-8 0h8v3h-2v-2h-4v2H8z" />
      <path fill="#55dab2" d="M8 18h8v2H8z" />
      <path fill="#b1f8d7" d="M11 19h2v1h-2z" />
      <path d="M5 6h14v1h2v3h2v5h-2v2h-2v1H5v-1H3v-2H1v-5h2V7h2z" />
      <path fill="#1ab28b" d="M2 11h1v3H2zm19 0h1v3h-1zM4 8h2V7h12v1h2v8h-2v1H6v-1H4z" />
      <path fill="#55dab2" d="M4 8h2V7h12v1h1v7h-2v1H5v-1H4z" />
      <path fill="#b1f8d7" d="M6 7h11v1H6zM4 9h1v3H4z" />
      <path d="M7 10h10v1h1v4h-1v1H7v-1H6v-4h1z" />
      <path fill="#fff" d="M8 12h1v-1h1v1h1v1H8zm5 0h1v-1h1v1h1v1h-3z" />
      <path fill="#b1f8d7" d="M5 14h1v1H5zm13 0h1v1h-1z" />
    </svg>
  );
}
