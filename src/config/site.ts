export interface FamilyParents {
  prefix: string;
  father: string;
  mother: string;
}

export interface SiteConfig {
  couple: {
    partnerOne: string;
    partnerTwo: string;
    partnerOneFull: string;
    partnerTwoFull: string;
  };
  date: {
    display: string;
    iso: string;
    dayOfWeek: string;
    day: string;
    month: string;
    year: string;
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
  ceremony: {
    heading: string;
    announcementLineOne: string;
    announcementLineTwo: string;
    groomParents: FamilyParents;
    brideParents: FamilyParents;
    eventLabel: string;
    venue: string;
    timePrefix: string;
    time: string;
  };
}

export const siteConfig: SiteConfig = {
  couple: {
    partnerOne: 'Ajay',
    partnerTwo: 'Vyshna',
    partnerOneFull: 'Ajay C K',
    partnerTwoFull: 'Vyshna C',
  },
  date: {
    display: 'January 24, 2027',
    iso: '2027-01-24',
    dayOfWeek: 'Sunday',
    day: '24',
    month: 'January',
    year: '2027',
  },
  title: 'Ajay & Vyshna — January 24, 2027',
  description:
    'You are cordially invited to celebrate the wedding of Ajay and Vyshna on January 24, 2027.',
  cover: {
    invitationLine: 'Cordially Invites',
    openLabel: 'Open',
  },
  quote: {
    text: 'The true revolutionary is guided by great feelings of love',
    author: 'Che Guevara',
    source: 'Socialism and Man in Cuba (1965)',
  },
  ceremony: {
    heading: 'Ceremony Info',
    announcementLineOne: 'We joyfully announce',
    announcementLineTwo: 'the wedding of our children',
    groomParents: {
      prefix: 'Mr. & Mrs.',
      father: 'Chandradasan K',
      mother: 'Remani V',
    },
    brideParents: {
      prefix: 'Mr. & Mrs.',
      father: 'Saseendran C',
      mother: 'Reena K',
    },
    eventLabel: 'Wedding Ceremony',
    venue: 'Bride\'s Residence',
    timePrefix: 'At',
    time: '12:00 PM',
  },
};

