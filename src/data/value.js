const DEFAULT_VALUE_CATEGORY = 'principle'

export const VALUE_CATEGORY_ORDER = [
  'service',
  'problem',
  'benefit',
  'principle',
]

export function getValueItems(items, category) {
  return items.filter(
    (item) => (item.category || DEFAULT_VALUE_CATEGORY) === category,
  )
}
