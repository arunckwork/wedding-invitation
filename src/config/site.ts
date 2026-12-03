export type Language = 'en' | 'ml';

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
    ariaLabel: string;
    invitationLine: string;
    openLabel: string;
  };
  quote: {
    ariaLabel: string;
    text: string;
    author: string;
    source: string;
  };
  banner: {
    ariaLabel: string;
    eyebrow: string;
  };
  ceremony: {
    ariaLabel: string;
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
    units: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
    remainingAnnouncement: (days: number, hours: number, minutes: number) => string;
  };
  music: {
    muteAriaLabel: string;
    unmuteAriaLabel: string;
    muteTitle: string;
    unmuteTitle: string;
  };
}

const SHARED_DATES = {
  iso: '2027-01-24',
  day: '24',
  year: '2027',
  ceremonyDateTimeIso: '2027-01-24T12:00:00+05:30',
  ceremonyEndDateTimeIso: '2027-01-24T15:00:00+05:30',
  receptionStartDateTimeIso: '2027-01-26T17:00:00+05:30',
  receptionEndDateTimeIso: '2027-01-26T21:00:00+05:30',
  timeZone: 'Asia/Kolkata',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.086664265194!2d75.8456793!3d11.181218999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba650828e5e1b7d%3A0xcbd7c7d7bef7ad93!2s3M%20Auditorium!5e0!3m2!1sen!2sin!4v1796054831272!5m2!1sen!2sin',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=11.181219,75.8456793',
};

