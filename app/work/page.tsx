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
  headingBodyGalleryIonCollection?: {
    items?: Array<{
      heading?: string | null;
      body?: string | null;
      gallery?: GraphqlAsset | null;
    }>;
  };
  headingBodyGalleryWaterfrontCollection?: {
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
  headingBodyIonCollection?: {
    items?: Array<{
      heading?: string | null;
      body?: string | null;
    }>;
  };
  headingBodyWaterfrontCollection?: {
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

type WorkHeadingBodyGalleryCollection = NonNullable<
  WorkPageQueryResult["headingBodyGalleryCollection"]
>;
type WorkHeadingBodyGalleryItem = NonNullable<
  WorkHeadingBodyGalleryCollection["items"]
>[number];
type WorkHeadingBodyGalleryIonCollection = NonNullable<
  WorkPageQueryResult["headingBodyGalleryIonCollection"]
>;
type WorkHeadingBodyGalleryIonItem = NonNullable<
  WorkHeadingBodyGalleryIonCollection["items"]
>[number];
type WorkHeadingBodyGalleryWaterfrontCollection = NonNullable<
  WorkPageQueryResult["headingBodyGalleryWaterfrontCollection"]
>;
type WorkHeadingBodyGalleryWaterfrontItem = NonNullable<
  WorkHeadingBodyGalleryWaterfrontCollection["items"]
>[number];
type WorkHeadingBodyCollection = NonNullable<
  WorkPageQueryResult["headingBodyCollection"]
>;
type WorkHeadingBodyItem = NonNullable<WorkHeadingBodyCollection["items"]>[number];
type WorkHeadingBodyIonCollection = NonNullable<
  WorkPageQueryResult["headingBodyIonCollection"]
>;
type WorkHeadingBodyIonItem = NonNullable<
  WorkHeadingBodyIonCollection["items"]
>[number];
type WorkHeadingBodyWaterfrontCollection = NonNullable<
  WorkPageQueryResult["headingBodyWaterfrontCollection"]
>;
type WorkHeadingBodyWaterfrontItem = NonNullable<
  WorkHeadingBodyWaterfrontCollection["items"]
>[number];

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
    headingBodyGalleryIonCollection(limit: 1, preview: $preview) {
      items {
        heading
        body
        gallery {
          url
          title
          description
        }
      }
    }
    headingBodyGalleryWaterfrontCollection(limit: 1, preview: $preview) {
      items {
        heading
        body
        gallery {
          url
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
    headingBodyIonCollection(limit: 1, preview: $preview) {
      items {
        heading
        body
      }
    }
    headingBodyWaterfrontCollection(limit: 1, preview: $preview) {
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
  entry?: WorkHeadingBodyGalleryItem,
): HeadingBodyGalleryContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    body: entry.body ?? "",
    video: mapGraphqlAssetToVideo(entry.gallery),
  };
}

function mapHeadingBodyGalleryIonContent(
  entry?: WorkHeadingBodyGalleryIonItem,
): HeadingBodyGalleryContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    body: entry.body ?? "",
    video: mapGraphqlAssetToVideo(entry.gallery),
  };
}

function mapHeadingBodyGalleryWaterfrontContent(
  entry?: WorkHeadingBodyGalleryWaterfrontItem,
): HeadingBodyGalleryContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    body: entry.body ?? "",
    video: mapGraphqlAssetToVideo(entry.gallery),
  };
}

function mapHeadingBodyContent(
  entry?: WorkHeadingBodyItem,
): HeadingBodyContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    body: entry.body ?? "",
  };
}

function mapHeadingBodyIonContent(
  entry?: WorkHeadingBodyIonItem,
): HeadingBodyContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    body: entry.body ?? "",
  };
}

function mapHeadingBodyWaterfrontContent(
  entry?: WorkHeadingBodyWaterfrontItem,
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
    headingBodyGalleryIon: mapHeadingBodyGalleryIonContent(
      data.headingBodyGalleryIonCollection?.items?.[0],
    ),
    headingBodyIon: mapHeadingBodyIonContent(
      data.headingBodyIonCollection?.items?.[0],
    ),
    headingBodyGalleryWaterfront: mapHeadingBodyGalleryWaterfrontContent(
      data.headingBodyGalleryWaterfrontCollection?.items?.[0],
    ),
    headingBodyWaterfront: mapHeadingBodyWaterfrontContent(
      data.headingBodyWaterfrontCollection?.items?.[0],
    ),
  };

  return (
    <main>
      <WorkView content={content} />
    </main>
  );
};

export default Work;
