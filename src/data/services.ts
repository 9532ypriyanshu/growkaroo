import type { Service } from "./types";
import { SERVICES_BUILD } from "./servicesBuild";
import { SERVICES_GROWTH } from "./servicesGrowth";

export type { Service, ServicePackage } from "./types";

export const SERVICES: Service[] = [...SERVICES_GROWTH, ...SERVICES_BUILD].sort(
  (a, b) => Number(a.num) - Number(b.num),
);

export const getService = (slug?: string) => SERVICES.find((s) => s.slug === slug);

export const SERVICE_CATEGORIES = ["All", "Growth", "Build", "Creative", "Ads & Leads"] as const;