import { NextResponse } from "next/server"
import { getSanityClient } from "@/sanity/client"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const translationKey = searchParams.get("translationKey")
    const locale = searchParams.get("locale")

    if (!translationKey || !locale) {
      return NextResponse.json(
        { error: "Missing translationKey or locale parameter" },
        { status: 400 }
      )
    }

    const sanity = getSanityClient()
    if (!sanity) {
      return NextResponse.json(
        { error: "Sanity client is not configured" },
        { status: 500 }
      )
    }

    // Query Sanity for the post matching translationKey and target language (locale)
    const post = await sanity.fetch<{ slug: string } | null>(
      `*[_type == "post" && translationKey == $translationKey && language == $locale][0] {
        "slug": slug.current
      }`,
      { translationKey, locale }
    )

    return NextResponse.json({ slug: post?.slug || null })
  } catch (error) {
    console.error("Error fetching post translation:", error)
    return NextResponse.json(
      { error: "Failed to fetch post translation" },
      { status: 500 }
    )
  }
}
