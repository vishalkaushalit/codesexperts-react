import { Tags } from "lucide-react";
import { type ResourceConfig } from "../../../components/admin/crud/resource";

const META_PAGES: Array<[string, string]> = [
  ["Home", "/"],
  ["About Us", "/about-us"],
  ["Services", "/services"],
  ["Web Development", "/services/web-development"],
  ["Digital Marketing", "/services/digital-marketing"],
  ["UI/UX Design", "/services/ui-ux-design"],
  ["Ecommerce Solutions", "/services/ecommerce-solutions"],
  [
    "Video Editing & Motion Graphics",
    "/services/video-editing-and-motion-graphics",
  ],
  ["Projects", "/projects"],
  ["Contact", "/contact"],
  ["Blog", "/blog"],
  ["Privacy Policy", "/privacy-policy"],
  ["Terms and Conditions", "/terms-and-conditions"],
];

const config: ResourceConfig = {
  resource: "meta-tags",
  searchable: false,
  title: "Meta Tags",
  singular: "Meta Tags",
  icon: Tags,
  columns: [
    { key: "page_name", label: "Page" },
    { key: "page_path", label: "Path" },
    { key: "meta_title", label: "Meta title" },
    { key: "robots", label: "Robots" },
    { key: "is_active", label: "Status", type: "boolean" },
  ],
  defaults: { robots: "index, follow", is_active: true },
  fields: [
    {
      name: "page_name",
      label: "Page name",
      required: true,
      suggestions: META_PAGES.map(([n]) => n),
    },
    {
      name: "page_path",
      label: "Page path",
      required: true,
      placeholder: "/about-us",
      suggestions: META_PAGES.map(([, p]) => p),
    },
    { name: "meta_title", label: "Meta title", max: 60, full: true },
    {
      name: "meta_description",
      label: "Meta description",
      type: "textarea",
      max: 160,
      rows: 3,
      full: true,
    },
    {
      name: "meta_keywords",
      label: "Meta keywords",
      type: "textarea",
      rows: 2,
      full: true,
      hint: "Comma-separated.",
    },
    {
      name: "canonical_url",
      label: "Canonical URL",
      type: "url",
      placeholder: "https://codesexperts.com/…",
    },
    {
      name: "robots",
      label: "Robots",
      type: "select",
      required: true,
      options: [
        "index, follow",
        "noindex, follow",
        "index, nofollow",
        "noindex, nofollow",
      ].map((r) => [r, r]),
    },
    {
      name: "is_active",
      label: "Active (use these tags on the page)",
      type: "checkbox",
      full: true,
    },
  ],
};

export default config;
