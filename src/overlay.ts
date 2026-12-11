// The overlay panel that opens when a marker is clicked.
// Turning points get bookmarks on the right edge: three tabs (Political Shaping first)
// plus a "What happened ↗" link out to the Foundations and Futures module;
// fun facts and figures fit in a single panel.
import { itemById, yearRange } from './content';
import { eras } from './content/eras';
import type { Fact, Figure, MapItem, MediaItem, OverlayTab, Person, PersonGroup, Source, TurningPoint } from './types';
import { asset, esc, md, mdInline, typeLabel } from './util';

const groupLabel: Record<PersonGroup, string> = {
  'most-affected': 'Most affected',
  'fought-back': 'Fought back',
  'next-generation': 'Next generation',
};

const TABS: { id: OverlayTab; label: string }[] = [
  { id: 'politics', label: 'Political Shaping' },
  { id: 'people', label: 'People' },
  { id: 'media', label: 'Media' },
];

interface OverlayCallbacks {
  onClose: () => void;
  onTab: (tab: OverlayTab) => void;
  onOpenItem: (item: MapItem) => void;
}

let panel: HTMLElement;
let callbacks: OverlayCallbacks;
let openId: string | null = null;

export function createOverlay(el: HTMLElement, cb: OverlayCallbacks) {
  panel = el;
  callbacks = cb;
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden && !document.querySelector('dialog[open]')) callbacks.onClose();
  });
}

export function renderOverlay(item: MapItem | null, tab: OverlayTab) {
  if (!item) {
    panel.hidden = true;
    panel.innerHTML = '';
    openId = null;
    return;
  }
  const isNew = openId !== item.id;
  openId = item.id;
  // Re-rendering replaces the buttons, so remember what had focus (e.g. a tab).
  const focusedId = panel.contains(document.activeElement) ? document.activeElement?.id : undefined;
  panel.hidden = false;
  panel.dataset.type = item.type;

  const body =
    item.type === 'turning-point' ? turningPointBody(item, tab) : item.type === 'fact' ? factBody(item) : figureBody(item);

  const whatHappenedUrl = item.type === 'turning-point' ? item.whatHappenedUrl : '';
  panel.innerHTML = `
    <div class="flex h-full">
      <div class="flex min-w-0 flex-1 flex-col">
        <header class="flex items-start gap-3 border-b border-rule px-5 pt-4 pb-3">
          <div class="min-w-0 flex-1">
            <p class="text-sm text-muted">${typeLabel[item.type]} · ${yearRange(item)} · ${esc(item.places.map((p) => p.name).join(', '))}</p>
            <h2 id="overlay-title" class="mt-0.5 text-xl font-semibold leading-tight text-balance">${esc(item.title)}</h2>
            ${item.type === 'turning-point' ? `<p class="mt-1 text-sm text-muted">Era: ${esc(eras.find((e) => e.id === item.era)?.name ?? item.era)}</p>` : ''}
          </div>
          <button type="button" id="overlay-close" class="ctrl -mr-2 shrink-0" aria-label="Close">
            <svg viewBox="0 0 16 16" class="size-4" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          </button>
        </header>
        <div id="overlay-body" class="prose-body flex-1 overflow-y-auto px-5 py-4" ${item.type === 'turning-point' ? `role="tabpanel" aria-labelledby="tab-${tab}"` : ''} tabindex="0">
          ${body}
        </div>
      </div>
      ${item.type === 'turning-point' ? bookmarks(tab, whatHappenedUrl) : ''}
    </div>`;

  panel.querySelector('#overlay-close')!.addEventListener('click', () => callbacks.onClose());
  panel.querySelectorAll<HTMLButtonElement>('[role="tab"]').forEach((b) => {
    b.addEventListener('click', () => callbacks.onTab(b.dataset.tab as OverlayTab));
    b.addEventListener('keydown', (e) => {
      const i = TABS.findIndex((t) => t.id === b.dataset.tab);
      const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      const next = TABS[(i + step + TABS.length) % TABS.length].id;
      callbacks.onTab(next);
      panel.querySelector<HTMLElement>(`#tab-${next}`)?.focus();
    });
  });
  panel.querySelectorAll<HTMLButtonElement>('[data-open-item]').forEach((b) =>
    b.addEventListener('click', () => {
      const target = itemById.get(b.dataset.openItem!);
      if (target) callbacks.onOpenItem(target);
    }),
  );
  panel.querySelectorAll<HTMLButtonElement>('[data-zoom]').forEach((b) =>
    b.addEventListener('click', () => openImage(b.dataset.zoom!, b.dataset.caption ?? '')),
  );

  if (isNew) {
    panel.querySelector<HTMLElement>('#overlay-body')!.scrollTop = 0;
    panel.querySelector<HTMLElement>('#overlay-close')!.focus({ preventScroll: true });
  } else if (focusedId) {
    panel.querySelector<HTMLElement>(`#${focusedId}`)?.focus({ preventScroll: true });
  }
}

