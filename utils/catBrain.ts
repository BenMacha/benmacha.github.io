/**
 * Brain of the pixel cat walking along the bottom of the page (PixelCat.vue), after the cat of lesvlogsdundev.com:
 * it walks left or right, turns around at the edges, then rests (sits, grooms or naps) after a random number of steps.
 *
 * Sprite sheet /images/pixel-cat.png: 4 frames per row, 8 rows. 0 walk down, 1 walk right, 2 walk up, 3 walk left,
 * 4 sit down, 5 groom, 6 lie down, 7 sleep.
 */

export type CatRest = 'sit' | 'groom' | 'nap'

export interface CatState {
  x: number
  dir: 1 | -1
  mode: 'walk' | 'rest'
  rest: CatRest
  frame: number
  /** Steps or rest frames left before the next change. */
  left: number
}

export const CAT_STEP = 3

const between = (min: number, max: number, rnd: () => number) => Math.round(min + rnd() * (max - min))

export const initialCat = (x: number, rnd: () => number = Math.random): CatState => ({
  x, dir: rnd() < 0.5 ? 1 : -1, mode: 'walk', rest: 'sit', frame: 0, left: between(30, 200, rnd),
})

export function nextCat(s: CatState, width: number, size: number, rnd: () => number = Math.random): CatState {
  if (s.mode === 'walk') {
    let { x, dir } = s
    x += CAT_STEP * dir
    if (x > width - size) { x = width - size; dir = -1 }
    if (x < 0) { x = 0; dir = 1 }
    if (s.left <= 1) {
      const t = rnd()
      const rest: CatRest = t < 0.4 ? 'sit' : t < 0.7 ? 'groom' : 'nap'
      return { ...s, x, dir, mode: 'rest', rest, frame: 0, left: rest === 'nap' ? between(150, 400, rnd) : between(30, 120, rnd) }
    }
    return { ...s, x, dir, frame: (s.frame + 1) % 4, left: s.left - 1 }
  }
  if (s.left <= 1) return { ...s, mode: 'walk', dir: rnd() < 0.5 ? 1 : -1, frame: 0, left: between(30, 200, rnd) }
  return { ...s, frame: s.frame + 1, left: s.left - 1 }
}

/** Sprite cell to show: [column, row]. */
export function catCell(s: CatState): [number, number] {
  if (s.mode === 'walk') return [s.frame % 4, s.dir > 0 ? 1 : 3]
  if (s.rest === 'sit') return [Math.min(s.frame, 3), 4]
  if (s.rest === 'groom') return [s.frame % 4, 5]
  // Lies down (row 6), then sleeps breathing slowly (row 7, first two frames; the last two show it waking up).
  return s.frame < 4 ? [s.frame, 6] : [Math.floor(s.frame / 6) % 2, 7]
}
