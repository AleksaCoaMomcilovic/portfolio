import { performContentfulRequest, mapGraphqlAssetToVideo } from "../../lib/contentful";
import type {
  WorkPageContent,
  HeadingBodyGalleryContent,
  HeadingBodyContent,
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
  headingBodyGalleryCollection?: {
    items?: Array<{
      heading?: string | null;
      body?: string | null;
      gallery?: GraphqlAsset | null;
    }>;
  };
  headingBodyCollection?: {
    items?: Array<{
      heading?: string | null;
      body?: string | null;
    }>;
  };
  buttonCollection?: {
    items?: Array<{
      button?: string | null;
    }>;
  };
};

const WORK_PAGE_QUERY = `
  query WorkPage($preview: Boolean = false) {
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
    headingBodyCollection(limit: 1, preview: $preview) {
      items {
        heading
        body
      }
    }
    buttonCollection(limit: 1, preview: $preview) {
      items {
        button
      }
    }
  }
`;

function mapHeadingBodyGalleryContent(
  entry?: WorkPageQueryResult["headingBodyGalleryCollection"]["items"][number],
): HeadingBodyGalleryContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    body: entry.body ?? "",
    video: mapGraphqlAssetToVideo(entry.gallery),
  };
}

function mapHeadingBodyContent(
  entry?: WorkPageQueryResult["headingBodyCollection"]["items"][number],
): HeadingBodyContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    body: entry.body ?? "",
  };
}

const Work = async () => {
  const data = await performContentfulRequest<WorkPageQueryResult>(WORK_PAGE_QUERY);

  const content: WorkPageContent = {
    headingBodyGallery: mapHeadingBodyGalleryContent(
      data.headingBodyGalleryCollection?.items?.[0],
    ),
    buttonLabel: data.buttonCollection?.items?.[0]?.button ?? null,
    headingBody: mapHeadingBodyContent(
      data.headingBodyCollection?.items?.[0],
    ),
  };

  return (
    <main>
      <WorkView content={content} />
    </main>
  );
};

export default Work;
