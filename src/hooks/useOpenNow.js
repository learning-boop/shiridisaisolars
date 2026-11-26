import { useEffect, useState } from 'react'

/** True during business hours in India (Mon–Sat 9:30 AM – 6:30 PM IST); rechecks every minute. */
function isOpen() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  )
  const mins = Number(parts.hour) * 60 + Number(parts.minute)
  return parts.weekday !== 'Sun' && mins >= 9 * 60 + 30 && mins < 18 * 60 + 30
}

export function useOpenNow() {
  const [open, setOpen] = useState(isOpen)
  useEffect(() => {
    const id = setInterval(() => setOpen(isOpen()), 60_000)
    return () => clearInterval(id)
  }, [])
  return open
}
