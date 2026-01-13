export type ContentfulImage = {
  url: string;
  width: number | null;
  height: number | null;
  alt: string;
  title: string;
};

export type HeadingGalleryContent = {
  heading: string;
  image: ContentfulImage | null;
};

export type HeadingBodyGalleryContent = {
  heading: string;
  body: string;
  image: ContentfulImage | null;
};

export type WorkPageContent = {
  headingGallery: HeadingGalleryContent | null;
  headingBodyGallery: HeadingBodyGalleryContent | null;
};
