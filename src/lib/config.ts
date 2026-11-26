const configuredOrigin = process.env.SITE_URL
export const siteOrigin = configuredOrigin ? new URL(configuredOrigin) : undefined
if (siteOrigin && (siteOrigin.protocol !== 'https:' || siteOrigin.href !== siteOrigin.origin + '/')) throw new Error('SITE_URL must be an HTTPS origin')
export const demo = process.env.CONTENT_MODE !== 'production'
/** Public contact address; environment variables can override it per inbox. */
export const defaultContact = 'realvibespot@gmail.com'
export const operator = {
  name: process.env.OPERATOR_NAME, address: process.env.OPERATOR_ADDRESS,
  contact: process.env.CONTACT_EMAIL ?? defaultContact, privacy: process.env.PRIVACY_EMAIL ?? defaultContact, grievance: process.env.GRIEVANCE_EMAIL ?? defaultContact,
  effective: process.env.POLICY_EFFECTIVE_DATE, jurisdiction: process.env.POLICY_JURISDICTION,
  retention: process.env.DATA_RETENTION, analytics: process.env.ANALYTICS_PROVIDERS,
  advertising: process.env.ADVERTISING_PARTNERS, affiliates: process.env.AFFILIATE_PARTNERS,
}
export const adSlots = { home:false, news:false, article:false, review:false, deals:false, sidebar:false, footer:false }
