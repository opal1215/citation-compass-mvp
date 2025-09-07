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
  url: 'https://www.citationcompass.com',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://www.citationcompass.com/?q={search_term_string}',
    'query-input': 'required name=search_term_string'
  }
}

export function howToLd(props: {name: string, steps: string[]}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: props.name,
    step: props.steps.map(s => ({ '@type': 'HowToStep', text: s }))
  }
}

export function softwareAppLd(props: { name: string, description: string, url: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: props.name,
    description: props.description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: props.url
  }
}
