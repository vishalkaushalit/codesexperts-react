import { MessageSquareQuote } from "lucide-react";
import {
  type ResourceConfig,
  createdAt,
  IMAGE_HINT,
} from "../../../components/admin/crud/resource";

const config: ResourceConfig = {
  resource: "testimonials",
  title: "Testimonials",
  singular: "Testimonial",
  icon: MessageSquareQuote,
  columns: [
    { key: "image", label: "Photo", type: "image" },
    { key: "name", label: "Name" },
    { key: "profile", label: "Profile" },
    { key: "description", label: "Quote", type: "html" },
    createdAt,
  ],
  fields: [
    {
      name: "image",
      label: "Photo or logo",
      type: "image",
      required: true,
      hint: IMAGE_HINT,
      full: true,
    },
    { name: "name", label: "Name", required: true },
    {
      name: "profile",
      label: "Profile",
      required: true,
      placeholder: "e.g. Founder, Acme Ltd",
    },
    {
      name: "description",
      label: "Quote",
      type: "textarea",
      required: true,
      max: 1000,
      full: true,
    },
  ],
};

export default config;
