import { gql } from '@apollo/client'

// Used by WorkList (homepage) + ProjectDetail (next-project navigation).
// Keeping the same query document ensures Apollo serves the second call from cache.
// Used by ProjectDetail + EditionDetail for next-edition navigation.
export const GET_EDITIONS = gql`
  query GetEditions {
    editions {
      nodes {
        title
        slug
        databaseId
        editionFields {
          editionNumber
          parentProject {
            nodes {
              ... on Project { slug }
            }
          }
        }
      }
    }
  }
`

// Single items (used mainly for video — one Archive Item post per file)
export const GET_ARCHIVE_ITEMS = gql`
  query GetArchiveItems {
    archiveItems(first: 200) {
      nodes {
        archiveFields {
          media {
            node {
              sourceUrl
              mediaItemUrl
              mimeType
              altText
            }
          }
        }
      }
    }
  }
`

// Bulk images — the "Archive" page's Gutenberg Gallery block. Images can be
// picked from the existing media library (not just freshly uploaded), so their
// post_parent may not point at this page — fetch by explicit ID instead of parentIn.
export const GET_ARCHIVE_PAGE = gql`
  query GetArchivePage {
    page(id: "archive", idType: URI) {
      content
    }
  }
`

export const GET_ARCHIVE_PAGE_MEDIA = gql`
  query GetArchivePageMedia($ids: [ID]!) {
    mediaItems(first: 200, where: { in: $ids }) {
      nodes {
        databaseId
        sourceUrl
        mediaItemUrl
        mimeType
        altText
      }
    }
  }
`

// Home hero media — single File field on the "Home" page, same pattern as
// Archive Item's media field. mimeType tells the frontend whether to render
// an <img> (image/gif) or a <video>, so this works for either without any
// extra "type" field to keep in sync.
export const GET_HOME_MEDIA = gql`
  query GetHomeMedia {
    page(id: "home", idType: URI) {
      homeFields {
        media {
          node {
            sourceUrl
            mediaItemUrl
            mimeType
            altText
          }
        }
        mediamobile {
          node {
            sourceUrl
            mediaItemUrl
            mimeType
            altText
          }
        }
      }
    }
  }
`

export const GET_PROJECTS = gql`
  query GetProjects {
    projects(first: 100, where: { orderby: { field: DATE, order: ASC } }) {
      nodes {
        title
        slug
        projectFields {
          year
        }
        projectTags {
          nodes {
            name
          }
        }
      }
    }
  }
`

// DOMENICA bio — "bio" Textarea field in the same ACF group as the Home media
// (homeFields, on the "Home" page). Kept in its own query, separate from
// GET_HOME_MEDIA, so that if the field is missing in WP only the bio falls
// back to the default text instead of the Home media failing too.
export const GET_BIO = gql`
  query GetBio {
    page(id: "home", idType: URI) {
      homeFields {
        bio
      }
    }
  }
`
