import { performContentfulRequest, mapGraphqlAssetToImage } from "../../../lib/contentful";
import type { HeadingSubheadingBodyGalleryContent } from "../../../types/pageContent.types";
import AboutCView from "./components/AboutCView";

type GraphqlAsset = {
  url?: string | null;
  width?: number | null;
  height?: number | null;
  title?: string | null;
  description?: string | null;
};

type AboutCQueryResult = {
  headingSubheadingBodyGalleryC1Collection?: {
    items?: Array<{
      heading?: string | null;
      subheading?: string | null;
      body?: string | null;
      gallery?: GraphqlAsset | null;
    }>;
  };
};

type AboutCCollection = NonNullable<
  AboutCQueryResult["headingSubheadingBodyGalleryC1Collection"]
>;
type AboutCItem = NonNullable<AboutCCollection["items"]>[number];

const ABOUT_C_QUERY = `
  query AboutC($preview: Boolean = false) {
    headingSubheadingBodyGalleryC1Collection(limit: 1, preview: $preview) {
      items {
        heading
        subheading
        body
        gallery {
          url
          width
          height
          title
          description
        }
      }
    }
  }
`;

function mapAboutCContent(
  entry?: AboutCItem,
): HeadingSubheadingBodyGalleryContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    subheading: entry.subheading ?? "",
    body: entry.body ?? "",
    image: mapGraphqlAssetToImage(entry.gallery),
  };
}

const AboutC = async () => {
  const data = await performContentfulRequest<AboutCQueryResult>(ABOUT_C_QUERY);
  const content = mapAboutCContent(
    data.headingSubheadingBodyGalleryC1Collection?.items?.[0],
  );

  return (
    <main>
      <AboutCView content={content} />
    </main>
  );
};

export default AboutC;
