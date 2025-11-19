export interface RemixStyle {
  id: string;
  name: string;
  prompt: string;
  description: string;
  icon: string;
  color: string;
}

export interface GeneratedImage {
  original: string;
  remixed: string;
  style: RemixStyle;
  timestamp: number;
}
