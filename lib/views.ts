/**
 * The site has one set of content and several ways of presenting it.
 * The active view is the `data-view` attribute on <html>; each view is styled
 * in app/views/<id>.css. No attribute means the original view.
 */
export const views = [
  { id: 'original', label: 'Original' },
  { id: 'magazin', label: 'Magazin' },
  { id: 'editor', label: 'Editor' }
] as const;

export type ViewId = (typeof views)[number]['id'];

export const defaultView: ViewId = 'original';
export const viewStorageKey = 'ladoipasideit-view';

/**
 * Runs before first paint so a returning visitor never sees the wrong view.
 * `?view=magazin` in a link opens that view and remembers it.
 */
export const viewInitScript = `(function(){try{
var ids=${JSON.stringify(views.map((view) => view.id))},key=${JSON.stringify(viewStorageKey)},saved=null;
var asked=new URLSearchParams(location.search).get('view');
try{saved=localStorage.getItem(key)}catch(e){}
var view=ids.indexOf(asked)>-1?asked:ids.indexOf(saved)>-1?saved:${JSON.stringify(defaultView)};
document.documentElement.setAttribute('data-view',view);
if(view===asked){try{localStorage.setItem(key,view)}catch(e){}}
}catch(e){}})();`;
