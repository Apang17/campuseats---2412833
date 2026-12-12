import { describe, it, expect } from 'vitest'
import { toggleFavouriteList } from '../features.js'

describe('toggleFavouriteList (Digit 3: Favourite items)', () => {
  it('adds an item when it is not in the favourites list', () => {
    const start = ['2412833-m1']
    const next = toggleFavouriteList(start, '2412833-m4')
    expect(next).toEqual(['2412833-m1', '2412833-m4'])
    expect(start).toEqual(['2412833-m1']) // original array not mutated
  })

  it('removes an item when it is already in the favourites list', () => {
    const start = ['2412833-m1', '2412833-m4']
    expect(toggleFavouriteList(start, '2412833-m1')).toEqual(['2412833-m4'])
  })

  it('returns the original list when toggling the same item twice', () => {
    const start = ['2412833-m1']
    const once = toggleFavouriteList(start, '2412833-m8')
    const twice = toggleFavouriteList(once, '2412833-m8')
    expect(twice).toEqual(start)
  })
})
