export const email = 'jeongiitae6@gmail.com';
export const emailLink = `mailto:${email}`;
export const github = 'https://github.com/tteon';
export const linkedin = 'https://www.linkedin.com/in/yitaejeong/';
export const graphUserGroup = 'https://www.graphusergroup.com/';
export const graphInterview = `${graphUserGroup}graphinterview/`;
export const graphYoutube = 'https://www.youtube.com/@graphusergroup';
export const graphAuthor = `${graphUserGroup}author/leetaejeong/`;

export function personSchema(site: URL | undefined) {
  const home = new URL('/', site);
  return {
    '@type': 'Person',
    '@id': new URL('#yitae-jeong', home).href,
    name: 'Yitae Jeong',
    alternateName: 'tteon',
    jobTitle: 'Field Application Engineer',
    worksFor: { '@type': 'Organization', name: 'XCENA' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Seoul',
      addressCountry: 'KR',
    },
    email,
    url: home.href,
    image: new URL('/images/yitae-portrait.jpg', home).href,
    sameAs: [github, linkedin, graphAuthor],
  };
}
