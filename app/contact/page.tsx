import { performContentfulRequest } from "../../lib/contentful";
import type {
  ContactPageContent,
  HeadingButtonContent,
} from "../../types/pageContent.types";
import ContactView from "./components/ContactView";

type ContactPageQueryResult = {
  headingButtonContactpageCollection?: {
    items?: Array<{
      heading?: string | null;
      button?: string | null;
    }>;
  };
};

const CONTACT_PAGE_QUERY = `
  query ContactPage($preview: Boolean = false) {
    headingButtonContactpageCollection(limit: 1, preview: $preview) {
      items {
        heading
        button
      }
    }
  }
`;

function mapHeadingButtonContent(
  entry?: ContactPageQueryResult["headingButtonContactpageCollection"]["items"][number],
): HeadingButtonContent | null {
  if (!entry) return null;

  return {
    heading: entry.heading ?? "",
    button: entry.button ?? "",
  };
}

const Contact = async () => {
  const data = await performContentfulRequest<ContactPageQueryResult>(
    CONTACT_PAGE_QUERY,
  );

  const content: ContactPageContent = {
    headingButtonContactpage: mapHeadingButtonContent(
      data.headingButtonContactpageCollection?.items?.[0],
    ),
  };

  return <ContactView content={content} />;
};

export default Contact;
