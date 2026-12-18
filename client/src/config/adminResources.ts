import * as logoSlider from "../pages/admin/logo-slider";
import * as projects from "../pages/admin/projects";
import * as projectCategories from "../pages/admin/project-categories";
import * as services from "../pages/admin/services";
import * as webServices from "../pages/admin/web-services";
import * as webTechnologies from "../pages/admin/web-technologies";
import * as testimonials from "../pages/admin/testimonials";
import * as policies from "../pages/admin/policies";
import * as metaTags from "../pages/admin/meta-tags";

// The sidebar and admin routes share the same sections and order.
export const adminSections = [
  {
    heading: "Website content",
    items: [
      logoSlider,
      projects,
      projectCategories,
      services,
      webServices,
      webTechnologies,
      testimonials,
      policies,
    ],
  },
  { heading: "SEO", items: [metaTags] },
];
