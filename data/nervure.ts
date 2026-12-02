import type { ChartSpec } from 'nervure'
import { sample } from 'nervure/samples'

const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const day = (m: number, d: number) => Date.UTC(2026, m - 1, d)

/** Made-up figures. The key is the i18n key of the title (`nervure.demos.<key>`). */
export const nervureDemos: { key: string, spec: ChartSpec }[] = [
  { key: 'candles', spec: sample('candlestick', 4) },
  { key: 'sankey', spec: sample('sankey', 3) },
  { key: 'chord', spec: sample('chord', 6) },
  { key: 'lines', spec: { type: 'xy', categories: M, legend: true, lines: [{ value: 90, label: '90' }], series: [{ name: '2026', data: [80, 95, 106, 110, 106, 98, 88, 80, 79, 85, 98, 113], curve: 'smooth' }, { name: '2025', data: [70, 82, 91, 94, 91, 84, 76, 70, 69, 74, 85, 97], dashed: true, dots: false }] } },
  { key: 'bars', spec: { type: 'xy', categories: M.slice(0, 8), series: [{ name: '2026', kind: 'bar', data: [40, 49, 56, 59, 57, 51, 45, 40], showLabel: true }] } },
  { key: 'pie', spec: { type: 'pie', center: '99', data: [{ name: 'Search', value: 42 }, { name: 'Direct', value: 31 }, { name: 'Social', value: 18 }, { name: 'E-mail', value: 8 }] } },
  { key: 'radar', spec: { type: 'radar', indicators: ['Speed', 'Range', 'Comfort', 'Price', 'Safety'].map(name => ({ name, max: 100 })), series: [{ name: '2025', values: [60, 70, 55, 80, 40] }, { name: '2026', values: [75, 72, 68, 85, 62] }] } },
  { key: 'gauge', spec: { type: 'gauge', value: 64, target: 80, unit: ' %' } },
  { key: 'treemap', spec: { type: 'treemap', data: [{ name: 'Bread', value: 48 }, { name: 'Fruit', value: 36 }, { name: 'Cheese', value: 27 }, { name: 'Coffee', value: 22 }, { name: 'Tea', value: 17 }, { name: 'Juice', value: 12 }] } },
  { key: 'waterfall', spec: { type: 'waterfall', data: [{ name: 'Start', value: 120, total: true }, { name: 'New', value: 45 }, { name: 'Upsell', value: 18 }, { name: 'Lost', value: -32 }, { name: 'End', value: 151, total: true }] } },
  { key: 'heatmap', spec: { type: 'heatmap', rows: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], columns: ['8 h', '10 h', '12 h', '14 h', '16 h'], labels: true, color: '#2a9d8f', values: [[2, 5, 9, 7, 4], [3, 6, 11, 8, 5], [2, 7, 14, 9, 6], [4, 8, 12, 10, 7], [5, 9, 10, 6, 3]] } },
  { key: 'timeline', spec: { type: 'timeline', rows: ['Design', 'Build', 'Launch'], bars: [{ row: 'Design', start: day(1, 12), end: day(3, 5) }, { row: 'Build', start: day(2, 20), end: day(6, 15) }, { row: 'Launch', start: day(6, 10), end: day(7, 30) }] } },
  { key: 'bars3d', spec: sample('bars3d', 2) },
  { key: 'calendarHeat', spec: sample('calendar', 2) },
  { key: 'pipe', spec: sample('pipeline', 5) },
  { key: 'pitch', spec: sample('pitch', 3) },
  { key: 'heart', spec: sample('organ', 2) },
  { key: 'ranking', spec: sample('ranking', 4) },
  { key: 'gantt', spec: sample('gantt', 3) },
  { key: 'glucose', spec: sample('glucose', 2) },
  { key: 'metro', spec: sample('metro', 2) },
]