// "What happened ↗" sits second, after Political Shaping. It's a plain link, not a tab:
// it takes a Tab keypress like any link, and arrow keys only move between the tabs (see TABS).
function bookmarks(active: OverlayTab, whatHappenedUrl: string): string {
  const tab = (t: (typeof TABS)[number]) =>
    `<button type="button" role="tab" id="tab-${t.id}" data-tab="${t.id}"
          aria-selected="${t.id === active}" tabindex="${t.id === active ? 0 : -1}" class="bookmark">${t.label}</button>`;
  const link = `<a href="${esc(whatHappenedUrl)}" target="_blank" rel="noopener" class="bookmark bookmark-link"
          aria-label="What happened (opens Foundations and Futures in a new tab)"><span class="underline">What happened</span> <span aria-hidden="true">↗</span></a>`;
  return `
    <div role="tablist" aria-orientation="vertical" aria-label="Sections" class="bookmarks">
      ${tab(TABS[0])}${link}${TABS.slice(1).map(tab).join('')}
    </div>`;
}

// ---------- turning point tabs ----------

function turningPointBody(tp: TurningPoint, tab: OverlayTab): string {
  switch (tab) {
    case 'politics':
      return `
        <div class="essay">
          <h3 class="essay-heading">How it shaped Chinese Americans politically</h3>
          ${essay(tp.politicalImpact)}
        </div>
        <p class="essay-more">Read what happened: <a href="${esc(tp.whatHappenedUrl)}" target="_blank" rel="noopener" class="ext-link"><span class="ext-link-text">Foundations and Futures module</span> <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a></p>
        ${sourceList('Sources', tp.sources)}`;
    case 'people':
      return `<p class="text-muted">Three Chinese Americans of this time: the person the law or politics targeted, the person who fought back, and the next generation.</p>${tp.people.map(personCard).join('')}`;
    case 'media':
      return `
        <p class="note">These images show how others portrayed Chinese Americans at the time. Some are racist; they're included as historical evidence.</p>
        ${tp.media.map(mediaCard).join('')}`;
  }
}

function personCard(p: Person): string {
  return `
    <article class="card">
      ${p.group ? `<p class="person-group">${groupLabel[p.group]}</p>` : ''}
      <div class="flex gap-3">
        ${p.image
      ? `<img src="${asset(p.image.src)}" alt="${esc(p.image.alt)}" class="size-16 shrink-0 rounded-full object-cover" loading="lazy">`
      : `<span class="initials" aria-hidden="true">${esc(initials(p.name))}</span>`
    }
        <div class="min-w-0">
          <h3 class="!mt-0">${esc(p.name)}${p.chineseName ? ` <span class="font-normal text-muted" lang="zh-Hant">${esc(p.chineseName)}</span>` : ''}</h3>
          <p class="text-sm text-muted">${esc(p.years)} · ${mdInline(p.role)}</p>
        </div>
      </div>
      ${p.summary ? personSummary(p.summary) : ''}
      ${
        p.learnMoreUrl
          ? `<p class="mt-3"><a href="${esc(p.learnMoreUrl)}" target="_blank" rel="noopener" class="ext-link"
              aria-label="Learn more about ${esc(p.name)} (opens in a new tab)"><span class="ext-link-text">Learn more about ${esc(p.name)}</span> <span aria-hidden="true">↗</span></a></p>`
          : ''
      }
      ${sourceList('Sources', p.sources, true)}
    </article>`;
}

function mediaCard(m: MediaItem): string {
  const caption = `${m.title} (${m.year}). ${m.credit}`;
  return `
    <figure class="card">
      <button type="button" class="block w-full cursor-zoom-in" data-zoom="${esc(asset(m.src))}" data-caption="${esc(caption)}" aria-label="Open larger: ${esc(m.title)}">
        <img src="${asset(m.src)}" alt="${esc(m.alt)}" class="w-full rounded bg-rule/40" loading="lazy">
      </button>
      <figcaption class="mt-2">
        <p>${mdInline(m.caption)}</p>
        <p class="mt-1 text-sm">Source: <a href="${esc(m.source.url)}" target="_blank" rel="noopener" class="break-all">${esc(m.source.url)}</a></p>
      </figcaption>
    </figure>`;
}

