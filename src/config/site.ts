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
    dateTimeIso: string;
    endDateTimeIso: string;
    timeZone: string;
  };
  reception: {
    heading: string;
    introLine: string;
    venue: string;
    date: {
      dayOfWeek: string;
      day: string;
      month: string;
      year: string;
    };
    fromLabel: string;
    timeFrom: string;
    toLabel: string;
    timeTo: string;
    startDateTimeIso: string;
    endDateTimeIso: string;
    timeZone: string;
    mapHeading: string;
    mapEmbedUrl: string;
    directionsUrl: string;
    directionsLabel: string;
  };
  countdown: {
    heading: string;
    subtitle: string;
    todayMessage: string;
    pastMessage: string;
    addToCalendarLabel: string;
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
    dateTimeIso: '2027-01-24T12:00:00+05:30',
    endDateTimeIso: '2027-01-24T15:00:00+05:30',
    timeZone: 'Asia/Kolkata',
  },
  reception: {
    heading: 'Reception Info',
    introLine: 'The reception will take place at:',
    venue: '3M Auditorium, Feroke Chungam, Kozhikode',
    date: {
      dayOfWeek: 'Tuesday',
      day: '26',
      month: 'January',
      year: '2027',
    },
    fromLabel: 'From',
    timeFrom: '5:00 PM',
    toLabel: 'To',
    timeTo: '9:00 PM',
    startDateTimeIso: '2027-01-26T17:00:00+05:30',
    endDateTimeIso: '2027-01-26T21:00:00+05:30',
    timeZone: 'Asia/Kolkata',
    mapHeading: 'Reception Venue',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.086664265194!2d75.8456793!3d11.181218999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba650828e5e1b7d%3A0xcbd7c7d7bef7ad93!2s3M%20Auditorium!5e0!3m2!1sen!2sin!4v1796054831272!5m2!1sen!2sin',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=11.181219,75.8456793',
    directionsLabel: 'Get Directions',
  },
  countdown: {
    heading: 'Counting Down',
    subtitle: 'Until we say I do',
    todayMessage: 'Today is the day!',
    pastMessage: "We're married, comrades!",
    addToCalendarLabel: 'Add to calendar',
  },
};

