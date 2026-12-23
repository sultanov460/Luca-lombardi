export interface Scene {
  src: string;
  /** Point of the photo that stays visible when it is cropped, 0 to 1. */
  focus: [number, number];
  color: string;
  weather: { snow?: number; rain?: number; embers?: number; dust?: number };
}
