import { performContentfulRequest, mapGraphqlAssetToImage } from "../../lib/contentful";
import type {
  AboutPageContent,
  HeadingSubheadingBodyGalleryContent,
} from "../../types/pageContent.types";
import AboutView from "./components/AboutView";

type GraphqlAsset = {
  url?: string | null;
  width?: number | null;
  height?: number | null;
  title?: string | null;
  description?: string | null;
};

type AboutPageQueryResult = {
  headingSubheadingBodyGalleryACollection?: {
    items?: Array<{
      heading?: string | null;
      subheading?: string | null;
      body?: string | null;
      gallery?: GraphqlAsset | null;
    }>;
  };
  headingSubheadingBodyGalleryBCollection?: {
    items?: Array<{
      heading?: string | null;
      subheading?: string | null;
      body?: string | null;
      gallery?: GraphqlAsset | null;
    }>;
  };
  headingSubheadingBodyGalleryCCollection?: {
    items?: Array<{
      heading?: string | null;
      subheading?: string | null;
      body?: string | null;
      gallery?: GraphqlAsset | null;
    }>;
  };
  buttonAboutCollection?: {
    items?: Array<{
      button?: string | null;
    }>;
  };
};

const ABOUT_PAGE_QUERY = `
  query AboutPage($preview: Boolean = false) {
    headingSubheadingBodyGalleryACollection(limit: 1, preview: $preview) {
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
    headingSubheadingBodyGalleryBCollection(limit: 1, preview: $preview) {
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
    headingSubheadingBodyGalleryCCollection(limit: 1, preview: $preview) {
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
    buttonAboutCollection(limit: 1, preview: $preview) {
      items {
        button
      }
    }
  }
`;

type HeadingSubheadingBodyGalleryEntry = {
  heading?: string | null;
  subheading?: string | null;
  body?: string | null;
  gallery?: GraphqlAsset | null;
};

function mapHeadingSubheadingBodyGalleryContent(
  entry?: HeadingSubheadingBodyGalleryEntry,
): HeadingSubheadingBodyGalleryContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    body: entry.body ?? "",
    subheading: entry.subheading ?? "",
    image: mapGraphqlAssetToImage(entry.gallery),
  };
}

const About = async () => {
  const data = await performContentfulRequest<AboutPageQueryResult>(ABOUT_PAGE_QUERY);

  const content: AboutPageContent = {
    aboutSectionA: mapHeadingSubheadingBodyGalleryContent(
      data.headingSubheadingBodyGalleryACollection?.items?.[0],
    ),
    aboutSectionB: mapHeadingSubheadingBodyGalleryContent(
      data.headingSubheadingBodyGalleryBCollection?.items?.[0],
    ),
    aboutSectionC: mapHeadingSubheadingBodyGalleryContent(
      data.headingSubheadingBodyGalleryCCollection?.items?.[0],
    ),
    aboutButtonLabel: data.buttonAboutCollection?.items?.[0]?.button ?? null,
  };

  return (
    <main>
      <AboutView content={content} />
    </main>
  );
};

export default About;
