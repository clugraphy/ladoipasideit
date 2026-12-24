'use client';

import { useSyncExternalStore } from 'react';
import { defaultView, views, viewStorageKey, type ViewId } from '@/lib/views';

const changeEvent = 'viewchange';

function isView(value: string | null): value is ViewId {
  return views.some((view) => view.id === value);
}

function currentView(): ViewId {
  const value = document.documentElement.getAttribute('data-view');
  return isView(value) ? value : defaultView;
}

function applyView(view: ViewId) {
  document.documentElement.setAttribute('data-view', view);
  window.dispatchEvent(new Event(changeEvent));
}

function subscribe(onChange: () => void) {
  // Keeps other open tabs of the site on the same view.
  const onStorage = (event: StorageEvent) => {
    if (event.key === viewStorageKey && isView(event.newValue)) applyView(event.newValue);
  };
  window.addEventListener(changeEvent, onChange);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener('storage', onStorage);
  };
}

function chooseView(view: ViewId) {
  if (view === currentView()) return;
  try {
    localStorage.setItem(viewStorageKey, view);
  } catch {
    // The view still changes for this visit when storage is unavailable.
  }

  const url = new URL(location.href);
  if (url.searchParams.has('view')) {
    url.searchParams.delete('view');
    history.replaceState(history.state, '', url);
  }

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (document.startViewTransition && !reducedMotion) {
    document.startViewTransition(() => applyView(view));
  } else {
    applyView(view);
  }
}

export function ViewSwitcher() {
  const active = useSyncExternalStore(subscribe, currentView, () => defaultView);

  return (
    <div role="group" aria-label="Alege cum arată site-ul" className="view-switcher">
      {views.map((view) => (
        <button
          key={view.id}
          type="button"
          aria-pressed={active === view.id}
          onClick={() => chooseView(view.id)}
        >
          {view.label}
        </button>
      ))}
    </div>
  );
}