export const siteConfigs: Record<Language, SiteConfig> = {
  en: {
    couple: {
      partnerOne: 'Ajay',
      partnerTwo: 'Vyshna',
      partnerOneFull: 'Ajay C K',
      partnerTwoFull: 'Vyshna C',
    },
    date: {
      display: 'January 24, 2027',
      iso: SHARED_DATES.iso,
      dayOfWeek: 'Sunday',
      day: SHARED_DATES.day,
      month: 'January',
      year: SHARED_DATES.year,
    },
    title: 'Ajay & Vyshna — January 24, 2027',
    description:
      'You are cordially invited to celebrate the wedding of Ajay and Vyshna on January 24, 2027.',
    cover: {
      ariaLabel: 'Invitation Cover',
      invitationLine: 'Cordially Invites',
      openLabel: 'Open',
    },
    quote: {
      ariaLabel: 'Opening Quote',
      text: 'The true revolutionary is guided by great feelings of love',
      author: 'Che Guevara',
      source: 'Socialism and Man in Cuba (1965)',
    },
    banner: {
      ariaLabel: 'Wedding Invitation Banner',
      eyebrow: 'The Wedding Of',
    },
    ceremony: {
      ariaLabel: 'Ceremony Information',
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
      venue: "Bride's Residence",
      timePrefix: 'At',
      time: '12:00 PM',
      dateTimeIso: SHARED_DATES.ceremonyDateTimeIso,
      endDateTimeIso: SHARED_DATES.ceremonyEndDateTimeIso,
      timeZone: SHARED_DATES.timeZone,
    },
    reception: {
      heading: 'Reception Info',
      introLine: 'The reception will take place at:',
      venue: '3M Auditorium, Feroke Chungam, Kozhikode',
      date: {
        dayOfWeek: 'Tuesday',
        day: '26',
        month: 'January',
        year: SHARED_DATES.year,
      },
      fromLabel: 'From',
      timeFrom: '5:00 PM',
      toLabel: 'To',
      timeTo: '9:00 PM',
      startDateTimeIso: SHARED_DATES.receptionStartDateTimeIso,
      endDateTimeIso: SHARED_DATES.receptionEndDateTimeIso,
      timeZone: SHARED_DATES.timeZone,
      mapHeading: 'Reception Venue',
      mapEmbedUrl: SHARED_DATES.mapEmbedUrl,
      directionsUrl: SHARED_DATES.directionsUrl,
      directionsLabel: 'Get Directions',
    },
    countdown: {
      heading: 'Counting Down',
      subtitle: 'Until we say I do',
      todayMessage: 'Today is the day!',
      pastMessage: "We're married, comrades!",
      addToCalendarLabel: 'Add to calendar',
      units: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds',
      },
      remainingAnnouncement: (days, hours, minutes) =>
        `${days} days, ${hours} hours, and ${minutes} minutes remaining until the wedding.`,
    },
    music: {
      muteAriaLabel: 'Mute background music',
      unmuteAriaLabel: 'Unmute background music',
      muteTitle: 'Mute music',
      unmuteTitle: 'Unmute music',
    },
  },
  ml: {
    couple: {
      partnerOne: 'അജയ്',
      partnerTwo: 'വൈഷ്ണ',
      partnerOneFull: 'അജയ് സി കെ',
      partnerTwoFull: 'വൈഷ്ണ സി',
    },
    date: {
      display: '2027 ജനുവരി 24',
      iso: SHARED_DATES.iso,
      dayOfWeek: 'ഞായർ',
      day: SHARED_DATES.day,
      month: 'ജനുവരി',
      year: SHARED_DATES.year,
    },
    title: 'അജയ് & വൈഷ്ണ — 2027 ജനുവരി 24',
    description:
      '2027 ജനുവരി 24-ന് നടക്കുന്ന അജയ്‌യുടെയും വൈഷ്ണയുടെയും വിവാഹത്തിൽ പങ്കുചേരാൻ സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു.',
    cover: {
      ariaLabel: 'വിവാഹ ക്ഷണക്കത്ത്',
      invitationLine: 'സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു',
      openLabel: 'തുറക്കുക',
    },
    quote: {
      ariaLabel: 'ആമുഖ വാക്യം',
      text: 'യഥാർത്ഥ വിപ്ലവകാരിയെ നയിക്കുന്നത് മഹത്തായ സ്നേഹവികാരങ്ങളാണ്',
      author: 'ചെ ഗുവേര',
      source: 'സോഷ്യലിസവും ക്യൂബയിലെ മനുഷ്യനും (1965)',
    },
    banner: {
      ariaLabel: 'വിവാഹ ക്ഷണ ബാനർ',
      eyebrow: 'വിവാഹ ക്ഷണം',
    },
    ceremony: {
      ariaLabel: 'വിവാഹ വിവരങ്ങൾ',
      heading: 'വിവാഹ വിവരങ്ങൾ',
      announcementLineOne: 'ഞങ്ങളുടെ മക്കളുടെ',
      announcementLineTwo: 'ശുഭവിവാഹം സന്തോഷപൂർവ്വം അറിയിക്കുന്നു',
      groomParents: {
        prefix: 'ശ്രീ & ശ്രീമതി',
        father: 'ചന്ദ്രദാസൻ കെ',
        mother: 'രമണി വി',
      },
      brideParents: {
        prefix: 'ശ്രീ & ശ്രീമതി',
        father: 'ശശീന്ദ്രൻ സി',
        mother: 'റീന കെ',
      },
      eventLabel: 'വിവാഹ മുഹൂർത്തം',
      venue: 'വധൂഗൃഹം',
      timePrefix: 'സമയം',
      time: 'ഉച്ചയ്ക്ക് 12:00',
      dateTimeIso: SHARED_DATES.ceremonyDateTimeIso,
      endDateTimeIso: SHARED_DATES.ceremonyEndDateTimeIso,
      timeZone: SHARED_DATES.timeZone,
    },
    reception: {
      heading: 'വിവാഹ സൽക്കാരം',
      introLine: 'വിവാഹ സൽക്കാരം നടക്കുന്ന സ്ഥലം:',
      venue: '3M ഓഡിറ്റോറിയം, ഫറോക്ക് ചുങ്കം, കോഴിക്കോട്',
      date: {
        dayOfWeek: 'ചൊവ്വ',
        day: '26',
        month: 'ജനുവരി',
        year: SHARED_DATES.year,
      },
      fromLabel: 'മുതൽ',
      timeFrom: 'വൈകിട്ട് 5:00',
      toLabel: 'വരെ',
      timeTo: 'രാത്രി 9:00',
      startDateTimeIso: SHARED_DATES.receptionStartDateTimeIso,
      endDateTimeIso: SHARED_DATES.receptionEndDateTimeIso,
      timeZone: SHARED_DATES.timeZone,
      mapHeading: 'സൽക്കാര വേദി',
      mapEmbedUrl: SHARED_DATES.mapEmbedUrl,
      directionsUrl: SHARED_DATES.directionsUrl,
      directionsLabel: 'വഴി കാണുക',
    },
    countdown: {
      heading: 'വിവാഹത്തിലേക്ക് ഇനി',
      subtitle: 'ഒരുമിച്ചുള്ള ജീവിതം തുടങ്ങാൻ',
      todayMessage: 'ഇന്നാണ് ആ ശുഭദിനം!',
      pastMessage: 'ഞങ്ങൾ വിവാഹിതരായി, സഖാക്കളേ!',
      addToCalendarLabel: 'കലണ്ടറിൽ ചേർക്കുക',
      units: {
        days: 'ദിവസം',
        hours: 'മണിക്കൂർ',
        minutes: 'മിനിറ്റ്',
        seconds: 'സെക്കൻഡ്',
      },
      remainingAnnouncement: (days, hours, minutes) =>
        `വിവാഹത്തിന് ഇനി ${days} ദിവസവും ${hours} മണിക്കൂറും ${minutes} മിനിറ്റും ബാക്കി.`,
    },
    music: {
      muteAriaLabel: 'പശ്ചാത്തല സംഗീതം നിശബ്ദമാക്കുക',
      unmuteAriaLabel: 'പശ്ചാത്തല സംഗീതം കേൾക്കുക',
      muteTitle: 'സംഗീതം നിശബ്ദമാക്കുക',
      unmuteTitle: 'സംഗീതം കേൾക്കുക',
    },
  },
};

export const siteConfig: SiteConfig = siteConfigs.en;

