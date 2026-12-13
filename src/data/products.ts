/**
 * Product catalogue: single source of truth.
 * Transcribed from "Curexa_Brochure.docx" (PRODUCT RANGE).
 * Codes are shown exactly as printed in the brochure.
 *
 * Images live in /public/products/<slug>.webp
 */

export interface Product {
  slug: string;
  name: string;
  /** Distinguishes two designs the brochure lists under the same name */
  variant?: string;
  /** Material thickness in mm, as printed in the brochure */
  thickness: string;
  /** Size codes in S → XL order, as printed in the brochure */
  codes: string[];
  /** Image dimensions, to reserve space and avoid layout shift */
  w: number;
  h: number;
  /** Alt text */
  alt: string;
  /** Shown on the home page preview (2 per category) */
  featured?: boolean;
}

export interface Category {
  id: string;
  /** Matches the <option> values in the product enquiry form */
  formValue: string;
  title: string;
  text: string;
  products: Product[];
}

const SIZE_LABELS = ["S", "M", "L", "XL"];

/** "S · M · L · XL" for a product (the nasal splint has no XL) */
export const sizeLabels = (p: Product) =>
  SIZE_LABELS.slice(0, p.codes.length);

export const categories: Category[] = [
  {
    id: "splints",
    formValue: "Thermoplastic Splints / Slabs",
    title: "Thermoplastic Splints / Slabs",
    text: "Finger, hand, wrist, knee, ankle and nasal splints for everyday injuries and post-procedure support.",
    products: [
      {
        slug: "cock-up-wrist-splint",
        featured: true,
        name: "Cock Up Wrist Splint",
        thickness: "3.2 mm",
        codes: ["WSS01", "WSM01", "WSL01", "WSXL01"],
        w: 1400, h: 525,
        alt: "Cock up wrist splint worn on the forearm and hand",
      },
      {
        slug: "resting-hand-splint",
        name: "Resting Hand Splint",
        thickness: "3.2 mm",
        codes: ["RSS01", "RSM01", "RSL01", "RSXL01"],
        w: 1400, h: 525,
        alt: "Resting hand splint supporting the hand and thumb",
      },
      {
        slug: "ulnar-gutter-splint",
        name: "Ulnar Gutter Splint",
        thickness: "3.2 mm",
        codes: ["UGS01", "UGM01", "UGL01", "UGXL01"],
        w: 1054, h: 1400,
        alt: "Ulnar gutter splint along the little-finger side of the forearm",
      },
      {
        slug: "thumb-spica-splint",
        name: "Thumb Spica Splint",
        thickness: "3.2 mm",
        codes: ["TSS01", "TSM01", "TSL01", "TSXL01"],
        w: 1400, h: 1054,
        alt: "Thumb spica splint on the forearm, wrist and thumb",
      },
      {
        slug: "ankle-splint-a",
        name: "Ankle Splint",
        variant: "Design A",
        thickness: "3.2 mm",
        codes: ["ASS01", "ASM01", "ASL01", "ASXL01"],
        w: 1312, h: 1199,
        alt: "Ankle splint with leg shell, foot plate and straps",
      },
      {
        slug: "ankle-splint-b",
        name: "Ankle Splint",
        variant: "Design B",
        thickness: "3.2 mm",
        codes: ["ASS01", "ASM01", "ASL01", "ASXL01"],
        w: 1280, h: 1229,
        alt: "Ankle splint, open-sided design with a forefoot strap",
      },
      {
        slug: "knee-splint",
        featured: true,
        name: "Knee Splint",
        thickness: "3.2 mm",
        codes: ["KSS01", "KSM01", "KSL01", "KSXL01"],
        w: 1000, h: 1400,
        alt: "Knee splint with an open kneecap and three straps",
      },
      {
        slug: "knee-and-ankle-splint",
        name: "Knee and Ankle Splint",
        thickness: "3.2 mm",
        codes: ["KASS01", "KASM01", "KASL01", "KASXL01"],
        w: 1050, h: 1400,
        alt: "Knee and ankle splint running from thigh to foot with straps",
      },
      {
        slug: "finger-splint",
        name: "Finger Splint",
        thickness: "2.4 mm",
        codes: ["FSS01", "FSM01", "FSL01", "FSXL01"],
        w: 1400, h: 933,
        alt: "Finger splint secured with two straps",
      },
      {
        slug: "external-nasal-splint",
        name: "External Nasal Splint",
        thickness: "2.4 mm",
        codes: ["NSS01", "NSM01", "NSL01"],
        w: 1400, h: 700,
        alt: "External nasal splint fitted over the nose",
      },
    ],
  },
  {
    id: "casts",
    formValue: "Thermoplastic Casts",
    title: "Thermoplastic Casts",
    text: "Zip-closure casts for the wrist, full arm and hand, ankle, and knee and ankle.",
    products: [
      {
        slug: "wrist-cast",
        featured: true,
        name: "Wrist Cast",
        thickness: "3.2 mm",
        codes: ["WCS01", "WCM01", "WCL01", "WCXL01"],
        w: 878, h: 1400,
        alt: "Wrist cast with a zip closure",
      },
      {
        slug: "full-arm-and-hand-cast",
        featured: true,
        name: "Full Arm and Hand Cast",
        thickness: "3.2 mm",
        codes: ["AHCS01", "AHCM01", "AHCL01", "AHCXL01"],
        w: 1199, h: 1312,
        alt: "Full arm and hand cast with a zip closure",
      },
      {
        slug: "ankle-cast",
        name: "Ankle Cast",
        thickness: "3.2 mm",
        codes: ["ACS01", "ACSM01", "ACSL01", "ACSLX01"],
        w: 1254, h: 1254,
        alt: "Ankle cast with a zip closure and open toes",
      },
      {
        slug: "knee-and-ankle-cast",
        name: "Knee and Ankle Cast",
        thickness: "3.2 mm",
        codes: ["KACS01", "KACM01", "KACL01", "KACEL01"],
        w: 1254, h: 1254,
        alt: "Knee and ankle cast with a zip closure",
      },
    ],
  },
  {
    id: "body-splints",
    formValue: "Body Splints",
    title: "Body Splints",
    text: "Upper arm, neck and trunk supports, including combined neck and body splints.",
    products: [
      {
        slug: "upper-arm-splint",
        featured: true,
        name: "Upper Arm Splint",
        thickness: "3.2 mm",
        codes: ["UASS01", "UASM01", "UASL01", "UASXL01"],
        w: 1400, h: 555,
        alt: "Upper arm splint shown from the front and back",
      },
      {
        slug: "neck-collar-splint",
        name: "Neck Collar Splint",
        thickness: "3.2 mm",
        codes: ["NCSS01", "NCSM01", "NCSL01", "NCSXL01"],
        w: 1400, h: 700,
        alt: "Neck collar splint shown from the back and side",
      },
      {
        slug: "neck-and-body-splint",
        featured: true,
        name: "Neck & Body Splint",
        thickness: "3.2 mm",
        codes: ["NBSS01", "NBSM01", "NBSL01", "NBSXL01"],
        w: 1400, h: 700,
        alt: "Neck and body splint shown from the front and back",
      },
      {
        slug: "body-splint",
        name: "Body Splint",
        thickness: "3.2 mm",
        codes: ["BSS01", "BSM01", "BSL01", "BSXL01"],
        w: 1400, h: 700,
        alt: "Body splint shown from the front and back",
      },
    ],
  },
];

export const totalProducts = categories.reduce(
  (n, c) => n + c.products.length,
  0,
);
