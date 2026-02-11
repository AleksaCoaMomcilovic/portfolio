import { performContentfulRequest, mapGraphqlAssetToVideo } from "../lib/contentful";
import type {
  BodyContent,
  GalleryContent,
  HeadingSubheadingBodyContent,
  HeadingSubheadingBodyButtonContent,
  HomePageContent,
} from "../types/pageContent.types";
import HomeView from "./home/HomeView";

type HomePageQueryResult = {
  galleryHomeCollection?: {
    items?: Array<{
      gallery?: {
        url?: string | null;
        title?: string | null;
        description?: string | null;
      } | null;
    }>;
  };
  headingSubheadingBodyHomeCollection?: {
    items?: Array<{
      heading?: string | null;
      subheading?: string | null;
      body?: string | null;
    }>;
  };
  headingSubheadingBodyButtonHomeCollection?: {
    items?: Array<{
      heading?: string | null;
      subheading?: string | null;
      body?: string | null;
      button?: string | null;
    }>;
  };
  bodyHomeCollection?: {
    items?: Array<{
      body?: string | null;
    }>;
  };
};

type HomeGalleryCollection = NonNullable<
  HomePageQueryResult["galleryHomeCollection"]
>;
type HomeGalleryItem = NonNullable<HomeGalleryCollection["items"]>[number];
type HomeHeadingSubheadingBodyCollection = NonNullable<
  HomePageQueryResult["headingSubheadingBodyHomeCollection"]
>;
type HomeHeadingSubheadingBodyItem = NonNullable<
  HomeHeadingSubheadingBodyCollection["items"]
>[number];
type HomeHeadingSubheadingBodyButtonCollection = NonNullable<
  HomePageQueryResult["headingSubheadingBodyButtonHomeCollection"]
>;
type HomeHeadingSubheadingBodyButtonItem = NonNullable<
  HomeHeadingSubheadingBodyButtonCollection["items"]
>[number];
type HomeBodyCollection = NonNullable<HomePageQueryResult["bodyHomeCollection"]>;
type HomeBodyItem = NonNullable<HomeBodyCollection["items"]>[number];

const HOME_PAGE_QUERY = `
  query HomePage($preview: Boolean = false) {
    galleryHomeCollection(limit: 1, preview: $preview) {
      items {
        gallery {
          url
          title
          description
        }
      }
    }
    headingSubheadingBodyHomeCollection(limit: 1, preview: $preview) {
      items {
        heading
        subheading
        body
      }
    }
    headingSubheadingBodyButtonHomeCollection(limit: 1, preview: $preview) {
      items {
        heading
        subheading
        body
        button
      }
    }
    bodyHomeCollection(limit: 1, preview: $preview) {
      items {
        body
      }
    }
  }
`;

function mapHeadingSubheadingBodyContent(
  entry?: HomeHeadingSubheadingBodyItem,
): HeadingSubheadingBodyContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    subheading: entry.subheading ?? "",
    body: entry.body ?? "",
  };
}

function mapHeadingSubheadingBodyButtonContent(
  entry?: HomeHeadingSubheadingBodyButtonItem,
): HeadingSubheadingBodyButtonContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    subheading: entry.subheading ?? "",
    body: entry.body ?? "",
    button: entry.button ?? "",
  };
}

function mapBodyContent(
  entry?: HomeBodyItem,
): BodyContent | null {
  if (!entry) return null;

  return {
    body: entry.body ?? "",
  };
}

function mapGalleryContent(
  entry?: HomeGalleryItem,
): GalleryContent | null {
  if (!entry) return null;

  return {
    video: mapGraphqlAssetToVideo(entry.gallery),
  };
}

const Home = async () => {
  const data = await performContentfulRequest<HomePageQueryResult>(HOME_PAGE_QUERY);

  const content: HomePageContent = {
    galleryHome: mapGalleryContent(
      data.galleryHomeCollection?.items?.[0],
    ),
    headingSubheadingBodyHome: mapHeadingSubheadingBodyContent(
      data.headingSubheadingBodyHomeCollection?.items?.[0],
    ),
    headingSubheadingBodyButtonHome: mapHeadingSubheadingBodyButtonContent(
      data.headingSubheadingBodyButtonHomeCollection?.items?.[0],
    ),
    bodyHome: mapBodyContent(
      data.bodyHomeCollection?.items?.[0],
    ),
  };

  return (
    <main>
      <HomeView content={content} />
    </main>
  );
};

export default Home;
