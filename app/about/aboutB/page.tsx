import { performContentfulRequest, mapGraphqlAssetToImage } from "../../../lib/contentful";
import type { HeadingSubheadingBodyGalleryContent } from "../../../types/pageContent.types";
import AboutBView from "./components/AboutBView";

type GraphqlAsset = {
  url?: string | null;
  width?: number | null;
  height?: number | null;
  title?: string | null;
  description?: string | null;
};

type AboutBQueryResult = {
  headingSubheadingBodyGalleryB1Collection?: {
    items?: Array<{
      heading?: string | null;
      subheading?: string | null;
      body?: string | null;
      gallery?: GraphqlAsset | null;
    }>;
  };
};

type AboutBCollection = NonNullable<
  AboutBQueryResult["headingSubheadingBodyGalleryB1Collection"]
>;
type AboutBItem = NonNullable<AboutBCollection["items"]>[number];

const ABOUT_B_QUERY = `
  query AboutB($preview: Boolean = false) {
    headingSubheadingBodyGalleryB1Collection(limit: 1, preview: $preview) {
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

function mapAboutBContent(
  entry?: AboutBItem,
): HeadingSubheadingBodyGalleryContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    subheading: entry.subheading ?? "",
    body: entry.body ?? "",
    image: mapGraphqlAssetToImage(entry.gallery),
  };
}

const AboutB = async () => {
  const data = await performContentfulRequest<AboutBQueryResult>(ABOUT_B_QUERY);
  const content = mapAboutBContent(
    data.headingSubheadingBodyGalleryB1Collection?.items?.[0],
  );

  return (
    <main>
      <AboutBView content={content} />
    </main>
  );
};

export default AboutB;
