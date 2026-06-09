import { createClient, type SanityClient } from "next-sanity"

export function getSanityClient(): SanityClient | null {
  const projectId = process.env.SANITY_STUDIO_PROJECT_ID
  const dataset = process.env.SANITY_STUDIO_DATASET

  if (!projectId || !dataset) {
    return null
  }

  return createClient({
    projectId,
    dataset,
    apiVersion: "2024-01-01",
    useCdn: true,
  })
}
