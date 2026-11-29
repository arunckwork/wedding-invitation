export interface SiteConfig {
  couple: {
    partnerOne: string;
    partnerTwo: string;
  };
  date: {
    display: string;
    iso: string;
  };
  title: string;
  description: string;
  cover: {
    invitationLine: string;
    openLabel: string;
  };
  quote: {
    text: string;
    author: string;
    source: string;
  };
}

export const siteConfig: SiteConfig = {
  couple: {
    partnerOne: 'Ajay',
    partnerTwo: 'Vyshna',
  },
  date: {
    display: 'January 24, 2027',
    iso: '2027-08-08',
  },
  title: 'Amit & Ananya — August 8, 2027',
  description:
    'You are cordially invited to celebrate the wedding of Amit and Ananya on August 8, 2027.',
  cover: {
    invitationLine: 'Cordially Invites',
    openLabel: 'Open',
  },
  quote: {
    text: 'The true revolutionary is guided by great feelings of love',
    author: 'Che Guevara',
    source: 'Socialism and Man in Cuba (1965)',
  },
};

