import { fetchContentful, mapGraphqlAssetToImage } from "../../lib/contentful";
import type {
  WorkPageContent,
  HeadingBodyGalleryContent,
  HeadingGalleryContent,
} from "../../types/pageContent.types";
import WorkView from "./components/WorkView";

type GraphqlAsset = {
  url?: string | null;
  width?: number | null;
  height?: number | null;
  title?: string | null;
  description?: string | null;
};

type WorkPageQueryResult = {
  headingGalleryCollection?: {
    items?: Array<{
      heading?: string | null;
      gallery?: GraphqlAsset | null;
    }>;
  };
  headingBodyGalleryCollection?: {
    items?: Array<{
      heading?: string | null;
      body?: string | null;
      gallery?: GraphqlAsset | null;
    }>;
  };
};

const WORK_PAGE_QUERY = `
  query WorkPage($preview: Boolean = false) {
    headingGalleryCollection(limit: 1, preview: $preview) {
      items {
        heading
        gallery {
          url
          width
          height
          title
          description
        }
      }
    }
    headingBodyGalleryCollection(limit: 1, preview: $preview) {
      items {
        heading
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

function mapHeadingGalleryContent(
  entry?: WorkPageQueryResult["headingGalleryCollection"]["items"][number],
): HeadingGalleryContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    image: mapGraphqlAssetToImage(entry.gallery),
  };
}

function mapHeadingBodyGalleryContent(
  entry?: WorkPageQueryResult["headingBodyGalleryCollection"]["items"][number],
): HeadingBodyGalleryContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    body: entry.body ?? "",
    image: mapGraphqlAssetToImage(entry.gallery),
  };
}

const Work = async () => {
  const data = await fetchContentful<WorkPageQueryResult>(WORK_PAGE_QUERY);

  const content: WorkPageContent = {
    headingGallery: mapHeadingGalleryContent(
      data.headingGalleryCollection?.items?.[0],
    ),
    headingBodyGallery: mapHeadingBodyGalleryContent(
      data.headingBodyGalleryCollection?.items?.[0],
    ),
  };

  return (
    <main>
      <WorkView content={content} />
    </main>
  );
};

export default Work;
