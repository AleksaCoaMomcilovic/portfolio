export type ContentfulImage = {
  url: string;
  width: number | null;
  height: number | null;
  alt: string;
  title: string;
};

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

export type HeadingSubheadingBodyContent = {
  heading: string;
  subheading: string;
  body: string;
};

export type HeadingSubheadingBodyButtonContent = {
  heading: string;
  subheading: string;
  body: string;
  button: string;
};

export type HeadingSubheadingBodyGalleryContent = {
  heading: string;
  subheading: string;
  body: string;
  image: ContentfulImage | null;
};

export type BodyContent = {
  body: string;
};

export type GalleryContent = {
  video: ContentfulVideo | null;
};

export type HeadingButtonContent = {
  heading: string;
  button: string;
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

export type AboutPageContent = {
  aboutSectionA: HeadingSubheadingBodyGalleryContent | null;
  aboutSectionB: HeadingSubheadingBodyGalleryContent | null;
  aboutSectionC: HeadingSubheadingBodyGalleryContent | null;
  aboutButtonLabel: string | null;
};

export type HomePageContent = {
  headingSubheadingBodyHome: HeadingSubheadingBodyContent | null;
  headingSubheadingBodyButtonHome: HeadingSubheadingBodyButtonContent | null;
  bodyHome: BodyContent | null;
  galleryHome: GalleryContent | null;
};

export type ContactPageContent = {
  headingButtonContactpage: HeadingButtonContent | null;
};
