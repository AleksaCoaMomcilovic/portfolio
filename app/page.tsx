import { performContentfulRequest } from "../lib/contentful";
import type {
  HeadingSubheadingBodyContent,
  HeadingSubheadingBodyButtonContent,
  HomePageContent,
} from "../types/pageContent.types";
import HomeView from "./home/HomeView";

type HomePageQueryResult = {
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
};

const HOME_PAGE_QUERY = `
  query HomePage($preview: Boolean = false) {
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
  }
`;

function mapHeadingSubheadingBodyContent(
  entry?: HomePageQueryResult["headingSubheadingBodyHomeCollection"]["items"][number],
): HeadingSubheadingBodyContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    subheading: entry.subheading ?? "",
    body: entry.body ?? "",
  };
}

function mapHeadingSubheadingBodyButtonContent(
  entry?: HomePageQueryResult["headingSubheadingBodyButtonHomeCollection"]["items"][number],
): HeadingSubheadingBodyButtonContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    subheading: entry.subheading ?? "",
    body: entry.body ?? "",
    button: entry.button ?? "",
  };
}

const Home = async () => {
  const data = await performContentfulRequest<HomePageQueryResult>(HOME_PAGE_QUERY);

  const content: HomePageContent = {
    headingSubheadingBodyHome: mapHeadingSubheadingBodyContent(
      data.headingSubheadingBodyHomeCollection?.items?.[0],
    ),
    headingSubheadingBodyButtonHome: mapHeadingSubheadingBodyButtonContent(
      data.headingSubheadingBodyButtonHomeCollection?.items?.[0],
    ),
  };

  return (
    <main>
      <HomeView content={content} />
    </main>
  );
};

export default Home;
