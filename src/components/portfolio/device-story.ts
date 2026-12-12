export const hardwarePath = "/images/portfolio/hardware";

export type DeviceStory = {
  direction: "ltr" | "rtl";
  inbox: string;
  briefs: [string, string, string];
  senders: [string, string, string];
  workspace: string;
  sketch: string;
  preview: string;
  screenshot: {src: string; width: number; height: number};
};
