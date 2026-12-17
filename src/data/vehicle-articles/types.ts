/** One make page. Copy is original. Facts come from that make's old write-up, except makes flagged newWriteup. */
export type VehicleModel = { name: string; text: string };

export type VehicleSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  models?: VehicleModel[];
};

export type VehicleTown = 'wheat-ridge' | 'arvada' | 'edgewater' | 'golden' | 'lakewood';

export type VehicleArticle = {
  slug: string;
  /** Document title before the site name suffix. Unique per make. */
  seoTitle: string;
  /** Visible H1. Unique per make, and not a copy of seoTitle. */
  headline: string;
  summary: string;
  meta: string;
  /** The retired site had no page for this make. */
  newWriteup?: boolean;
  sections: VehicleSection[];
  serviceHeading: string;
  services: string[];
  townHeading: string;
  townNote: string;
  towns: VehicleTown[];
  faqs: [string, string][];
};
