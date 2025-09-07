export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Citation Compass',
  url: 'https://www.citationcompass.com',
  logo: 'https://www.citationcompass.com/favicon.ico'
}
export const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Citation Compass',
  url: 'https://www.citationcompass.com'
}
export function howToLd(name: string, steps: string[]) {
  return { '@context': 'https://schema.org', '@type': 'HowTo', name, step: steps.map(t => ({ '@type': 'HowToStep', text: t })) }
}
export function softwareAppLd(name: string, description: string, url: string) {
  return { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name, description, applicationCategory: 'EducationApplication', operatingSystem: 'Web', url }
}
