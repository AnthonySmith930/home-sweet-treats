import { useEffect, useState } from 'react'
import { useQuery } from 'urql'
import { getAnnouncementsQuery } from '@/graphql/queries/getAnnouncements'
import {
  mapAnnouncement,
  type Announcement
} from '@/graphql/mappers/mapAnnouncements'

const CYCLE_INTERVAL_MS = 5000

export function useAnnouncements() {
  const [result] = useQuery({ query: getAnnouncementsQuery })
  const { data, fetching } = result

  const announcements: Announcement[] =
    data?.metaobjects.edges
      .map(({ node }) => mapAnnouncement(node))
      .filter((a): a is Announcement => a !== null) ?? []

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (announcements.length < 2) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length)
    }, CYCLE_INTERVAL_MS)

    return () => clearInterval(interval)
  }, [announcements.length])

  return {
    current: announcements[currentIndex] ?? null,
    loading: fetching
  }
}
