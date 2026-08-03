import { graphql } from '@/graphql/generated'

export const getAnnouncementsQuery = graphql(`
  query GetAnnouncements {
    metaobjects(type: "announcements", first: 20) {
      edges {
        node {
          id
          message: field(key: "message") {
            value
          }
          isActive: field(key: "isActive") {
            value
          }
        }
      }
    }
  }
`)
