// Dropdowns in the guides' examples: a combobox button with its listbox inside .dn-select (see the style
// skill's menu.md). Focus stays on the button; aria-activedescendant and .is-highlighted mark the option in view.
let open = null; // { button, list, index }
let typed = '', typedAt = 0;

const options = list => [...list.querySelectorAll('[role="option"]:not([aria-disabled="true"])')];
const listOf = button => button.parentElement.querySelector(':scope > [role="listbox"]');

let ids = 0;
function highlight(index) {
  const items = options(open.list);
  if (!items.length) return;
  open.index = (index + items.length) % items.length;
  items.forEach((item, i) => item.classList.toggle('is-highlighted', i === open.index));
  const item = items[open.index];
  if (!item.id) item.id = `dn-option-${++ids}`;
  open.button.setAttribute('aria-activedescendant', item.id);
  item.scrollIntoView({ block: 'nearest' });
}

// Lists, tables and dialogs clip their content, so the open list goes to the top layer (popover) and is
// placed against the field: below it, as wide as it, flipped above or to the right edge when it doesn't fit.
const popover = typeof HTMLElement.prototype.showPopover === 'function';

function place(button, list) {
  list.classList.remove('is-above', 'is-end');
  const field = button.getBoundingClientRect(), margin = 8;
  const offset = parseFloat(getComputedStyle(list).getPropertyValue('--menu-offset')) || 4;
  if (popover) {
    list.style.minWidth = `${field.width}px`;
    const { width, height } = list.getBoundingClientRect();
    const above = field.bottom + offset + height > innerHeight - margin && field.top - offset - height > margin;
    const end = field.left + width > innerWidth - margin;
    list.style.top = `${above ? field.top - offset - height : field.bottom + offset}px`;
    list.style.left = `${end ? Math.max(margin, field.right - width) : field.left}px`;
    list.classList.toggle('is-above', above);
    list.classList.toggle('is-end', end);
    return;
  }
  const panel = list.getBoundingClientRect();
  if (panel.bottom > innerHeight - margin && field.top - panel.height > margin) list.classList.add('is-above');
  if (panel.right > innerWidth - margin) list.classList.add('is-end');
}

function show(button) {
  const list = listOf(button);
  if (!list) return;
  if (open) close();
  list.hidden = false;
  if (popover) {
    list.popover = 'manual';
    list.showPopover();
  }
  button.setAttribute('aria-expanded', 'true');
  open = { button, list, index: 0 };
  place(button, list);
  const items = options(list);
  highlight(Math.max(0, items.findIndex(item => item.getAttribute('aria-selected') === 'true')));
}

function close({ focus = false } = {}) {
  if (!open) return;
  const { button, list } = open;
  if (popover && list.matches(':popover-open')) list.hidePopover();
  list.hidden = true;
  button.setAttribute('aria-expanded', 'false');
  button.removeAttribute('aria-activedescendant');
  for (const item of list.querySelectorAll('.is-highlighted')) item.classList.remove('is-highlighted');
  open = null;
  if (focus) button.focus();
}

function choose(item) {
  const { button, list } = open;
  for (const option of list.querySelectorAll('[role="option"]')) option.setAttribute('aria-selected', String(option === item));
  button.textContent = item.querySelector('.dn-menu-label')?.textContent ?? item.textContent;
  close({ focus: true });
}

document.addEventListener('click', event => {
  const button = event.target.closest?.('.dn-select > button[role="combobox"]');
  if (button) {
    if (open?.button === button) close();
    else show(button);
    return;
  }
  const item = open && event.target.closest?.('[role="option"]');
  if (item && open.list.contains(item) && item.getAttribute('aria-disabled') !== 'true') { choose(item); return; }
  if (open && !open.list.contains(event.target)) close();
});

// Pressing on the list must not take focus from the button, or focusout would close it before the click.
document.addEventListener('mousedown', event => {
  if (open && open.list.contains(event.target)) event.preventDefault();
});

document.addEventListener('pointermove', event => {
  const item = open && event.target.closest?.('[role="option"]');
  if (item && open.list.contains(item)) {
    const index = options(open.list).indexOf(item);
    if (index >= 0 && index !== open.index) highlight(index);
  }
});

document.addEventListener('keydown', event => {
  const button = event.target.closest?.('.dn-select > button[role="combobox"]');
  if (!button) return;
  const isOpen = open?.button === button;
  const key = event.key;
  if (!isOpen) {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
      event.preventDefault();
      show(button);
      if (key === 'ArrowUp' && !listOf(button)?.querySelector('[aria-selected="true"]')) highlight(-1);
    }
    return;
  }
  const items = options(open.list);
  if (key === 'ArrowDown') highlight(open.index + 1);
  else if (key === 'ArrowUp') highlight(open.index - 1);
  else if (key === 'Home') highlight(0);
  else if (key === 'End') highlight(items.length - 1);
  else if (key === 'Enter' || key === ' ') choose(items[open.index]);
  else if (key === 'Escape') close();
  else if (key === 'Tab') { close(); return; }
  else if (key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
    // Type to jump: letters typed within a second build one prefix.
    const now = performance.now();
    typed = now - typedAt < 1000 ? typed + key : key;
    typedAt = now;
    const text = item => (item.querySelector('.dn-menu-label')?.textContent ?? item.textContent).trim().toLowerCase();
    const start = typed.length === 1 ? open.index + 1 : open.index;
    const order = items.map((_, i) => (start + i) % items.length);
    const match = order.find(i => text(items[i]).startsWith(typed.toLowerCase()));
    if (match !== undefined) highlight(match);
  } else return;
  event.preventDefault();
});

// Focus leaving the button (and not into the list) closes it, like Tab.
document.addEventListener('focusout', event => {
  if (open && event.target === open.button && !open.list.contains(event.relatedTarget)) {
    // A click on an option blurs the button first; let that click finish.
    setTimeout(() => { if (open && document.activeElement !== open.button) close(); }, 0);
  }
});
addEventListener('resize', () => close());
// The open list is fixed in place, so scrolling the page (not the list itself) closes it.
document.addEventListener('scroll', event => { if (open && !open.list.contains(event.target)) close(); }, true);
