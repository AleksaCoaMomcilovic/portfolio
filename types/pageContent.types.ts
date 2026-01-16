export type ContentfulVideo = {
  url: string;
  title: string;
  description: string;
};

export type HeadingBodyGalleryContent = {
  heading: string;
  body: string;
  video: ContentfulVideo | null;
};

export type HeadingBodyContent = {
  heading: string;
  body: string;
};

export type WorkPageContent = {
  headingBodyGallery: HeadingBodyGalleryContent | null;
  buttonLabel: string | null;
  headingBody: HeadingBodyContent | null;
  headingBodyGalleryIon: HeadingBodyGalleryContent | null;
  headingBodyIon: HeadingBodyContent | null;
  headingBodyGalleryWaterfront: HeadingBodyGalleryContent | null;
  headingBodyWaterfront: HeadingBodyContent | null;
};
