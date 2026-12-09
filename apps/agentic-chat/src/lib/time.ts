import dayjs from 'dayjs'

export function formatTimestamp(timestamp: number): string {
  return dayjs.unix(timestamp).format('MMMM D, YYYY')
}

export function formatShortTimestamp(timestamp: number): string {
  const date = dayjs.unix(timestamp)
  const now = dayjs()
  const diffMins = now.diff(date, 'minute')
  const diffHours = now.diff(date, 'hour')
  const diffDays = now.diff(date, 'day')

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 30) return `${diffDays}d ago`

  return date.format('MMM D')
}
