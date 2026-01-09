import { createClient, type Entry, type Asset } from "contentful";

const space = process.env.CONTENTFUL_SPACE_ID!;
const accessToken = process.env.CONTENTFUL_DELIVERY_TOKEN!;
const environment = process.env.CONTENTFUL_ENVIRONMENT || "master";

export const contentfulClient = createClient({
  space,
  environment,
  accessToken,
});

// Small helper to normalize Contentful Asset -> {url, width, height, alt}
export function mapAssetToImage(asset?: Asset) {
  if (!asset) return null;

  const file = (asset.fields as any)?.file;
  if (!file?.url) return null;

  const details = file.details?.image;

  return {
    url: file.url.startsWith("//")
      ? `https:${file.url}`
      : file.url.startsWith("http")
      ? file.url
      : `https:${file.url}`,
    width: details?.width ?? null,
    height: details?.height ?? null,
    alt:
      (asset.fields as any)?.description || (asset.fields as any)?.title || "",
    title: (asset.fields as any)?.title || "",
  };
}
