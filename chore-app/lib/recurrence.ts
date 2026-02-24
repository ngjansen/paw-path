import {
  addDays,
  addMonths,
  isWithinInterval,
  parseISO,
  setDate,
  startOfDay,
  getDay,
  isBefore,
  isAfter,
} from 'date-fns'
import type { Chore } from './types'

export function getOccurrencesInRange(chore: Chore, rangeStart: Date, rangeEnd: Date): Date[] {
  const occurrences: Date[] = []
  const choreStart = startOfDay(parseISO(chore.startDate))
  const choreEnd = chore.endDate ? startOfDay(parseISO(chore.endDate)) : null

  // Effective range: intersect with chore's own date bounds
  const effectiveStart = isAfter(choreStart, rangeStart) ? choreStart : rangeStart
  const effectiveEnd = choreEnd && isBefore(choreEnd, rangeEnd) ? choreEnd : rangeEnd

  if (isAfter(effectiveStart, effectiveEnd)) return []

  const { type, interval = 1, daysOfWeek = [], dayOfMonth = 1 } = chore.recurrence

  if (type === 'none') {
    if (isWithinInterval(choreStart, { start: rangeStart, end: rangeEnd })) {
      occurrences.push(choreStart)
    }
    return occurrences
  }

  if (type === 'daily') {
    let cursor = choreStart
    // Fast-forward to effective range start
    while (isBefore(cursor, effectiveStart)) {
      cursor = addDays(cursor, interval)
    }
    while (!isAfter(cursor, effectiveEnd)) {
      occurrences.push(startOfDay(cursor))
      cursor = addDays(cursor, interval)
    }
    return occurrences
  }

  if (type === 'weekly') {
    if (daysOfWeek.length === 0) return []
    // Start from the Sunday of the week containing effectiveStart
    let cursor = startOfDay(effectiveStart)
    // Go back to start of week (Sunday)
    const dayOffset = getDay(cursor)
    cursor = addDays(cursor, -dayOffset)

    const endTime = effectiveEnd.getTime()
    // Safety: prevent infinite loop (max 2 years worth of weeks)
    let iterations = 0
    while (cursor.getTime() <= endTime && iterations < 730) {
      for (const dow of daysOfWeek) {
        const candidate = startOfDay(addDays(cursor, dow))
        if (
          !isBefore(candidate, effectiveStart) &&
          !isAfter(candidate, effectiveEnd)
        ) {
          occurrences.push(candidate)
        }
      }
      cursor = addDays(cursor, 7)
      iterations++
    }
    return occurrences
  }

  if (type === 'monthly') {
    // Start from the month of choreStart or effectiveStart, whichever is later
    let cursor = startOfDay(choreStart)
    const endTime = effectiveEnd.getTime()
    let iterations = 0
    while (cursor.getTime() <= endTime && iterations < 120) {
      // Set to the specified day of this month, clamped to month length
      const candidate = startOfDay(setDate(cursor, Math.min(dayOfMonth, 28)))
      if (
        !isBefore(candidate, effectiveStart) &&
        !isAfter(candidate, effectiveEnd)
      ) {
        occurrences.push(candidate)
      }
      cursor = addMonths(cursor, 1)
      iterations++
    }
    return occurrences
  }

  return occurrences
}
