import { performContentfulRequest, mapGraphqlAssetToImage } from "../../../lib/contentful";
import type { HeadingSubheadingBodyGalleryContent } from "../../../types/pageContent.types";
import AboutAView from "./components/AboutAView";

type GraphqlAsset = {
  url?: string | null;
  width?: number | null;
  height?: number | null;
  title?: string | null;
  description?: string | null;
};

type AboutAQueryResult = {
  headingSubheadingBodyGalleryA1Collection?: {
    items?: Array<{
      heading?: string | null;
      subheading?: string | null;
      body?: string | null;
      gallery?: GraphqlAsset | null;
    }>;
  };
};

type AboutACollection = NonNullable<
  AboutAQueryResult["headingSubheadingBodyGalleryA1Collection"]
>;
type AboutAItem = NonNullable<AboutACollection["items"]>[number];

const ABOUT_A_QUERY = `
  query AboutA($preview: Boolean = false) {
    headingSubheadingBodyGalleryA1Collection(limit: 1, preview: $preview) {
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

function mapAboutAContent(
  entry?: AboutAItem,
): HeadingSubheadingBodyGalleryContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    subheading: entry.subheading ?? "",
    body: entry.body ?? "",
    image: mapGraphqlAssetToImage(entry.gallery),
  };
}

const AboutA = async () => {
  const data = await performContentfulRequest<AboutAQueryResult>(ABOUT_A_QUERY);
  const content = mapAboutAContent(
    data.headingSubheadingBodyGalleryA1Collection?.items?.[0],
  );

  return (
    <main>
      <AboutAView content={content} />
    </main>
  );
};

export default AboutA;
