export interface ApexAttributionConfig {
  enabled: boolean;
  brandName: string;
  attributionPrefix: string;
  tagline: string;
  contactNumber: string;
  websiteUrl?: string;
}

const configuredWebsiteUrl =
  typeof import.meta !== 'undefined' &&
  typeof import.meta.env?.VITE_APEX_WEBSITE_URL === 'string'
    ? import.meta.env.VITE_APEX_WEBSITE_URL.trim()
    : '';

/**
 * Permanent template-level APEX attribution configuration.
 * Enabled by default for every store generated from this master template.
 * Set `websiteUrl` (or `VITE_APEX_WEBSITE_URL`) to make the APEX brand name link to your company site.
 */
export const APEX_ATTRIBUTION_CONFIG: ApexAttributionConfig = {
  enabled: true,
  brandName: 'APEX',
  attributionPrefix: 'Designed & Developed by',
  tagline: 'نصنع حضورك الرقمي',
  contactNumber: '0945629194',
  websiteUrl: configuredWebsiteUrl || undefined,
};
