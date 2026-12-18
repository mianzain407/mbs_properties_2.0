export interface MbsYouTubeVideo {
  id: string;
  projectKey: 'etihad-town' | 'urban-city' | 'abs-developers';
  title: string;
  projectLabel: string;
  summary: string;
  watchUrl: string;
  embedUrl: string;
  thumbnailUrl: string;
  isShort: boolean;
}

export const YOUTUBE_CHANNEL = {
  name: 'MBS Properties (Pvt) Limited',
  handle: '@MBSPropertiesPvtLimited',
  url: 'https://www.youtube.com/@MBSPropertiesPvtLimited',
};

export const mbsYouTubeVideos: MbsYouTubeVideo[] = [
  {
    id: 'fEesld8Ar3A',
    projectKey: 'etihad-town',
    title: 'Etihad Town Open House Complete Guide & Priority Booking | Authorized Partner MBS Properties',
    projectLabel: 'Etihad Town Lahore • Phases 1–5',
    summary:
      'On-ground walkthrough and booking briefing covering Etihad Town Phase 5 priority allocations, Main Raiwind Road connectivity, and Phases 1–4 updates.',
    watchUrl: 'https://www.youtube.com/shorts/fEesld8Ar3A',
    embedUrl: 'https://www.youtube-nocookie.com/embed/fEesld8Ar3A?autoplay=1&rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/fEesld8Ar3A/hqdefault.jpg',
    isShort: true,
  },
  {
    id: 'dr0Ad5k2sso',
    projectKey: 'etihad-town',
    title: 'Etihad Town Lahore Next Phase | MBS Properties',
    projectLabel: 'Etihad Town Lahore • Phase 5 & Future Expansion',
    summary:
      'Latest update on Etihad Town Lahore upcoming and Phase 5 expansion opportunities, Main Raiwind Road growth corridor, and Authorized Partner booking desk.',
    watchUrl: 'https://www.youtube.com/shorts/dr0Ad5k2sso',
    embedUrl: 'https://www.youtube-nocookie.com/embed/dr0Ad5k2sso?autoplay=1&rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/dr0Ad5k2sso/hqdefault.jpg',
    isShort: true,
  },
  {
    id: 'o4y4Nd_YnsY',
    projectKey: 'urban-city',
    title: 'Urban City Lahore GT Road & M-2 / M-11 Motorway | MBS Properties',
    projectLabel: 'Urban City Lahore • City Venture & Commercial Vista',
    summary:
      'Site and corridor briefing showcasing Urban City Lahore along Main GT Road with direct M-2 and M-11 Sialkot Motorway access and 3.5-year installment options.',
    watchUrl: 'https://www.youtube.com/shorts/o4y4Nd_YnsY',
    embedUrl: 'https://www.youtube-nocookie.com/embed/o4y4Nd_YnsY?autoplay=1&rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/o4y4Nd_YnsY/hqdefault.jpg',
    isShort: true,
  },
  {
    id: 'VQ8jtEA6nc0',
    projectKey: 'abs-developers',
    title: 'Pearl One Courtyard & Pearl One Tower Bahria Town Lahore Update | Shariah-Compliant | MBS Properties',
    projectLabel: 'ABS Developers • Pearl One Series',
    summary:
      'Latest progress and investment overview for Shariah-compliant Pearl One Courtyard and delivered Pearl One Tower in Bahria Town Lahore.',
    watchUrl: 'https://www.youtube.com/shorts/VQ8jtEA6nc0',
    embedUrl: 'https://www.youtube-nocookie.com/embed/VQ8jtEA6nc0?autoplay=1&rel=0',
    thumbnailUrl: 'https://i.ytimg.com/vi/VQ8jtEA6nc0/hqdefault.jpg',
    isShort: true,
  },
];
