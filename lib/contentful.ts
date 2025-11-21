import { createClient } from "contentful";

const space = process.env.CONTENTFUL_SPACE_ID!;
const accessToken = process.env.CONTENTFUL_DELIVERY_TOKEN!;
const environment = process.env.CONTENTFUL_ENVIRONMENT || "master";

const client = createClient({
  space,
  environment,
  accessToken,
});

export async function getHomepageImage() {
  const res = await client.getEntries({
    content_type: "portfolio",
    limit: 1,
    include: 1,
  });

  const entry = res.items[0];
  if (!entry) return null;

  const asset: any = entry.fields.homepage_image;
  if (!asset) return null;

  const file = asset.fields.file;

  return {
    url: "https:" + file.url,
    width: file.details.image.width,
    height: file.details.image.height,
    title: asset.fields.title || "homepage image",
  };
}
