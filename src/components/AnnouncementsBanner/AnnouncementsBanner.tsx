import { useAnnouncements } from '@/graphql/hooks/useAnnouncements'

export default function AnnouncementBanner() {
  const { current, loading } = useAnnouncements()

  if (loading || !current) return null

  return (
    <div className="animate-gradient bg-gradient-to-r from-pink-700 via-orange-500 to-blue-700 text-amber-50 text-sm text-center py-2 px-4">
      <p key={current.id} className="animate-in fade-in duration-500">
        {current.message}
      </p>
    </div>
  )
}
