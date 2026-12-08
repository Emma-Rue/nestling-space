import { createClient } from 'next-sanity'
import { createImageUrlBuilder } from '@sanity/image-url'

// Without a project ID (e.g. a Vercel project missing its env vars) the client
// would throw at import and fail the whole build. Fall back to a placeholder:
// pages already skip Sanity fetches when the env var is absent.
export const hasSanity = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID)
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'missing-project-id'
if (!hasSanity && typeof window === 'undefined') {
  console.warn('[sanity] NEXT_PUBLIC_SANITY_PROJECT_ID is not set; CMS content is disabled.')
}
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  useCdn: true,
})

// Write client with token for mutations (server-side only)
export const writeClient = createClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
})

const builder = createImageUrlBuilder({ projectId, dataset })

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const urlFor = (source: any) => builder.image(source)
