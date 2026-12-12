// Pure function for Digit 3 (Favourite items): no React, no Firebase.
// Returns a new array with itemId added if absent, or removed if already present.
export function toggleFavouriteList(list, itemId) {
  if (list.includes(itemId)) {
    return list.filter((id) => id !== itemId)
  }
  return [...list, itemId]
}
