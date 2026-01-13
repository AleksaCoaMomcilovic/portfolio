import type { ContentfulImage } from "../types/pageContent.types";

const space = process.env.CONTENTFUL_SPACE_ID;
const accessToken = process.env.CONTENTFUL_DELIVERY_TOKEN;
const environment = process.env.CONTENTFUL_ENVIRONMENT || "master";

if (!space || !accessToken) {
  throw new Error(
    "Missing Contentful environment variables: CONTENTFUL_SPACE_ID or CONTENTFUL_DELIVERY_TOKEN.",
  );
}

const contentfulGraphqlEndpoint = `https://graphql.contentful.com/content/v1/spaces/${space}/environments/${environment}`;

type ContentfulGraphqlResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

type GraphqlAsset = {
  url?: string | null;
  width?: number | null;
  height?: number | null;
  title?: string | null;
  description?: string | null;
};

export async function fetchContentful<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  const response = await fetch(contentfulGraphqlEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Contentful GraphQL error: ${response.status}`);
  }

  const payload = (await response.json()) as ContentfulGraphqlResponse<T>;

  if (payload.errors?.length) {
    const messages = payload.errors.map((error) => error.message).join("; ");
    throw new Error(`Contentful GraphQL errors: ${messages}`);
  }

  if (!payload.data) {
    throw new Error("Contentful GraphQL response missing data.");
  }

  return payload.data;
}

export function mapGraphqlAssetToImage(
  asset?: GraphqlAsset | null,
): ContentfulImage | null {
  if (!asset?.url) return null;

  const url = asset.url.startsWith("//")
    ? `https:${asset.url}`
    : asset.url.startsWith("http")
    ? asset.url
    : `https:${asset.url}`;

  return {
    url,
    width: asset.width ?? null,
    height: asset.height ?? null,
    alt: asset.description || asset.title || "",
    title: asset.title || "",
  };
}
