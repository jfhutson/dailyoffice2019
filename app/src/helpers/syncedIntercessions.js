/*
  Synced intercessions
  ====================
  My intercessions (helpers/intercessions.js) as part of what follows the
  reader's account (helpers/syncedSettings.js). Each item is a value of its
  own, so lists kept on two devices are combined and only a change to the same
  item has to give way:
    intercession.<id>      the item as JSON, or '' once it was removed
    intercessions.order    the ids in the list's order, as JSON
    intercessions.<name>   the list's other settings, as JSON

  The account keeps them all in one value, 'myIntercessions': firestore.rules
  limits how many values an account can have.
*/
import {
  STORAGE_KEY,
  normalizeItem,
  normalizeList,
  readStoredList,
  replaceList,
} from '@/helpers/intercessions';

const ITEM_PREFIX = 'intercession.';
const LIST_PREFIX = 'intercessions.';
const ORDER = `${LIST_PREFIX}order`;

export const isIntercessionName = (name) =>
  name.startsWith(ITEM_PREFIX) || name.startsWith(LIST_PREFIX);

/** Items and their order: two lists are combined, so these never conflict. */
export const isIntercessionItem = (name) =>
  name.startsWith(ITEM_PREFIX) || name === ORDER;

// Without the empty fields, so that a field added later changes nothing.
function itemValue(item) {
  return JSON.stringify(
    Object.fromEntries(
      Object.entries(item).filter(
        ([field, value]) => field !== 'id' && value?.length
      )
    )
  );
}

function parse(value) {
  try {
    return JSON.parse(value);
  } catch {
    return undefined;
  }
}

function listDefaults() {
  return Object.entries(normalizeList(null)).filter(([key]) => key !== 'items');
}

/**
 * This device's list, as { name: value }. An item in `base` (what was last
 * synced) that is no longer in the list was removed here. A setting still at
 * its default counts only once it was synced, or a new device's defaults
 * would replace what the reader chose elsewhere.
 */
export function readIntercessions(base = {}) {
  // From storage: another tab may have just changed it. With nothing stored
  // (never used, or cleared by the system) nothing was removed either.
  const list = readStoredList();
  if (!list) return {};
  const values = {};
  for (const name of Object.keys(base)) {
    if (name.startsWith(ITEM_PREFIX)) values[name] = '';
  }
  for (const item of list.items)
    values[ITEM_PREFIX + item.id] = itemValue(item);
  for (const [key, standard] of listDefaults()) {
    const name = LIST_PREFIX + key;
    if (list[key] !== standard || name in base) {
      values[name] = JSON.stringify(list[key]);
    }
  }
  if (list.items.length || ORDER in base) {
    values[ORDER] = JSON.stringify(list.items.map((item) => item.id));
  }
  return values;
}

/** Saves { name: value } in this device's list. */
export function writeIntercessions(values) {
  const { items, ...settings } = readStoredList() || normalizeList(null);
  const byId = new Map(items.map((item) => [item.id, item]));
  for (const [name, value] of Object.entries(values)) {
    if (name.startsWith(ITEM_PREFIX)) {
      const id = name.slice(ITEM_PREFIX.length);
      const fields = value && parse(value);
      if (!value) byId.delete(id);
      else if (fields) byId.set(id, normalizeItem({ ...fields, id }));
    } else if (name !== ORDER) {
      settings[name.slice(LIST_PREFIX.length)] = parse(value);
    }
  }
  let list = [...byId.values()];
  const order = parse(values[ORDER] || '');
  if (Array.isArray(order)) {
    const place = new Map(order.map((id, index) => [id, index]));
    // Items the order doesn't know yet go last.
    const placeOf = ({ id }) => place.get(id) ?? order.length;
    list = list.sort((a, b) => placeOf(a) - placeOf(b));
  }
  const saved = replaceList({ ...settings, items: list });
  // No room to save: were this sync to count, the items missing here would
  // look removed at the next one.
  if (!saved && readStoredList()) {
    throw new Error("The intercessions couldn't be saved.");
  }
}

/** The account's values as stored, made one flat { name: { v, t } }. */
export function unpackIntercessions({ [STORAGE_KEY]: packed, ...values }) {
  return { ...values, ...packed };
}

/** The reverse of unpackIntercessions. */
export function packIntercessions(values) {
  const packed = {};
  const rest = {};
  for (const [name, entry] of Object.entries(values)) {
    (isIntercessionName(name) ? packed : rest)[name] = entry;
  }
  return Object.keys(packed).length ? { ...rest, [STORAGE_KEY]: packed } : rest;
}