// ---------- facts and figures ----------

function factBody(f: Fact): string {
  return `
    ${f.image ? `<img src="${asset(f.image.src)}" alt="${esc(f.image.alt)}" class="mb-3 w-full rounded" loading="lazy"><p class="text-sm text-muted">${esc(f.image.credit)}</p>` : ''}
    ${md(f.body)}
    ${sourceList('Sources', f.sources)}`;
}

function figureBody(f: Figure): string {
  const p = f.person;
  const related = f.turningPoints.map((id) => itemById.get(id)).filter((x): x is MapItem => Boolean(x));
  return `
    <div class="flex gap-3">
      ${p.image
      ? `<img src="${asset(p.image.src)}" alt="${esc(p.image.alt)}" class="size-20 shrink-0 rounded-full object-cover" loading="lazy">`
      : `<span class="initials !size-20 !text-xl" aria-hidden="true">${esc(initials(p.name))}</span>`
    }
      <div>
        <p class="text-lg font-semibold">${esc(p.name)}${p.chineseName ? ` <span class="font-normal text-muted" lang="zh-Hant">${esc(p.chineseName)}</span>` : ''}</p>
        <p class="text-sm text-muted">${esc(p.years)} · ${mdInline(p.role)}</p>
      </div>
    </div>
    <dl class="mt-4 grid gap-2">
      <div><dt class="font-semibold">Political affiliation</dt><dd>${mdInline(p.affiliation)}</dd></div>
      <div><dt class="font-semibold">Motivation</dt><dd>${mdInline(p.motivation)}</dd></div>
    </dl>
    <h3>Main impact</h3>
    <ul>${f.impact.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
    ${related.length
      ? `<h3>Appears in</h3><ul>${related.map((r) => `<li><button type="button" class="link" data-open-item="${r.id}">${esc(r.title)} (${yearRange(r)})</button></li>`).join('')}</ul>`
      : ''
    }
    ${sourceList('Sources', [...f.sources, ...p.sources])}`;
}

// ---------- shared bits ----------

function sourceList(heading: string, sources: Source[], small = false): string {
  const unique = sources.filter((s, i) => sources.findIndex((t) => t.url === s.url) === i);
  if (!unique.length) return '';
  return `
    <div class="${small ? 'mt-3 text-sm' : 'mt-5'}">
      <p class="font-semibold">${heading}</p>
      <ul class="sources">${unique.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a></li>`).join('')}</ul>
    </div>`;
}

// The Political Shaping essay, laid out for reading: the opening paragraph (the
// precedents) as a lead, and the first sentence of each later paragraph in bold
// so the argument can be skimmed.
function essay(markdown: string): string {
  const [first, ...rest] = paragraphs(markdown);
  if (!rest.length) return md(markdown);
  const body = rest.map((p) => {
    const [topic, ...more] = splitSentences(p);
    return `<p><strong class="topic">${mdInline(topic.trim())}</strong> ${mdInline(more.join('').trim())}</p>`;
  });
  return `<p class="lede">${mdInline(first)}</p>${body.join('')}`;
}

// A person's summary: each point in their life on its own line (the content
// file separates them with blank lines).
function personSummary(summary: string): string {
  return `<div class="person-story">${paragraphs(summary).map((p) => `<p>${mdInline(p)}</p>`).join('')}</div>`;
}

const paragraphs = (text: string) => text.trim().split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

// Split a paragraph into sentences, keeping each one's trailing space. A sentence
// ends at . ! or ? after a lowercase letter, a digit, a closing mark or an
// all-caps word like "US", so "U.S." and "Franklin D. Roosevelt" don't end it.
function splitSentences(text: string): string[] {
  return text.match(/[\s\S]+?(?:(?:[a-z0-9)"'\u201d]|\b[A-Z]{2,})[.!?](?:\s+|$)|$)/g)?.filter((s) => s) ?? [text];
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');
}

function openImage(src: string, caption: string) {
  const dialog = document.getElementById('image-viewer') as HTMLDialogElement;
  dialog.querySelector('img')!.src = src;
  dialog.querySelector('img')!.alt = caption;
  dialog.querySelector('figcaption')!.textContent = caption;
  dialog.showModal();
}
