export interface PassportSpec {
  country: string;
  countryCode: string;
  width: number; // in mm
  height: number; // in mm
  widthPx: number; // in pixels at 300 DPI
  heightPx: number; // in pixels at 300 DPI
  dpi: number;
  backgroundColor: string;
  additionalRequirements?: string[];
}
