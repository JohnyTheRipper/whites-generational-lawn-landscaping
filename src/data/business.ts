export type ServiceIcon =
  | "mowing"
  | "landscaping"
  | "planting"
  | "mulch"
  | "rock"
  | "pineStraw"
  | "weed"
  | "pruning"
  | "debris"
  | "spring"
  | "fall"
  | "maintenance";

export type Service = {
  title: string;
  slug: string;
  pageHref: string;
  summary: string;
  description: string;
  typicallyIncluded: string[];
  suitability: string;
  notes?: string[];
  icon: ServiceIcon;
  featured?: boolean;
  seoDescription: string;
};

export type ServiceCategory = {
  title: string;
  href: string;
  summary: string;
  icon: ServiceIcon;
};

export type GalleryItem = {
  title: string;
  imageSrc: string;
  alt: string;
  category: string;
  caption: string;
  label: "Placeholder" | "Before" | "After";
  area?: string;
  placeholder: boolean;
};

export type ServiceArea = {
  name: string;
  slug: string;
  verified: boolean;
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://johnytheripper.github.io/whites-generational-lawn-landscaping";

export const business = {
  businessName: "White's Generational Lawn & Landscaping, Inc.",
  shortName: "White's Generational",
  phoneDisplay: "(910) 389-3328",
  phoneE164: "+19103893328",
  emailDisplay: "genlawnland@gmail.com",
  emailAddress: "genlawnland@gmail.com",
  facebookFollowersApprox: "approximately 756",
  city: "Jacksonville",
  state: "North Carolina",
  stateAbbreviation: "NC",
  postalCode: "28546",
  tagline: "Dependable lawn care, landscaping, and outdoor property maintenance.",
  heroHeadline: "Reliable Lawn Care and Landscaping in Jacksonville, NC",
  heroSubheadline:
    "White's Generational Lawn & Landscaping provides dependable mowing, landscaping, planting, mulching, trimming, debris removal, and seasonal cleanup services throughout Jacksonville, Piney Green, and nearby communities.",
  estimateNote: "Free on-site estimates available.",
  primaryCta: "Request a Free Estimate",
  secondaryCta: "Call or Text",
  serviceCategories: [
    {
      title: "Lawn Maintenance",
      href: "/lawn-maintenance",
      summary:
        "Routine mowing and property upkeep to help keep lawns looking clean and maintained.",
      icon: "mowing"
    },
    {
      title: "Landscaping and Planting",
      href: "/landscaping",
      summary:
        "Planting, bed cleanup, pruning, trimming, weed removal, and practical landscape refresh work.",
      icon: "landscaping"
    },
    {
      title: "Mulch, Rock, and Pine Straw",
      href: "/landscaping#materials",
      summary:
        "Fresh landscape-bed materials for a cleaner, more finished appearance around the property.",
      icon: "mulch"
    },
    {
      title: "Cleanup and Debris Removal",
      href: "/seasonal-cleanup",
      summary:
        "Spring cleanup, fall cleanup, yard debris removal, and one-time property cleanup requests.",
      icon: "debris"
    }
  ] satisfies ServiceCategory[],
  services: [
    {
      title: "Lawn mowing",
      slug: "lawn-mowing",
      pageHref: "/lawn-maintenance",
      summary:
        "Routine mowing helps keep your property looking maintained, prevents overgrowth, and gives the lawn a cleaner appearance.",
      description:
        "Routine mowing helps keep your property looking maintained, prevents overgrowth, and gives the lawn a cleaner appearance. Specific mowing inclusions can be confirmed during the estimate.",
      typicallyIncluded: [
        "Lawn mowing",
        "Property review during the estimate",
        "Recurring lawn-maintenance availability discussion",
        "One-time mowing requests when scheduling allows"
      ],
      suitability:
        "Suitable for recurring or one-time lawn-maintenance requests. Ask about recurring lawn-maintenance availability for your property.",
      notes: [
        "Basic edging, trimming around accessible obstacles, and cleanup of loose grass clippings from hard surfaces can be confirmed during the estimate."
      ],
      icon: "mowing",
      featured: true,
      seoDescription:
        "Lawn mowing in Jacksonville, NC and Piney Green, NC with free on-site estimates from White's Generational Lawn & Landscaping."
    },
    {
      title: "Landscaping",
      slug: "landscaping",
      pageHref: "/landscaping",
      summary:
        "Refresh existing beds, improve curb appeal, and keep landscaped areas looking organized.",
      description:
        "Refresh existing beds, improve curb appeal, and keep landscaped areas looking organized with planting, mulch, rock, pine straw, weed removal, pruning, and trimming services.",
      typicallyIncluded: [
        "Planting",
        "Bed cleanup",
        "Mulching",
        "Decorative rock",
        "Pine straw",
        "Weed removal",
        "Weed prevention",
        "Pruning and trimming"
      ],
      suitability:
        "Suitable for one-time landscape refreshes, bed cleanup, and ongoing property-care conversations.",
      notes: [
        "Landscape design, grading, irrigation, drainage, sod installation, hardscaping, retaining walls, and tree removal are not listed as confirmed offerings."
      ],
      icon: "landscaping",
      featured: true,
      seoDescription:
        "Landscaping in Jacksonville, NC and Piney Green, NC for planting, bed cleanup, mulch, rock, pine straw, weed removal, pruning, and trimming."
    },
    {
      title: "Planting",
      slug: "planting",
      pageHref: "/landscaping#planting",
      summary:
        "Add new plants or refresh existing beds based on the property, season, available space, and customer goals.",
      description:
        "Add new plants or refresh existing beds with planting services based on the property, season, available space, and customer goals.",
      typicallyIncluded: [
        "Property and bed review",
        "Planting discussion during the estimate",
        "Installation scope based on selected materials",
        "Material-cost discussion"
      ],
      suitability: "Suitable for landscape-bed refreshes and selected planting projects.",
      notes: [
        "Plant selection and material costs can be discussed during the estimate.",
        "Plant performance depends on property conditions, season, care, and selected materials."
      ],
      icon: "planting",
      seoDescription:
        "Planting services in Jacksonville, NC and Piney Green, NC for landscape beds and property refresh projects."
    },
    {
      title: "Mulching",
      slug: "mulching",
      pageHref: "/landscaping#materials",
      summary:
        "Fresh mulch can improve the appearance of landscape beds and reduce visible weed growth when properly installed.",
      description:
        "Fresh mulch can improve the appearance of landscape beds, help retain moisture, and reduce visible weed growth when properly installed.",
      typicallyIncluded: [
        "Bed review",
        "Material quantity discussion",
        "Mulch installation scope",
        "Cleanup needs around the work area"
      ],
      suitability: "Suitable for one-time landscape-bed refreshes and seasonal property care.",
      notes: ["Mulch does not completely prevent weeds."],
      icon: "mulch",
      featured: true,
      seoDescription:
        "Mulch installation in Jacksonville, NC and Piney Green, NC with free on-site estimates."
    },
    {
      title: "Decorative rock installation",
      slug: "decorative-rock",
      pageHref: "/landscaping#materials",
      summary:
        "Decorative rock can provide a clean, low-maintenance appearance for selected landscape areas.",
      description:
        "Decorative rock can provide a clean, low-maintenance appearance for selected landscape areas.",
      typicallyIncluded: [
        "Area review",
        "Material discussion",
        "Preparation needs",
        "Installation scope"
      ],
      suitability: "Suitable for selected landscape-bed and curb-appeal projects.",
      notes: ["Decorative rock is not maintenance-free."],
      icon: "rock",
      seoDescription:
        "Decorative rock landscaping in Jacksonville, NC and Piney Green, NC for selected landscape areas."
    },
    {
      title: "Pine straw installation",
      slug: "pine-straw",
      pageHref: "/landscaping#materials",
      summary:
        "Pine straw provides a natural finished appearance commonly used in landscape beds throughout Eastern North Carolina.",
      description:
        "Pine straw provides a natural finished appearance commonly used in landscape beds throughout Eastern North Carolina.",
      typicallyIncluded: [
        "Bed review",
        "Material quantity discussion",
        "Bed preparation needs",
        "Pine-straw installation scope"
      ],
      suitability: "Suitable for landscape-bed refreshes and seasonal cleanup projects.",
      notes: ["Material quantity, bed preparation, and installation cost depend on the property."],
      icon: "pineStraw",
      featured: true,
      seoDescription:
        "Pine straw installation in Jacksonville, NC and Piney Green, NC for landscape beds and seasonal refreshes."
    },
    {
      title: "Weed removal and prevention",
      slug: "weed-removal-prevention",
      pageHref: "/landscaping#weed-control",
      summary:
        "Weed removal and prevention services help clean up landscape beds and reduce unwanted growth.",
      description:
        "Weed removal and prevention services help clean up landscape beds and reduce unwanted growth.",
      typicallyIncluded: [
        "Weed removal",
        "Weed-prevention discussion",
        "Bed cleanup",
        "Property-specific recommendations"
      ],
      suitability: "Suitable for one-time bed cleanup or ongoing property-maintenance discussions.",
      notes: [
        "Weed-prevention results depend on the property, weather, season, existing growth, and treatment method.",
        "The exact weed-prevention method should be confirmed during the estimate."
      ],
      icon: "weed",
      seoDescription:
        "Weed removal in Jacksonville, NC and Piney Green, NC for landscape beds and outdoor property cleanup."
    },
    {
      title: "Pruning and trimming",
      slug: "pruning-trimming",
      pageHref: "/landscaping#pruning",
      summary:
        "Pruning and trimming can improve the shape and appearance of shrubs, bushes, and accessible landscape plants.",
      description:
        "Pruning and trimming can improve the shape and appearance of shrubs, bushes, and other accessible landscape plants.",
      typicallyIncluded: [
        "Shrub and bush trimming",
        "Manageable landscape-plant pruning",
        "Shape and appearance cleanup",
        "Scope review during the estimate"
      ],
      suitability: "Suitable for shrubs, bushes, and manageable landscape plants.",
      notes: [
        "Large trees, hazardous limbs, and specialty tree work may require a separate qualified provider."
      ],
      icon: "pruning",
      seoDescription:
        "Shrub trimming in Jacksonville, NC and Piney Green, NC for shrubs, bushes, and manageable landscape plants."
    },
    {
      title: "Debris removal",
      slug: "debris-removal",
      pageHref: "/seasonal-cleanup#debris-removal",
      summary:
        "Clear away leaves, branches, yard debris, and other approved outdoor material.",
      description:
        "Clear away leaves, branches, yard debris, and other approved outdoor material to leave the property cleaner and easier to maintain.",
      typicallyIncluded: [
        "Leaves",
        "Branches",
        "Yard debris",
        "Approved outdoor material"
      ],
      suitability: "Suitable for one-time cleanup requests and seasonal property-care needs.",
      notes: [
        "Accepted materials and hauling requirements will be confirmed during the estimate.",
        "Hazardous waste, construction debris, chemicals, large appliances, vehicles, medical waste, and unknown contaminated material are not implied by this service."
      ],
      icon: "debris",
      featured: true,
      seoDescription:
        "Yard debris removal in Jacksonville, NC and Piney Green, NC for approved outdoor material."
    },
    {
      title: "Spring cleanup",
      slug: "spring-cleanup",
      pageHref: "/seasonal-cleanup#spring-cleanup",
      summary:
        "Spring cleanup helps remove accumulated debris, refresh landscape beds, and prepare the property for the growing season.",
      description:
        "Spring cleanup helps remove accumulated debris, refresh landscape beds, and prepare the property for the growing season.",
      typicallyIncluded: [
        "Leaf and debris removal may be discussed",
        "Bed cleanup may be discussed",
        "Weed removal may be discussed",
        "Pruning, trimming, mulch, or pine straw may be discussed"
      ],
      suitability: "Suitable for one-time seasonal cleanup and property refresh requests.",
      notes: ["Included services are confirmed during the estimate and are not automatic."],
      icon: "spring",
      seoDescription:
        "Spring cleanup in Jacksonville, NC and Piney Green, NC for lawn and landscape-bed refresh work."
    },
    {
      title: "Fall cleanup",
      slug: "fall-cleanup",
      pageHref: "/seasonal-cleanup#fall-cleanup",
      summary:
        "Fall cleanup helps clear seasonal debris and leaves the property looking cleaner heading into the colder months.",
      description:
        "Fall cleanup helps clear seasonal debris and leaves the property looking cleaner heading into the colder months.",
      typicallyIncluded: [
        "Leaf cleanup may be discussed",
        "Fallen branch and debris removal may be discussed",
        "Bed cleanup may be discussed",
        "Seasonal pruning and general cleanup may be discussed"
      ],
      suitability: "Suitable for one-time seasonal cleanup requests.",
      notes: ["Leaf collection, bagging, hauling, or disposal is confirmed during the estimate."],
      icon: "fall",
      seoDescription:
        "Fall cleanup in Jacksonville, NC and Piney Green, NC for leaves, debris, bed cleanup, and seasonal property care."
    }
  ] satisfies Service[],
  recurringMaintenance: {
    title: "Ongoing Property Maintenance",
    description:
      "Need regular help keeping your lawn and landscaped areas under control? Ask about recurring service availability for mowing, trimming, weed management, bed maintenance, and seasonal property care.",
    inquiryLabels: ["Routine Lawn Care", "Lawn and Bed Maintenance", "Seasonal Property Care"]
  },
  serviceAreas: [
    { name: "Jacksonville", slug: "jacksonville", verified: true },
    { name: "Piney Green", slug: "piney-green", verified: true }
  ] satisfies ServiceArea[],
  nearbyServiceCopy:
    "Service may be available in nearby communities depending on location, scheduling, and project size. Call or text with your address to confirm service availability.",
  galleryCategories: [
    "Lawn mowing",
    "Mulching",
    "Pine straw",
    "Decorative rock",
    "Planting",
    "Shrub trimming",
    "Weed removal",
    "Spring cleanup",
    "Fall cleanup",
    "Before and after"
  ],
  gallery: [
    {
      title: "Freshly mowed lawn placeholder",
      imageSrc: "/gallery/lawn-mowing-placeholder.svg",
      alt: "Placeholder illustration for a freshly mowed lawn project",
      category: "Lawn mowing",
      caption: "Placeholder for a real mowing project photo from the business.",
      label: "Placeholder",
      area: "Jacksonville or Piney Green",
      placeholder: true
    },
    {
      title: "Mulched bed placeholder",
      imageSrc: "/gallery/mulch-placeholder.svg",
      alt: "Placeholder illustration for fresh mulch in a landscape bed",
      category: "Mulching",
      caption: "Placeholder for a real mulch installation photo.",
      label: "Placeholder",
      area: "Jacksonville or Piney Green",
      placeholder: true
    },
    {
      title: "Pine straw placeholder",
      imageSrc: "/gallery/pine-straw-placeholder.svg",
      alt: "Placeholder illustration for pine straw installation",
      category: "Pine straw",
      caption: "Placeholder for a real pine straw project photo.",
      label: "Placeholder",
      area: "Jacksonville or Piney Green",
      placeholder: true
    },
    {
      title: "Decorative rock placeholder",
      imageSrc: "/gallery/rock-placeholder.svg",
      alt: "Placeholder illustration for decorative rock landscaping",
      category: "Decorative rock",
      caption: "Placeholder for a real decorative rock installation photo.",
      label: "Placeholder",
      area: "Jacksonville or Piney Green",
      placeholder: true
    },
    {
      title: "Shrub trimming placeholder",
      imageSrc: "/gallery/shrub-trimming-placeholder.svg",
      alt: "Placeholder illustration for trimmed shrubs and clean landscape beds",
      category: "Shrub trimming",
      caption: "Placeholder for a real pruning or trimming project photo.",
      label: "Placeholder",
      area: "Jacksonville or Piney Green",
      placeholder: true
    },
    {
      title: "Seasonal cleanup placeholder",
      imageSrc: "/gallery/cleanup-placeholder.svg",
      alt: "Placeholder illustration for seasonal yard cleanup",
      category: "Spring cleanup",
      caption: "Placeholder for a real cleanup before-and-after project photo.",
      label: "Placeholder",
      area: "Jacksonville or Piney Green",
      placeholder: true
    }
  ] satisfies GalleryItem[],
  faqs: [
    {
      question: "Do you provide free estimates?",
      answer: "Yes. Call, text, or send a message to schedule a free on-site estimate."
    },
    {
      question: "What areas do you serve?",
      answer:
        "White's Generational Lawn & Landscaping serves Jacksonville, Piney Green, and nearby communities. Contact us with your address to confirm availability."
    },
    {
      question: "Do you offer recurring lawn mowing?",
      answer:
        "Recurring lawn-maintenance availability depends on location, property needs, and scheduling. Call or text to discuss your property."
    },
    {
      question: "Do you provide one-time cleanup services?",
      answer:
        "Yes. Spring cleanup, fall cleanup, debris removal, weed removal, and general property cleanup may be available as one-time services."
    },
    {
      question: "Do you provide mulch, rock, and pine straw?",
      answer:
        "Yes. The company provides mulch, decorative rock, and pine-straw services. Material quantity and installation pricing are determined after reviewing the property."
    },
    {
      question: "Do you remove weeds?",
      answer:
        "Yes. Weed removal and weed-prevention services are available. Results and recommended methods depend on the condition of the property."
    },
    {
      question: "Do you trim trees?",
      answer:
        "Pruning and trimming services are available for shrubs, bushes, and manageable landscape plants. Contact the company regarding the specific size and scope of the work."
    },
    {
      question: "Do you haul away debris?",
      answer:
        "Debris removal is available for approved yard materials. The type and volume of debris will be reviewed during the estimate."
    },
    {
      question: "How much do services cost?",
      answer:
        "Pricing depends on the property size, condition, materials, labor, service frequency, and scope of work. Free on-site estimates are available."
    },
    {
      question: "How do I schedule service?",
      answer:
        "Call or text (910) 389-3328, email genlawnland@gmail.com, or submit the website estimate form."
    },
    {
      question: "Do I need to be home during service?",
      answer:
        "Access requirements depend on the property and service. Confirm the details when scheduling."
    }
  ],
  seo: {
    siteUrl,
    title: "Lawn Care & Landscaping in Jacksonville, NC | White's Generational",
    description:
      "White's Generational Lawn & Landscaping provides mowing, planting, mulch, pine straw, trimming, weed removal, debris removal, and seasonal cleanup services in Jacksonville and Piney Green, NC.",
    openGraphTitle: "White's Generational Lawn & Landscaping",
    openGraphDescription:
      "Local lawn care, landscaping, cleanup, planting, mulching, pine straw, trimming, and property maintenance in Jacksonville and Piney Green, NC."
  },
  form: {
    smsEnabled: true,
    backendProvider: "formspree" as "formspree" | "web3forms" | "formsubmit" | "custom",
    endpoint: process.env.NEXT_PUBLIC_ESTIMATE_FORM_ENDPOINT || "",
    note: process.env.NEXT_PUBLIC_ESTIMATE_FORM_ENDPOINT
      ? "Requests are sent through the configured form endpoint. Service and estimate times are not confirmed until you receive a response."
      : "Form delivery is not configured yet. Use call, text, or email to send your estimate request."
  },
  ownerChecklist: [
    "Owner or founder name",
    "Owner story",
    "Business hours",
    "Full service radius",
    "Additional towns served",
    "Residential versus commercial availability",
    "Whether recurring mowing is offered",
    "Whether edging and blowing are included",
    "Minimum service charge",
    "Accepted payment methods",
    "Insurance status",
    "Exact estimate process",
    "Cancellation policy",
    "Rain-delay policy",
    "Whether materials are supplied by the company",
    "Whether debris hauling is included",
    "Whether the company applies herbicides",
    "Whether photo uploads should be enabled",
    "Facebook page URL verification",
    "Real project photos",
    "Customer testimonials",
    "Logo files",
    "Brand colors"
  ]
} as const;

export function getServiceBySlug(slug: string) {
  return business.services.find((service) => service.slug === slug);
}

export function getAreaBySlug(slug: string) {
  return business.serviceAreas.find((area) => area.slug === slug);
}
