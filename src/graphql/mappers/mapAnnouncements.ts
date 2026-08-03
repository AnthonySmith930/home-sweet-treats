import type { GetAnnouncementsQuery } from '@/graphql/generated/graphql'

type AnnouncementNode =
  GetAnnouncementsQuery['metaobjects']['edges'][number]['node']

export interface Announcement {
  id: string
  message: string
}

export function mapAnnouncement(node: AnnouncementNode): Announcement | null {
  const isActive = node.isActive?.value === 'true'
  if (!isActive || !node.message?.value) return null

  return {
    id: node.id,
    message: node.message.value
  }
}
