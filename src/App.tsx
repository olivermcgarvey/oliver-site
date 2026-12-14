import React, { useEffect, useRef, useState } from "react";
import { Analytics } from "@vercel/analytics/react";

type OverlayItem = {
  label: string;
  image?: string;
  url?: string;
};

type EpisodeItem = {
  label: string;
  video?: string;
  vimeo?: { id: string; hash: string };
  image: string;
  imageVertical?: string;
  sourceProject?: Project;
};

type Project = {
  id?: string;
  title: string;
  status: string;
  role: string;
  year: string;
  image: string;
  imageLandscape?: string;
  imageVertical?: string;
  video?: string;
  videoVertical?: string;
  mobileVimeoId?: string;
  aspect?: "landscape" | "vertical";
  leftMeta?: string;
  leftMetaExtra?: string;
  leftMetaThird?: string;
  rightMetaText?: string;
  rightMetaExtra?: string;
  rightMetaLogo?: string;
  rightMetaLink?: string;
  leftMetaLink?: string;
  leftMetaExtraLink?: string;
  blurb?: string;
  overlays?: OverlayItem[];
  episodes?: EpisodeItem[];
  flashWarning?: boolean;
};

const netflixLogo = "/assets/shared/logos/netflix.png";
const nownessLogo = "/assets/shared/logos/nowness.svg";
const idLogo = "/assets/shared/logos/id.svg";
const highsnobietyLogo = "/assets/shared/logos/highsnobiety.png";
const unknownPicturesLogo = "/assets/shared/logos/unknown-pictures-logo.png";
const instagramLabel = "IG";
const instagramUrl = "https://www.instagram.com/oliver_mcgarvey/";
const linkedinUrl = "https://www.linkedin.com/in/oliver-mcgarvey-751b7234/";
const imdbUrl = "https://www.imdb.com/name/nm3907607/?ref_=fn_t_1";

const BUNNY_BASE = "https://oliver-site-cdn.b-cdn.net";
const bunny = (path: string) => `${BUNNY_BASE}${path}`;

const narrativeProjects: Project[] = [
  {
    title: "Brom's Lament",
    status: "Unreleased",
    role: "Short Film · 35MM",
    year: "2026",
    image: bunny("/narrative/falling-into-the-grass/poster.webp"),
    video: bunny("/narrative/falling-into-the-grass/trailer.mp4"),
    mobileVimeoId: "1078472394",
    leftMeta: "Executive Producer · Lemohang Mosese",
    leftMetaLink: "https://iffr.com/en/person/lemohang-jeremiah-mosese",
    rightMetaText: "Festival Distribution · Gargantua",
    rightMetaLink: "https://www.gargantuafilm.it/",
    overlays: [],
  },
  {
    title: "Portrait of The Living Sky",
    status: "In Post Production",
    role: "Documentary · 35MM & Digital",
    year: "2027",
    image: bunny("/narrative/happy-citizens/poster.webp"),
    video: bunny("/narrative/happy-citizens/trailer.mp4"),
    mobileVimeoId: "1185277116",
    leftMeta: "Supported by Canada Council for the Arts",
    rightMetaText: "IN POST PRODUCTION",
    overlays: [],
  },
{
  title: "Cosmic Loneliness",
  status: "In Development",
  role: "Feature Film",
  year: "2028",
  image: bunny("/narrative/cosmic-loneliness/project-cl.webp"),
  imageLandscape: bunny("/narrative/cosmic-loneliness/project-cl-2.webp"),
  imageVertical: bunny("/narrative/cosmic-loneliness/project-cl-2.webp"),
  leftMeta: "Supported by Telefilm Canada · Alberta Media Fund",
  rightMetaText: "IN DEVELOPMENT",
  overlays: [],
},
  {
    title: "Romantic Road",
    status: "Released",
    role: "Feature Documentary · Co-Editor · 16MM & Digital",
    year: "2018",
    image: bunny("/narrative/romantic-road/poster.webp"),
    video: bunny("/narrative/romantic-road/trailer.mp4"),
    mobileVimeoId: "272953327",
    leftMeta: "Executive Producer · Sharon Stone",
    leftMetaLink: "https://www.imdb.com/name/nm0000232/?ref_=ext_shr_lnk",
    rightMetaText: "THEATRICAL · STREAMING",
    rightMetaLogo: netflixLogo,
    rightMetaLink: "https://www.netflix.com/title/81639637",
    overlays: [],
  },
];

const commercialFilms: Project[] = [
{
    title: "Krista Papista",
    status: "Released",
    role: "Music Video · 16MM",
    year: "2022",
    image: bunny("/commercial/krista-papista/poster.webp"),
    imageLandscape: bunny("/commercial/krista-papista/poster.webp"),
    imageVertical: bunny("/commercial/krista-papista/poster.webp"),
    video: bunny("/commercial/krista-papista/trailer.mp4"),
    mobileVimeoId: "726938602",
    leftMeta: "Writer · Director",
    leftMetaExtra: "Berlin Music Video Awards · Silver Screening Selection",
    rightMetaText: "PUBLISHED",
    rightMetaLogo: nownessLogo,
    rightMetaLink: "https://www.nowness.com/story/krista-papista-agreement",
    flashWarning: true,
    overlays: [],
  },
{
  id: "miu-miu-1",
  title: "MIU MIU",
  status: "Released",
  role: "Campaign · Digital",
  year: "2022",
image: bunny("/commercial/miu-miu-2/poster-ep1.webp"),
imageLandscape: bunny("/commercial/miu-miu-2/poster-ep1.webp"),
imageVertical: bunny("/commercial/miu-miu-2/poster-vertical-ep1.webp"),
video: bunny("/commercial/miu-miu-2/trailer-ep-1.mp4"),
  mobileVimeoId: "1185057987",
  aspect: "vertical",
  leftMeta: "Cinematography / Model Direction",
  leftMetaExtra: "Fritz Schiffers · Artist",
  leftMetaThird: "Paris Fashion Week · SS23",
  rightMetaText: "PUBLISHED",
  rightMetaLogo: instagramLabel,
episodes: [
  {
    label: "EP 01",
    image: bunny("/commercial/miu-miu-2/poster-ep1.webp"),
    imageVertical: bunny("/commercial/miu-miu-2/poster-vertical-ep1.webp"),
    video: bunny("/commercial/miu-miu-2/trailer-ep-1.mp4"),
  },
  {
    label: "EP 02",
    image: bunny("/commercial/miu-miu-1/poster-ep1.webp"),
    imageVertical: bunny("/commercial/miu-miu-1/poster-vertical-ep1.webp"),
    video: bunny("/commercial/miu-miu-1/trailer-ep-1.mp4"),
  },
],
  overlays: [],
},
{
  id: "miu-miu-2",
  title: "MIU MIU",
  status: "Released",
  role: "Campaign · Digital",
  year: "2022",
image: bunny("/commercial/miu-miu-1/poster-ep2.webp"),
imageLandscape: bunny("/commercial/miu-miu-1/poster-ep2.webp"),
imageVertical: bunny("/commercial/miu-miu-1/poster-vertical-ep2.webp"),
video: bunny("/commercial/miu-miu-1/trailer-ep-2.mp4"),
  aspect: "vertical",
  leftMeta: "Cinematography / Model Direction",
  leftMetaExtra: "Fritz Schiffers · Artist",
  leftMetaThird: "Paris Fashion Week · SS23",
  rightMetaText: "PUBLISHED",
  rightMetaLogo: instagramLabel,
episodes: [
  {
    label: "EP 01",
    image: bunny("/commercial/miu-miu-1/poster-ep2.webp"),
    imageVertical: bunny("/commercial/miu-miu-1/poster-vertical-ep2.webp"),
    video: bunny("/commercial/miu-miu-1/trailer-ep-2.mp4"),
  },
  {
    label: "EP 02",
    image: bunny("/commercial/miu-miu-2/poster-ep2.webp"),
    imageVertical: bunny("/commercial/miu-miu-2/poster-vertical-ep2.webp"),
    video: bunny("/commercial/miu-miu-2/trailer-ep-2.mp4"),
  },
],
  overlays: [],
},
{
    title: "MYKITA · TUMI",
    status: "Released",
    role: "Campaign · 16MM & 8MM",
    year: "2024",
    image: bunny("/commercial/mykita-tumi/poster.webp"),
    imageLandscape: bunny("/commercial/mykita-tumi/poster.webp"),
    imageVertical: bunny("/commercial/mykita-tumi/poster.webp"),
    video: bunny("/commercial/mykita-tumi/trailer.mp4"),
    mobileVimeoId: "961115198",
    leftMeta: "Director / Co-DOP / Editor",
    leftMetaExtra: "Berlin Commercial Awards · Cultural Impact",
    rightMetaText: "PUBLISHED",
    rightMetaLogo: instagramLabel,
    overlays: [],
  },
{
    title: "MYKITA · KAT",
    status: "Released",
    role: "Campaign · 16MM & 8MM",
    year: "2024",
    image: bunny("/commercial/mykita-kat/poster.webp"),
    imageLandscape: bunny("/commercial/mykita-kat/poster.webp"),
    imageVertical: bunny("/commercial/mykita-kat/poster.webp"),
    video: bunny("/commercial/mykita-kat/trailer.mp4"),
    mobileVimeoId: "1185077699",
    leftMeta: "Director / Co-DOP / Editor",
    leftMetaExtra: "Zack Spiger · DOP",
    rightMetaText: "PUBLISHED",
    rightMetaExtra: "1.6M+ Organic Views",
    rightMetaLogo: instagramLabel,
    overlays: [],
  },
{
    title: "MYKITA · LEICA",
    status: "Released",
    role: "Campaign · Digital",
    year: "2020",
    image: bunny("/commercial/mykita-leica/poster.webp"),
    imageLandscape: bunny("/commercial/mykita-leica/poster.webp"),
    imageVertical: bunny("/commercial/mykita-leica/poster.webp"),
    video: bunny("/commercial/mykita-leica/trailer.mp4"),
    mobileVimeoId: "394936736",
    aspect: "vertical",
    leftMeta: "Director / DOP",
    rightMetaText: "PUBLISHED",
    rightMetaLogo: highsnobietyLogo,
    rightMetaLink: "https://www.highsnobiety.com/p/mykita-leica-sunglasses/",
    overlays: [],
  },
{
    title: "HOMESHAKE",
    status: "Released",
    role: "Music Video",
    year: "2019",
    image: bunny("/commercial/homeshake/poster.webp"),
    imageLandscape: bunny("/commercial/homeshake/poster.webp"),
    imageVertical: bunny("/commercial/homeshake/poster.webp"),
    video: bunny("/commercial/homeshake/trailer.mp4"),
    mobileVimeoId: "310845245",
    leftMeta: "Director / Editor",
    leftMetaExtra: "Prism Prize Nomination · Best Director",
    rightMetaText: "PUBLISHED",
    rightMetaLogo: idLogo,
    rightMetaLink: "https://i-d.co/article/watch-homeshakes-dreamy-new-music-video-just-like-my/",
    overlays: [],
  },
{
  title: "MYKITA",
  status: "Released",
  role: "Campaign · 16MM & 8MM",
  year: "2024",

  image: bunny("/commercial/mykita-hero/poster-1.webp"),
  imageLandscape: bunny("/commercial/mykita-hero/poster-1.webp"),
  imageVertical: bunny("/commercial/mykita-hero/poster-vertical-1.webp"),

  video: bunny("/commercial/mykita-hero/trailer.mp4"),
  mobileVimeoId: "868033223",
  aspect: "vertical",

  leftMeta: "Director / Co-DOP / Editor",
  leftMetaExtra: "Zack Spiger · DOP",

  rightMetaText: "PUBLISHED",
  rightMetaExtra: "1M+ Organic Views",
  rightMetaLogo: instagramLabel,

  overlays: [],
  },
{
  id: "adidas-1",
  title: "Adidas",
  status: "Released",
  role: "Collaboration X POOL",
  year: "2025",
  image: bunny("/commercial/adidas/poster-ep1.webp"),
  imageLandscape: bunny("/commercial/adidas/poster-ep1.webp"),
  imageVertical: bunny("/commercial/adidas/poster-vertical-ep1.webp"),
  leftMeta: "Director / Editor",
  rightMetaText: "PUBLISHED",
  rightMetaLogo: instagramLabel,
  episodes: [
    {
      label: "EP 01",
      image: bunny("/commercial/adidas/poster-ep1.webp"),
      imageVertical: bunny("/commercial/adidas/poster-vertical-ep1.webp"),
      vimeo: { id: "1229112913", hash: "ee63deacf9" },
    },
    {
      label: "EP 02",
      image: bunny("/commercial/adidas/poster-ep2.webp"),
      imageVertical: bunny("/commercial/adidas/poster-vertical-ep2.webp"),
      video: bunny("/commercial/adidas/trailer-ep-2.mp4"),
    },
  ],
  overlays: [],
},
{
  id: "adidas-2",
  title: "Adidas",
  status: "Released",
  role: "Collaboration X POOL",
  year: "2025",
  image: bunny("/commercial/adidas-2/poster-ep1.webp"),
  imageLandscape: bunny("/commercial/adidas-2/poster-ep1.webp"),
  imageVertical: bunny("/commercial/adidas-2/poster-vertical-ep1.webp"),
  video: bunny("/commercial/adidas-2/trailer-ep-1.mp4"),
  mobileVimeoId: "1185056841",
  leftMeta: "Director / Editor",
  rightMetaText: "PUBLISHED",
  rightMetaLogo: instagramLabel,
  episodes: [
    {
      label: "EP 01",
      image: bunny("/commercial/adidas-2/poster-ep1.webp"),
      imageVertical: bunny("/commercial/adidas-2/poster-vertical-ep1.webp"),
      video: bunny("/commercial/adidas-2/trailer-ep-1.mp4"),
    },
    {
      label: "EP 02",
      image: bunny("/commercial/adidas-2/poster-ep2.webp"),
      imageVertical: bunny("/commercial/adidas-2/poster-vertical-ep2.webp"),
      video: bunny("/commercial/adidas-2/trailer-ep-2.mp4"),
    },
  ],
  overlays: [],
},
];
function commercialFilm(key: string) {
  const film = commercialFilms.find((project) => (project.id || project.title) === key);
  if (!film) throw new Error(`Missing commercial film: ${key}`);
  return film;
}

function commercialCampaign(
  id: string,
  title: string,
  sources: Project[],
  labels?: string[],
): Project {
  const episodes = sources.flatMap((sourceProject) =>
    (sourceProject.episodes || [{
      video: sourceProject.video!,
      image: sourceProject.imageLandscape || sourceProject.image,
      imageVertical: sourceProject.imageVertical,
    }]).map((episode) => ({ ...episode, sourceProject })),
  ).map((episode, index) => ({
    ...episode,
    label: labels?.[index] ?? `EP ${String(index + 1).padStart(2, "0")}`,
  }));

  return { ...sources[0], id, title, episodes };
}

const commercialProjects: Project[] = [
  commercialCampaign("mykita-tumi-kat", "MYKITA · TUMI / KAT", [
    commercialFilm("MYKITA · TUMI"),
    commercialFilm("MYKITA · KAT"),
  ], ["Tumi", "Kat"]),
  { ...commercialFilm("MYKITA"), id: "mykita-hero" },
  commercialCampaign("miu-miu", "MIU MIU", [
    commercialFilm("miu-miu-1"),
    commercialFilm("miu-miu-2"),
  ]),
  commercialFilm("Krista Papista"),
  { ...commercialFilm("adidas-1"), title: "Adidas · 01" },
  { ...commercialFilm("adidas-2"), title: "Adidas · 02" },
  commercialFilm("MYKITA · LEICA"),
  commercialFilm("HOMESHAKE"),
];

const reelProject: Project = {
  id: "director-reel",
  title: "",
  status: "",
  role: "",
  year: "",
  image: bunny("/reel/poster.webp"),
  imageLandscape: bunny("/reel/poster.webp"),
  imageVertical: bunny("/reel/poster-vertical.webp"),
  video: bunny("/reel/trailer.mp4"),
  leftMeta: "50 SEC REEL",
  rightMetaText: "",
  overlays: [],
};
function useIsMobile(breakpoint = 900) {
  const getValue = () =>
    typeof window !== "undefined" ? window.innerWidth <= breakpoint : false;
  const [isMobile, setIsMobile] = useState(getValue);

  useEffect(() => {
    const onResize = () => setIsMobile(getValue());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [breakpoint]);

  return isMobile;
}

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return direction === "left" ? (
    <svg width="20" height="20" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M7.8 2L3.8 6L7.8 10"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M4.2 2L8.2 6L4.2 10"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 1.5L8 5L2 8.5V1.5Z" fill="currentColor" />
    </svg>
  );
}

function PauseIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <rect x="2" y="1.5" width="2" height="7" fill="currentColor" />
      <rect x="6" y="1.5" width="2" height="7" fill="currentColor" />
    </svg>
  );
}

function MuteIcon({ muted, size = 12 }: { muted: boolean; size?: number }) {
  return muted ? (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M1.5 4.5H3.8L6.4 2.2V9.8L3.8 7.5H1.5V4.5Z" fill="currentColor" />
      <path d="M2 2L10 10" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  ) : (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M1.5 4.5H3.8L6.4 2.2V9.8L3.8 7.5H1.5V4.5Z" fill="currentColor" />
      <path
        d="M8 4C8.5 4.4 8.8 5.1 8.8 6C8.8 6.9 8.5 7.6 8 8"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FullscreenIcon({ active, size = 12 }: { active: boolean; size?: number }) {
  return active ? (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M4 1.8H1.8V4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M8 1.8H10.2V4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M4 10.2H1.8V8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M8 10.2H10.2V8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  ) : (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3.5 1.8H1.8V3.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M8.5 1.8H10.2V3.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M3.5 10.2H1.8V8.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M8.5 10.2H10.2V8.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

function ExternalArrowIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M3 9L9 3"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.7 3H9V7.3"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ControlButton({
  onClick,
  children,
  ariaLabel,
}: {
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      style={{
        background: "transparent",
        border: "none",
        color: "rgba(255,255,255,0.72)",
        cursor: "pointer",
        padding: 8,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "opacity 240ms ease, transform 240ms ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.opacity = "1";
        e.currentTarget.style.transform = "scale(1.06)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.opacity = "0.72";
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      {children}
    </button>
  );
}

function CenterCue({
  type,
  visible,
  opacity = 1,
}: {
  type: "play" | "pause";
  visible: boolean;
  opacity?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: visible ? opacity : 0,
        transition: "opacity 420ms ease",
        zIndex: 125,
      }}
    >
      <div
        style={{
          color: "rgba(255,255,255,0.82)",
          transform: "translateY(-2px)",
        }}
      >
        {type === "play" ? <PlayIcon size={22} /> : <PauseIcon size={22} />}
      </div>
    </div>
  );
}

function mobilePlatformLogoStyle(logo?: string): React.CSSProperties {
  if (logo === highsnobietyLogo) {
    return {
      height: 11,
      width: "auto",
      display: "block",
      opacity: 0.68,
      filter: "none",
      transform: "translateY(1px)",
    };
  }

  const isEditorial = logo === nownessLogo || logo === idLogo;

  if (logo === netflixLogo) {
    return {
      height: 14,
      width: "auto",
      display: "block",
      opacity: 0.92,
      filter: "none",
      transform: "translateY(0)",
    };
  }

  return {
    height: isEditorial ? 8 : 11,
    width: "auto",
    display: "block",
    opacity: isEditorial ? 0.82 : 0.92,
    filter: isEditorial ? "brightness(0) invert(1)" : "none",
    transform: isEditorial ? "translateY(1px)" : "translateY(0)",
  };
}

function platformLogoStyle(logo?: string): React.CSSProperties {
  if (logo === highsnobietyLogo) {
    return {
      height: 13,
      width: "auto",
      display: "block",
      opacity: 0.76,
      filter: "none",
      transform: "translateY(1px)",
    };
  }

  const isEditorial = logo === nownessLogo || logo === idLogo;

  if (logo === netflixLogo) {
    return {
      height: 14,
      width: "auto",
      display: "block",
      opacity: 0.92,
      filter: "none",
      transform: "translateY(0)",
    };
  }

  return {
    height: isEditorial ? 10 : 11,
    width: "auto",
    display: "block",
    opacity: isEditorial ? 0.88 : 0.92,
    filter: isEditorial ? "brightness(0) invert(1)" : "none",
    transform: isEditorial ? "translateY(1px)" : "translateY(0)",
  };
}
function getEpisode(project: Project, episodeIndex = 0) {
  return project.episodes?.[episodeIndex];
}

function getFilmCredits(project: Project, episodeIndex: number) {
  return getEpisode(project, episodeIndex)?.sourceProject ?? project;
}

function getEpisodeVideo(project: Project, episodeIndex = 0) {
  const episode = getEpisode(project, episodeIndex);
  return episode?.vimeo ? undefined : episode?.video || project.video;
}

function getLandscapeImage(project: Project, episodeIndex = 0) {
  return getEpisode(project, episodeIndex)?.image || project.imageLandscape || project.image;
}

function getPortraitImage(project: Project, episodeIndex = 0) {
  return getEpisode(project, episodeIndex)?.imageVertical || project.imageVertical || project.image;
}

function getDesktopImage(project: Project, episodeIndex = 0) {
  return getEpisode(project, episodeIndex)?.image || project.image;
}

function getMobileListPoster(
  project: Project,
  section: "narrative" | "commercial",
  episodeIndex = 0,
) {
  if (project.title === "MYKITA · LEICA") return project.image;
  if (project.image.includes("/mykita-kat/")) return getLandscapeImage(project, episodeIndex);

  if (section === "commercial" && project.aspect === "vertical") {
    return getPortraitImage(project, episodeIndex);
  }

  return getLandscapeImage(project, episodeIndex);
}

function EpisodeButtons({
  project,
  activeEpisodeIndex,
  onSelect,
}: {
  project: Project;
  activeEpisodeIndex: number;
  onSelect: (episodeIndex: number) => void;
}) {
  if (!project.episodes?.length) return null;

  return (
    <div
      className="episode-control-capsule"
      style={{
        position: "absolute",
        top: 14,
        left: 14,
        zIndex: 8,
        display: "flex",
        gap: 6,
        flexWrap: "wrap",
        maxWidth: "calc(100% - 44px)",
        padding: "7px 8px 6px 8px",
        background: "rgba(0,0,0,0.48)",
        backdropFilter: "blur(7px)",
        pointerEvents: "auto",
      }}
    >
      {project.episodes.map((episode, episodeIndex) => (
        <button
          key={episode.label}
          type="button"
          className="text-hover"
          aria-pressed={activeEpisodeIndex === episodeIndex}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(episodeIndex);
          }}
          style={{
            border: "none",
            background: "transparent",
            color: "white",
            padding: "0 3px",
            margin: 0,
            cursor: "pointer",
            fontSize: 10,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            opacity: activeEpisodeIndex === episodeIndex ? 0.94 : 0.52,
            transition: "opacity 240ms ease",
            fontFamily: "inherit",
          }}
        >
          {episode.label}
        </button>
      ))}
    </div>
  );
}

function getMobileCardAspect(project: Project, section: "narrative" | "commercial") {
  if (project.title === "MYKITA · LEICA") return "16 / 9";
  if (project.image.includes("/mykita-kat/")) return "16 / 9";
  if (section === "commercial" && project.aspect === "vertical") return "4 / 5";
  return "16 / 9";
}

function getMobileVimeoSrc(id: string, hash?: string) {
  const params = new URLSearchParams({
    autoplay: "1",
    loop: "1",
    autopause: "0",
    controls: "1",
    title: "0",
    byline: "0",
    portrait: "0",
    playsinline: "1",
    muted: "0",
    dnt: "1",
    transparent: "0",
    pip: "0",
    keyboard: "0",
    quality_selector: "0",
  });

  if (hash) params.set("h", hash);
  return `https://player.vimeo.com/video/${id}?${params.toString()}`;
}
function isSoftProofMeta(text?: string) {
  if (!text) return false;

  const normalized = text.toUpperCase();

  return (
    normalized.includes("ORGANIC VIEWS") ||
    normalized.includes("BERLIN COMMERCIAL AWARDS")
  );
}
function LinkedMeta({
  text,
  link,
}: {
  text?: string;
  link?: string;
}) {
  if (!text) return null;

  if (!link) {
    return <>{text}</>;
  }

  return (
    <a className="text-hover"
      href={link}
      target="_blank"
      rel="noreferrer"
      style={{
        color: "inherit",
        textDecoration: "none",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      <span>{text}</span>
      <ExternalArrowIcon />
    </a>
  );
}

function WarningBadge() {
  return (
    <div
      style={{
        position: "absolute",
        left: 14,
        bottom: 14,
        zIndex: 4,
        background: "rgba(0,0,0,0.52)",
        color: "rgba(255,255,255,0.88)",
        fontSize: 10,
        letterSpacing: "0.13em",
        textTransform: "uppercase",
        padding: "7px 9px 6px 9px",
        backdropFilter: "blur(4px)",
        pointerEvents: "none",
        opacity: 0,
        animation: "warningFadeIn 700ms ease 250ms forwards",
      }}
    >
      Flashing Imagery
    </div>
  );
}

function MobileCardMeta({
  project,
}: {
  project: Project;
}) {
  const mobileLeftMeta = project.leftMeta
    ?.replace(/^Executive Producer · /i, "EP · ")
    .replace("Supported by Canada Council for the Arts", "Supported by Canada Council");

  const mobileLeftMetaExtra = project.leftMetaExtra;

  const mobileRightMetaText =
    project.rightMetaText?.toUpperCase().includes("GARGANTUA")
      ? "Gargantua Distr"
      : project.rightMetaText || project.status;

  const hasLeftMeta =
    !!mobileLeftMeta || !!mobileLeftMetaExtra || !!project.leftMetaThird;

  return (
    <div
      style={{
        marginTop: 16,
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) auto",
        gap: 14,
        alignItems: "start",
      }}
    >
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontSize: 14,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            lineHeight: 1.22,
            opacity: 0.92,
            marginBottom: 8,
            fontWeight: 450,
          }}
        >
          {project.title}
        </div>

        <div
          style={{
            fontSize: 10.5,
            letterSpacing: "0.105em",
            textTransform: "uppercase",
            lineHeight: 1.42,
            opacity: 0.58,
            fontWeight: 400,
            marginBottom: hasLeftMeta ? 4 : 0,
          }}
        >
          {project.year ? `${project.role} · ${project.year}` : project.role}
        </div>

        {mobileLeftMeta ? (
          <div
            style={{
              fontSize: 10.5,
              letterSpacing: "0.105em",
              textTransform: "uppercase",
              lineHeight: 1.42,
              opacity: 0.54,
              fontWeight: 400,
              marginBottom: mobileLeftMetaExtra || project.leftMetaThird ? 3 : 0,
            }}
          >
            <LinkedMeta text={mobileLeftMeta} link={project.leftMetaLink} />
          </div>
        ) : null}

        {mobileLeftMetaExtra ? (
          <div
            style={{
              fontSize: 10.5,
              letterSpacing: "0.105em",
              textTransform: "uppercase",
              lineHeight: 1.42,
              opacity: 0.54,
              fontWeight: 400,
              marginBottom: project.leftMetaThird ? 3 : 0,
            }}
          >
            <LinkedMeta
              text={mobileLeftMetaExtra}
              link={project.leftMetaExtraLink}
            />
          </div>
        ) : null}

        {project.leftMetaThird ? (
          <div
            style={{
              fontSize: 10.5,
              letterSpacing: "0.105em",
              textTransform: "uppercase",
              lineHeight: 1.42,
              opacity: isSoftProofMeta(project.leftMetaThird) ? 0.42 : 0.54,
              fontWeight: 400,
            }}
          >
            {project.leftMetaThird}
          </div>
        ) : null}
      </div>

      <div
        style={{
          textAlign: "right",
          maxWidth: 150,
          minWidth: 96,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
        }}
      >
        <div
          style={{
            fontSize: 10.5,
            letterSpacing: "0.105em",
            textTransform: "uppercase",
            lineHeight: 1.35,
            opacity: 0.6,
            fontWeight: 400,
            marginBottom: project.rightMetaExtra ? 11 : project.rightMetaLogo ? 6 : 0,
          }}
        >
          {!project.rightMetaLogo && project.rightMetaLink ? (
            <a className="text-hover"
              href={project.rightMetaLink}
              target="_blank"
              rel="noreferrer"
              style={{
                color: "inherit",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "flex-end",
                gap: 5,
              }}
            >
              <span>{mobileRightMetaText}</span>
              <ExternalArrowIcon />
            </a>
          ) : (
            mobileRightMetaText
          )}
        </div>

        {project.rightMetaExtra ? (
          <div
            style={{
              marginBottom: project.rightMetaLogo ? 4 : 0,
              fontSize: 10.5,
              letterSpacing: "0.105em",
              textTransform: "uppercase",
              lineHeight: 1.42,
              opacity: 0.42,
              fontWeight: 400,
              whiteSpace: "nowrap",
            }}
          >
            {project.rightMetaExtra}
          </div>
        ) : null}

        {project.rightMetaLogo ? (
          project.rightMetaLogo === instagramLabel ? (
            project.rightMetaLink ? (
              <a className="text-hover"
                href={project.rightMetaLink}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "inherit",
                  textDecoration: "none",
                  display: "inline-block",
                  fontSize: 10.5,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  opacity: 0.68,
                  fontWeight: 400,
                }}
              >
                IG
              </a>
            ) : (
              <div
                style={{
                  fontSize: 10.5,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  opacity: 0.68,
                  fontWeight: 400,
                }}
              >
                IG
              </div>
            )
          ) : project.rightMetaLink ? (
            <a
              href={project.rightMetaLink}
              target="_blank"
              rel="noreferrer"
              style={{ display: "inline-block", lineHeight: 0, textDecoration: "none" }}
            >
              <img
                src={project.rightMetaLogo}
                alt="Platform"
                style={mobilePlatformLogoStyle(project.rightMetaLogo)}
              />
            </a>
          ) : (
            <img
              src={project.rightMetaLogo}
              alt="Platform"
              style={mobilePlatformLogoStyle(project.rightMetaLogo)}
            />
          )
        ) : null}
      </div>
    </div>
  );
}

function DesktopVimeoPlayer({
  vimeo,
  title,
  scrollRoot,
  onEnded,
}: {
  vimeo: NonNullable<EpisodeItem["vimeo"]>;
  title: string;
  scrollRoot?: { current: HTMLDivElement | null };
  onEnded: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const callbacks = useRef({ onEnded });
  useEffect(() => {
    callbacks.current.onEnded = onEnded;
  }, [onEnded]);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    const origin = "https://player.vimeo.com";
    let fullyOutside = false;
    const send = (method: string, value?: string) => {
      iframe.contentWindow?.postMessage({ method, value }, origin);
    };
    const subscribe = () => {
      send("addEventListener", "ended");
      send("addEventListener", "play");
      send("addEventListener", "pause");
      if (fullyOutside) send("pause");
    };
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== origin || event.source !== iframe.contentWindow) return;
      let message = event.data;
      if (typeof message === "string") {
        try {
          message = JSON.parse(message);
        } catch {
          return;
        }
      }
      if (message?.event === "ready") subscribe();
      if (message?.event === "play") {
        if (fullyOutside) send("pause");
        else setPlaying(true);
      }
      if (message?.event === "pause" || message?.event === "ended") setPlaying(false);
      if (message?.event === "ended" && !fullyOutside) callbacks.current.onEnded();
    };
    iframe.addEventListener("load", subscribe);
    window.addEventListener("message", onMessage);
    send("ping");
    const root = scrollRoot?.current;
    const observer = root ? new IntersectionObserver(([entry]) => {
      fullyOutside = !entry.isIntersecting;
      if (fullyOutside) {
        send("pause");
        setPlaying(false);
      }
    }, { root }) : null;
    observer?.observe(iframe);

    return () => {
      observer?.disconnect();
      iframe.removeEventListener("load", subscribe);
      window.removeEventListener("message", onMessage);
    };
  }, [vimeo, scrollRoot]);

  const src = new URL(getMobileVimeoSrc(vimeo.id, vimeo.hash));
  src.searchParams.set("controls", "0");
  src.searchParams.set("vimeo_logo", "0");
  src.searchParams.set("badge", "0");
  src.searchParams.set("loop", "0");

  return (
    <div className="desktop-vimeo" style={{ position: "absolute", inset: 0 }}>
      <iframe
        ref={iframeRef}
        src={src.toString()}
        title={title}
        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
        allowFullScreen
        tabIndex={-1}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
      />
      <button
        type="button"
        className="desktop-vimeo-toggle"
        data-playing={playing}
        aria-label={playing ? "Pause video" : "Play video"}
        onClick={(event) => {
          event.stopPropagation();
          iframeRef.current?.contentWindow?.postMessage(
            { method: playing ? "pause" : "play" },
            "https://player.vimeo.com",
          );
        }}
      >
        {playing ? <PauseIcon size={18} /> : <PlayIcon size={18} />}
      </button>
    </div>
  );
}

function MobileVimeoOverlay({
  project,
  episodeIndex = 0,
  onClose,
  preferVimeo = false,
}: {
  project: Project;
  episodeIndex?: number;
  onClose: () => void;
  preferVimeo?: boolean;
}) {
  const directVideo = getEpisodeVideo(project, episodeIndex);
  const episodeVimeo = getEpisode(project, episodeIndex)?.vimeo;
  const vimeoId = episodeVimeo?.id ?? project.mobileVimeoId;
  const hasVimeo = !!vimeoId && (preferVimeo || !directVideo);
  const hasDirectVideo = !!directVideo && !hasVimeo;
  const vimeoSrc = vimeoId ? getMobileVimeoSrc(vimeoId, episodeVimeo?.hash) : "";

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 420,
        background: "black",
      }}
    >
      <button
        type="button"
        aria-label="Close player"
        onClick={onClose}
        style={{
          position: "absolute",
          top: 16,
          left: 16,
          zIndex: 430,
          border: "none",
          background: "rgba(0,0,0,0.42)",
          color: "rgba(255,255,255,0.94)",
          width: 46,
          height: 46,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          fontSize: 30,
          lineHeight: 1,
          backdropFilter: "blur(6px)",
        }}
      >
        ×
      </button>

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "black",
        }}
      >
        {hasVimeo ? (
          <iframe
            key={vimeoSrc}
            src={vimeoSrc}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            title={project.title}
            style={{
              width: "100%",
              height: "100%",
              border: "none",
              display: "block",
              background: "black",
            }}
          />
        ) : hasDirectVideo ? (
          <video
            key={`${project.id || project.title}-${episodeIndex}`}
            src={directVideo}
            poster={getPortraitImage(project, episodeIndex)}
            autoPlay
            controls
            playsInline
            preload="metadata"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              display: "block",
              background: "black",
            }}
          />
        ) : (
          <img
            src={getLandscapeImage(project, episodeIndex)}
            alt={project.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              display: "block",
              background: "black",
            }}
          />
        )}
      </div>
    </div>
  );
}

function CommercialPublicationLogo({ project }: { project: Project }) {
  const logo = project.rightMetaLogo;
  if (logo !== nownessLogo && logo !== idLogo && logo !== highsnobietyLogo) return null;

  const label = logo === nownessLogo ? "NOWNESS" : logo === idLogo ? "i-D" : "Highsnobiety";
  const image = (
    <img
      src={logo}
      alt={label}
      style={{
        display: "block",
        height: logo === highsnobietyLogo ? 14 : 12,
        width: "auto",
        filter: "brightness(0)",
        opacity: 0.76,
      }}
    />
  );

  return project.rightMetaLink ? (
    <a href={project.rightMetaLink} target="_blank" rel="noreferrer" style={{ display: "block" }}>
      {image}
    </a>
  ) : image;
}

function CommercialFilmCredits({ project }: { project: Project }) {
  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      gap: "4px 12px",
      fontSize: 10,
      lineHeight: 1.4,
      opacity: 0.72,
    }}>
      {project.leftMetaExtra && <LinkedMeta text={project.leftMetaExtra} link={project.leftMetaExtraLink} />}
      {project.leftMetaThird && <span>{project.leftMetaThird}</span>}
      {project.rightMetaExtra && <span>{project.rightMetaExtra}</span>}

    </div>
  );
}

const CONSULTING_PATH = "/consulting";
const INTRO_BOOKING_URL = "https://calendar.app.google/goeQGFq9JjmBLWuw5";
const INTRO_EMBED_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1Q7laATtDxOSUQlFDbCUXdxJZTH87TbszEhhApdsvmzm8WPhu7Mhczb4qHZy-RW350zG6br1wH?gv=true";

const consultingServices = [
  {
    name: "Consultation",
    actionLabel: "Request a consultation",
    price: 95,
    description: "Have an idea? In a 60-minute online call, we can look at where it fits, what to include, and how to get started or work through a draft.",
  },
  {
    name: "Application Review",
    actionLabel: "Request a review",
    price: 195,
    description: "Have a draft? I’ll give you written feedback on the project description, artistic approach, support materials, budget, and timeline. I’ll flag what’s clear and where more detail would help.",
  },
  {
    name: "Full Consultation",
    actionLabel: "Get in touch",
    contactAnchor: "#grant-contact",
    price: 385,
    description: "Want support through revisions? This includes a written review of your application, a 60-minute online session to talk through the feedback, and a final review after you revise.",
  },
];

const consultingTestimonial = {
  name: "Sandra Bromley",
  excerpt: "",
  fullQuote: "",
};

function ConsultingPage() {
  const fundingFactsRef = useRef<HTMLElement>(null);
  const bookingDialogRef = useRef<HTMLDialogElement>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Canada Council Grant Consulting | Oliver McGarvey";
    return () => { document.title = previousTitle; };
  }, []);

  useEffect(() => {
    const section = fundingFactsRef.current;
    if (
      !section ||
      typeof IntersectionObserver === "undefined" ||
      typeof section.animate !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      section.getBoundingClientRect().top < window.innerHeight
    ) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      section.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 1000,
        easing: "ease-out",
      });
      observer.disconnect();
    }, { threshold: 0.1 });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grant-page">
      <style>{`
        .grant-page {
          --grant-blue: #155dc6;
          position: fixed;
          inset: 0;
          overflow: auto;
          background: #fff;
          color: #141414;
          font: 400 16px/1.55 "Avenir Next", "Helvetica Neue", Helvetica, Arial, sans-serif;
          color-scheme: light;
        }
        .grant-page *, .grant-page *::before, .grant-page *::after { box-sizing: border-box; }
        .grant-page a { color: inherit; }
        .grant-page main, .grant-page footer {
          width: min(calc(100% - 48px), 1060px);
          margin-inline: auto;
        }
        .grant-page .grant-masthead {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          padding: 42px 44px 0 52px;
          line-height: 1.15;
          text-transform: uppercase;
        }
        .grant-page .grant-masthead a { text-decoration: none; }
        .grant-page .grant-name { font-size: 14px; letter-spacing: .16em; opacity: .88; }
        .grant-page .grant-role {
          margin-top: 5px;
          font-size: 12px;
          letter-spacing: .13em;
          opacity: .55;
        }
        .grant-page .grant-portfolio-link {
          font-size: 15.5px;
          letter-spacing: .13em;
          opacity: .76;
          filter: blur(0px);
          transition: opacity 320ms ease, filter 420ms ease;
        }
        @media (hover: hover) {
          .grant-page .grant-portfolio-link:hover { opacity: .96; filter: blur(2px); }
        }
        @media (max-width: 900px) {
          .grant-page .grant-masthead { padding: 46px 20px 0; }
          .grant-page .grant-name, .grant-page .grant-portfolio-link {
            font-size: 13.25px;
            font-weight: 500;
            letter-spacing: .17em;
          }
          .grant-page .grant-role { margin-top: 8px; font-size: 11.25px; letter-spacing: .135em; }
        }
        .grant-page h1, .grant-page h2, .grant-page h3, .grant-page p { margin: 0; }
        .grant-page .grant-intro {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, .85fr);
          align-items: start;
          gap: clamp(26px, 3vw, 36px) clamp(24px, 5vw, 72px);
          padding: clamp(50px, 8vw, 100px) 0 clamp(56px, 8vw, 96px);
        }
        .grant-page .grant-heading { grid-column: 1 / -1; }
        .grant-page .grant-intro h1 {
          color: var(--grant-blue);
          font-size: clamp(34px, 5.3vw, 68px);
          line-height: 1.02;
          font-weight: 450;
          letter-spacing: -.052em;
        }
        .grant-page .grant-byline { display: none; }
        .grant-page .grant-lead {
          color: #141414;
          max-width: 29ch;
          font-size: clamp(16px, 1.8vw, 19px);
          line-height: 1.45;
        }
        .grant-page .grant-intro-copy { max-width: 47ch; color: #363636; }
        .grant-page .grant-intro-copy p + p { margin-top: 16px; }
        .grant-page h2 { margin-bottom: 16px; font-size: 23px; font-weight: 500; letter-spacing: -.025em; }
        .grant-page .grant-services { border-top: 1px solid #cfcfcf; }
        .grant-page article {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: center;
          gap: 12px clamp(24px, 5vw, 72px);
          padding: 23px 0;
          border-bottom: 1px solid #dbdbdb;
          transition: background-color 240ms ease;
        }
        @media (hover: hover) {
          .grant-page article:hover { background-color: #f7f7f7; }
        }
        @media (prefers-reduced-motion: reduce) {
          .grant-page article { transition: none; }
        }
        .grant-page h3 { font-size: 16px; font-weight: 550; }
        .grant-page .grant-price { white-space: nowrap; text-align: right; font-variant-numeric: tabular-nums; }
        .grant-page .grant-service-copy { max-width: 62ch; }
        .grant-page .grant-service-copy h3 { margin-bottom: 5px; }
        .grant-page .grant-service-action {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0 22px;
        }
        .grant-page .grant-service-action .grant-price { min-width: 5.5ch; }
        .grant-page .grant-service-action a {
          display: inline-flex;
          align-items: center;
          min-height: 44px;
          width: 23ch;
          max-width: 100%;
          color: var(--grant-blue);
          font-size: 14px;
          font-weight: 550;
          text-underline-offset: .22em;
        }
        .grant-page .grant-price span { font-size: 11px; color: #595959; }
        .grant-page .grant-service-description, .grant-page .grant-about { color: #444; }
        .grant-page .grant-intro-call {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 9px;
          max-width: 37ch;
          margin-top: 38px;
        }
        .grant-page .grant-intro-call p { color: #444; font-size: 14px; }
        .grant-booking-dialog {
          width: min(calc(100% - 48px), 1060px);
          height: min(86vh, 840px);
          max-width: none;
          max-height: none;
          padding: 0;
          border: 0;
          color: #141414;
          background: #fff;
        }
        .grant-booking-dialog::backdrop { background: rgba(0,0,0,.4); }
        .grant-booking-content { display: flex; flex-direction: column; height: 100%; }
        .grant-booking-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding: 8px 16px;
          border-bottom: 1px solid #dbdbdb;
          font-size: 13px;
        }
        .grant-booking-bar h2 { margin: 0; font-size: 15px; }
        .grant-booking-bar a { margin-left: auto; }
        .grant-booking-bar button {
          min-height: 44px;
          margin: 0;
          padding: 0 8px;
          border: 0;
          background: transparent;
          color: inherit;
          font: inherit;
          cursor: pointer;
        }
        .grant-booking-frame { flex: 1; width: 100%; min-height: 0; border: 0; }
        @media (max-width: 700px) {
          .grant-booking-dialog { width: calc(100% - 16px); height: calc(100dvh - 16px); }
          .grant-booking-bar { padding-inline: 10px; }
        }
        .grant-page .grant-testimonial {
          max-width: 61ch;
          margin-top: clamp(42px, 6vw, 68px);
          padding: 20px clamp(18px, 3vw, 30px);
          background: #f5f8fc;
          border-left: 2px solid var(--grant-blue);
        }
        .grant-page .grant-testimonial h2 { margin-bottom: 8px; }
        .grant-page .grant-testimonial blockquote { font-size: clamp(17px, 2vw, 21px); }
        .grant-page .grant-testimonial figure,
        .grant-page .grant-testimonial blockquote { margin: 0; }
        .grant-page .grant-testimonial figcaption { margin-top: 8px; font-size: 14px; color: #444; }
        .grant-page .grant-testimonial details { margin-top: 10px; }
        .grant-page .grant-testimonial summary {
          width: fit-content;
          padding: 8px 0;
          cursor: pointer;
          font-size: 14px;
        }
        .grant-page .grant-testimonial details[open] .grant-read-more,
        .grant-page .grant-testimonial details:not([open]) .grant-read-less { display: none; }
        .grant-page .grant-bio {
          display: grid;
          grid-template-columns: minmax(0, 61ch) minmax(0, 300px);
          column-gap: clamp(24px, 3vw, 38px);
          margin-top: clamp(54px, 8vw, 94px);
        }
        .grant-page .grant-bio h2 { grid-column: 1 / -1; }
        .grant-page .grant-portrait { align-self: start; margin: 0; }
        .grant-page .grant-portrait img { display: block; width: 100%; height: auto; }
        .grant-page .grant-about { max-width: 61ch; }
        .grant-page .grant-about p + p { margin-top: 15px; }
        .grant-page .grant-process { margin-top: clamp(22px, 3vw, 34px); }
        .grant-page .grant-about .grant-contact { margin-top: 24px; }
        .grant-page .grant-contact-email {
          display: block;
          margin-top: 8px;
          font-size: 14px;
          overflow-wrap: anywhere;
        }
        .grant-page a.grant-primary-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 52px;
          padding: 12px 26px;
          background: var(--grant-blue);
          border-radius: 0;
          color: #fff;
          text-decoration: none;
          font-weight: 500;
          text-transform: uppercase;
        }
        .grant-page a.grant-primary-button:hover { background: #104da6; }
        .grant-page a.grant-primary-button:focus-visible { outline: 2px solid var(--grant-blue); outline-offset: 4px; }
        .grant-page .grant-facts {
          margin-top: clamp(52px, 8vw, 88px);
          padding-top: 20px;
          border-top: 1px solid #dbdbdb;
        }
        .grant-page .grant-facts dl {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px 36px;
          margin: 0;
        }
        .grant-page .grant-facts dt { font-size: 19px; font-weight: 550; }
        .grant-page .grant-facts dd { margin: 3px 0 0; color: #444; font-size: 14px; }
        .grant-page .grant-facts a { text-underline-offset: .2em; }
        @media (max-width: 700px) {
          .grant-page .grant-facts dl { grid-template-columns: 1fr; }
        }
        .grant-page footer {
          border-top: 1px solid #dbdbdb;
          margin-top: 56px;
          padding: 16px 0 32px;
          color: #595959;
          font-size: 12px;
        }
        @media (max-width: 700px) {
          .grant-page .grant-masthead { justify-content: flex-end; padding: 24px 24px 0; }
          .grant-page .grant-masthead a { font-size: 11px; letter-spacing: .12em; white-space: nowrap; }
          .grant-page .grant-identity { display: none; }
          .grant-page .grant-byline { display: block; margin-top: 8px; color: #444; font-size: 14px; }
          .grant-page .grant-intro, .grant-page .grant-bio { grid-template-columns: 1fr; }
          .grant-page .grant-intro { padding-top: 32px; }
          .grant-page .grant-intro-call a.grant-primary-button {
            min-height: 46px;
            padding: 10px 18px;
            font-size: 14px;
          }
          .grant-page .grant-bio { gap: 0; }
          .grant-page .grant-portrait { width: min(66%, 270px); margin-top: 24px; }
          .grant-page article { grid-template-columns: minmax(0, 1fr); gap: 6px; padding: 17px 0; }
          .grant-page .grant-service-action .grant-price { min-width: 0; text-align: left; }
          .grant-page .grant-service-action a { width: auto; }
        }
      `}</style>
      <div className="grant-masthead">
        <div className="grant-identity">
          <a className="grant-name" href="/">Oliver McGarvey</a>
          <div className="grant-role">Writer - Director - Consultant</div>
        </div>
        <a className="grant-portfolio-link" href="/">My Films</a>
      </div>
      <main>
        <div className="grant-intro">
          <div className="grant-heading">
            <h1>Grant Consulting</h1>
            <p className="grant-byline">with Oliver McGarvey</p>
          </div>
          <div>
            <p className="grant-lead">Canada Council grant support for filmmakers and artists.</p>
            <div className="grant-intro-call">
              <a
                className="grant-primary-button"
                href={INTRO_BOOKING_URL}
                aria-haspopup="dialog"
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  const dialog = bookingDialogRef.current;
                  if (!dialog || typeof dialog.showModal !== "function") return;
                  event.preventDefault();
                  dialog.showModal();
                  setBookingOpen(true);
                }}
              >
                Book a free 15-minute intro
              </a>
              <p>Bring an idea, a draft, or just a question.</p>
            </div>
          </div>
          <div className="grant-intro-copy">
            <p>
              If you’re stuck on a grant application or overwhelmed by the process, we can work through it
              together. I’ll help you decide what to include and how to give the jury a compelling reason
              to fund your project.
            </p>
            <p>
              I’ve served on four Canada Council juries and secured over $250,000 CAD in grants for my own work.
              I’m happy to share what I’ve learned.
            </p>
          </div>
        </div>

        <section aria-labelledby="grant-services-heading">
          <h2 id="grant-services-heading">Services</h2>
          <div className="grant-services">
            {consultingServices.map((service) => (
              <article key={service.name}>
                <div className="grant-service-copy">
                  <h3>{service.name}</h3>
                  <p className="grant-service-description">{service.description}</p>
                </div>
                <div className="grant-service-action">
                  <p className="grant-price">${service.price} <span>CAD</span></p>
                  <a
                    href={service.contactAnchor ?? `mailto:olivermcgarveyconsultant@gmail.com?subject=${encodeURIComponent(service.name)}`}
                    aria-label={`${service.actionLabel} about ${service.name}`}
                  >
                    {service.actionLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {(consultingTestimonial.excerpt || consultingTestimonial.fullQuote) && (
          <section className="grant-testimonial" aria-labelledby="grant-testimonial-heading">
            <h2 id="grant-testimonial-heading">Testimonials</h2>
            <figure>
              <blockquote>{consultingTestimonial.excerpt || consultingTestimonial.fullQuote}</blockquote>
              <figcaption>{consultingTestimonial.name}</figcaption>
              {consultingTestimonial.excerpt && consultingTestimonial.fullQuote && (
                <details>
                  <summary>
                    <span className="grant-read-more">Read more</span>
                    <span className="grant-read-less">Read less</span>
                  </summary>
                  <blockquote>{consultingTestimonial.fullQuote}</blockquote>
                </details>
              )}
            </figure>
          </section>
        )}

        <section className="grant-bio" aria-labelledby="grant-about-heading">
          <h2 id="grant-about-heading">About Oliver</h2>
          <div className="grant-about">
            <p>
              I’m a Canadian writer, director, and grant consultant based between Edmonton and Berlin.
              I make narrative, documentary, and experimental films alongside commissioned work.
            </p>
            <p>
              My films have been released in cinemas internationally and appeared on Netflix and NOWNESS.
              Sharon Stone served as an executive producer on one of them. My work has been covered by
              The Guardian, CBC, Film Review Daily, Variety, The Times, and Vogue.
            </p>
            <p>
              I’ve received funding from the Canada Council for the Arts, AMF, AFA, EAC, and Telefilm Canada.
            </p>
          </div>
          <figure className="grant-portrait">
            <img src="/assets/headshot.webp?v=19687b0" alt="Oliver McGarvey smiling" width={328} height={301} loading="lazy" />
          </figure>
        </section>

        <section className="grant-process" aria-labelledby="grant-process-heading">
          <h2 id="grant-process-heading">How I work</h2>
          <div className="grant-about">
            <p>
              When I read your draft, I’ll tell you what I can picture, where I get lost, and what I’d like
              to know more about.
            </p>
            <p>
              As a Canada Council juror, I’ve reviewed more than 600 projects and helped decide which ones
              to fund. Every project calls for a different balance between concept, form, artist
              profile, collaborators, support materials, and budget. Working through those choices can
              strengthen both the application and the project itself.
            </p>
            <p>
              AI and grant ghostwriters can help put words on the page. The artists reviewing your application
              want to hear your voice. We can get into the choices behind the work and find a clear way to
              explain them in your own words.
            </p>
            <p>
              If you’re just getting started, feel free to get in touch. I’d be happy to hear what you’re working
              on and where you are in the process. It’s fine if you haven’t picked a project or started a draft.
              We can figure out where to start and get you one step closer to making the work.
            </p>
            <p id="grant-contact" className="grant-contact" tabIndex={-1}>
              <a className="grant-primary-button" href="mailto:olivermcgarveyconsultant@gmail.com?subject=Canada%20Council%20grant%20consulting">
                Get in touch
              </a>
              <span className="grant-contact-email">olivermcgarveyconsultant@gmail.com</span>
            </p>
          </div>
        </section>

        <section ref={fundingFactsRef} className="grant-facts" aria-labelledby="grant-facts-heading">
          <h2 id="grant-facts-heading">Arts funding at a glance</h2>
          <dl>
            <div>
              <dt>Up to $75,000 CAD per application</dt>
              <dd><a href="https://canadacouncil.ca/funding/grants/explore-and-create">Canada Council Artistic Creation</a></dd>
              <dd>$150,000 max per calendar year · <a href="https://canadacouncil.ca/funding/grants/deadlines">Rolling deadline</a></dd>
            </div>
            <div>
              <dt>$308.6 million</dt>
              <dd>given in <a href="https://canadacouncil.ca/research/stats-and-stories">Canada Council grants</a> in 2025–26</dd>
            </div>
            <div>
              <dt>$25 million over five years</dt>
              <dd><a href="https://canadacouncil.ca/funding/strategic-funds/alberta-focus-fund">Canada Council’s Alberta Focus Fund</a>, starting in 2026–27</dd>
            </div>
          </dl>
        </section>
      </main>
      <footer>Independent consulting service. No affiliation with or endorsement from the Canada Council for the Arts.</footer>
      <dialog
        ref={bookingDialogRef}
        className="grant-booking-dialog"
        aria-labelledby="grant-booking-title"
        onClose={() => setBookingOpen(false)}
      >
        <div className="grant-booking-content">
          <div className="grant-booking-bar">
            <h2 id="grant-booking-title">Free 15-minute intro</h2>
            <a href={INTRO_BOOKING_URL} target="_blank" rel="noreferrer">Open in Google Calendar</a>
            <button type="button" onClick={() => bookingDialogRef.current?.close()}>Close</button>
          </div>
          {bookingOpen ? (
            <iframe
              className="grant-booking-frame"
              src={INTRO_EMBED_URL}
              title="Book a free 15-minute grant consulting intro"
            />
          ) : null}
        </div>
      </dialog>
      <Analytics />
    </div>
  );
}

export default function App() {
  const path = typeof window === "undefined" ? "/" : window.location.pathname.replace(/\/+$/, "");
  return path === CONSULTING_PATH ? <ConsultingPage /> : <PortfolioApp />;
}

function PortfolioApp() {
  const isMobile = useIsMobile();
const isMobileLandscape =
  isMobile &&
  typeof window !== "undefined" &&
  window.innerWidth > window.innerHeight &&
  window.innerHeight < 520;

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);
  const mobileCommercialLastScrollYRef = useRef(0);
  const mobileCommercialScrollDistanceRef = useRef(0);
  const mobileCommercialScrollDirectionRef = useRef<"up" | "down" | null>(null);
  const desktopScrollRef = useRef<HTMLDivElement | null>(null);
  const desktopCardRefs = useRef<Array<HTMLElement | null>>([]);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const navLockUntilRef = useRef(0);

  const controlsTimerRef = useRef<number | null>(null);
  const cursorTimerRef = useRef<number | null>(null);
  const cueTimerRef = useRef<number | null>(null);
  const roleTextSwapTimerRef = useRef<number | null>(null);
  const roleFadeInTimerRef = useRef<number | null>(null);
  const switchTimerRef = useRef<number | null>(null);
  const desktopGalleryVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const pendingFullscreenTimeRef = useRef<number | null>(null);
  const galleryProgressRefs = useRef<(HTMLDivElement | null)[]>([]);
const fullscreenProgressRef = useRef<HTMLDivElement | null>(null);
const progressAnimationRef = useRef<number | null>(null);

const reelReturnRef = useRef<{
  hasEntered: boolean;
  section: "narrative" | "commercial";
  currentIndex: number;
  displayIndex: number;
  desktopScrollIndex: number;
} | null>(null);

  const [hasEntered, setHasEntered] = useState(false);
  const [landingVisible, setLandingVisible] = useState(false);
  const [landingChoicesVisible, setLandingChoicesVisible] = useState(false);

  const [section, setSection] = useState<"narrative" | "commercial">("narrative");
const [navHover, setNavHover] = useState<"narrative" | "commercial" | "about" | "reel" | null>(null);
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false);

  const projects = section === "narrative"
    ? narrativeProjects
    : isMobile ? commercialFilms : commercialProjects;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [isSwitching, setIsSwitching] = useState(false);

  const [isActive, setIsActive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
const [isFullscreen, setIsFullscreen] = useState(false);
const [fullscreenProjectOverride, setFullscreenProjectOverride] = useState<Project | null>(null);
  const [showControls, setShowControls] = useState(false);
  const [cursorHidden, setCursorHidden] = useState(false);
  const [isBioOpen, setIsBioOpen] = useState(false);
  const [bioLinkHover, setBioLinkHover] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const [roleText, setRoleText] = useState("");
  const [roleVisible, setRoleVisible] = useState(true);

  const [centerCue, setCenterCue] = useState<"play" | "pause" | null>(null);
  const [desktopActiveProjectIndex, setDesktopActiveProjectIndex] = useState<number | null>(null);
  const [desktopScrollIndex, setDesktopScrollIndex] = useState(0);
  const [showDesktopScrollCounter, setShowDesktopScrollCounter] = useState(false);
  const desktopScrollCounterTimerRef = useRef<number | null>(null);
  const [desktopHoveredProjectIndex, setDesktopHoveredProjectIndex] = useState<number | null>(null);
  const [desktopGalleryPlaying, setDesktopGalleryPlaying] = useState(true);
  const [episodeByProjectId, setEpisodeByProjectId] = useState<Record<string, number>>({});

const getProjectId = (project: Project, index: number) =>
  project.id || `${section}-${project.title}-${index}`;

const getActiveEpisodeIndex = (project: Project, index: number) => {
  const id = getProjectId(project, index);
  const max = project.episodes?.length || 1;
  return Math.min(episodeByProjectId[id] ?? 0, max - 1);
};

const setProjectEpisode = (project: Project, index: number, episodeIndex: number) => {
  const id = getProjectId(project, index);

  setEpisodeByProjectId((prev) => ({
    ...prev,
    [id]: episodeIndex,
  }));

  setVideoReady(false);
  pendingFullscreenTimeRef.current = null;

  if (desktopActiveProjectIndex === index) {
    setDesktopGalleryPlaying(true);
  }
};

const playNextEpisode = (project: Project, index: number) => {
  if (!project.episodes?.length) return false;

  const currentEpisode = getActiveEpisodeIndex(project, index);
  const nextEpisode = currentEpisode >= project.episodes.length - 1 ? 0 : currentEpisode + 1;

  setProjectEpisode(project, index, nextEpisode);
  setIsActive(true);
  setIsPlaying(true);
  setDesktopGalleryPlaying(true);
  setShowControls(true);
  pendingFullscreenTimeRef.current = null;

  return true;
};

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileContactOpen, setMobileContactOpen] = useState(false);
  const [mobileCommercialCompactHeaderVisible, setMobileCommercialCompactHeaderVisible] =
    useState(false);
const [mobileActiveProject, setMobileActiveProject] = useState<Project | null>(null);
const [mobileActiveEpisodeIndex, setMobileActiveEpisodeIndex] = useState(0);

  const handleMobileCommercialScroll = (
    event: React.UIEvent<HTMLDivElement>,
  ) => {
    if (!isMobile || section !== "commercial") return;

    const nextY = event.currentTarget.scrollTop;
    const previousY = mobileCommercialLastScrollYRef.current;
    const delta = nextY - previousY;
    mobileCommercialLastScrollYRef.current = nextY;

    const mastheadHoldY =
      typeof window !== "undefined"
        ? Math.max(520, window.innerHeight * 0.75)
        : 520;

    if (nextY < mastheadHoldY) {
      mobileCommercialScrollDistanceRef.current = 0;
      mobileCommercialScrollDirectionRef.current = null;
      setMobileCommercialCompactHeaderVisible(true);
      return;
    }

    if (Math.abs(delta) < 1) return;

    const nextDirection: "up" | "down" = delta < 0 ? "up" : "down";

    if (mobileCommercialScrollDirectionRef.current !== nextDirection) {
      mobileCommercialScrollDirectionRef.current = nextDirection;
      mobileCommercialScrollDistanceRef.current = 0;
    }

    mobileCommercialScrollDistanceRef.current += Math.abs(delta);

    if (
      nextDirection === "up" &&
      mobileCommercialScrollDistanceRef.current > 24
    ) {
      setMobileCommercialCompactHeaderVisible(true);
      mobileCommercialScrollDistanceRef.current = 0;
    }

    if (
      nextDirection === "down" &&
      mobileCommercialScrollDistanceRef.current > 58
    ) {
      setMobileCommercialCompactHeaderVisible(false);
      mobileCommercialScrollDistanceRef.current = 0;
    }
  };

  useEffect(() => {
    mobileCommercialLastScrollYRef.current =
      mobileScrollRef.current?.scrollTop || 0;
    mobileCommercialScrollDistanceRef.current = 0;
    mobileCommercialScrollDirectionRef.current = null;
    setMobileCommercialCompactHeaderVisible(
      isMobile && hasEntered && section === "commercial",
    );
  }, [isMobile, section, hasEntered]);

  const safeDisplayIndex =
    displayIndex >= 0 && displayIndex < projects.length ? displayIndex : 0;
const current = fullscreenProjectOverride || projects[safeDisplayIndex];
const currentEpisodeIndex = getActiveEpisodeIndex(current, safeDisplayIndex);
const currentVideo = getEpisodeVideo(current, currentEpisodeIndex);
const currentCredits = getFilmCredits(current, currentEpisodeIndex);
const currentVimeo = getEpisode(current, currentEpisodeIndex)?.vimeo;
const hasVideo = !!currentVideo || !!currentVimeo;
  const fullscreenObjectFit = "contain";
  const showFullscreenImageMeta = isFullscreen && !hasVideo;
  const showFullscreenVideoMeta = isFullscreen && hasVideo && showControls;

  const frameWidth = isMobile ? "92vw" : "60vw";
  const frameMaxWidth = isMobile ? "none" : "1020px";

  const metaBottom = isMobile ? 28 : 42;
  const rightMetaBottom = metaBottom;
  const fullscreenMetaBottom = isMobile ? 110 : 90;
  const fullscreenRightMetaBottom = fullscreenMetaBottom;

  useEffect(() => {
    const timerA = window.setTimeout(() => {
      setLandingVisible(true);
    }, 120);

    const timerB = window.setTimeout(() => {
      setLandingChoicesVisible(true);
    }, 520);

    return () => {
      window.clearTimeout(timerA);
      window.clearTimeout(timerB);
    };
  }, []);

  useEffect(() => {
    const previousOverscrollX = document.documentElement.style.overscrollBehaviorX;
    const previousOverscrollY = document.documentElement.style.overscrollBehaviorY;
    const previousBodyOverscrollX = document.body.style.overscrollBehaviorX;
    const previousBodyOverscrollY = document.body.style.overscrollBehaviorY;

    document.documentElement.style.overscrollBehaviorX = "none";
    document.documentElement.style.overscrollBehaviorY = "none";
    document.body.style.overscrollBehaviorX = "none";
    document.body.style.overscrollBehaviorY = "none";

    return () => {
      document.documentElement.style.overscrollBehaviorX = previousOverscrollX;
      document.documentElement.style.overscrollBehaviorY = previousOverscrollY;
      document.body.style.overscrollBehaviorX = previousBodyOverscrollX;
      document.body.style.overscrollBehaviorY = previousBodyOverscrollY;
    };
  }, []);

  useEffect(() => {
    if (!isMobile) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [isMobile]);

  useEffect(() => {
if (mobileActiveProject) {
  setMobileMenuOpen(false);
  setMobileAboutOpen(false);
  setMobileContactOpen(false);
}
  }, [mobileActiveProject]);

  useEffect(() => {
    desktopGalleryVideoRefs.current = [];
    galleryProgressRefs.current = [];

    setCurrentIndex(0);
    setDisplayIndex(0);
    setIsSwitching(false);
    setIsActive(false);
    setIsPlaying(true);
    setShowControls(false);
    setCursorHidden(false);
    setCenterCue(null);
setMobileActiveProject(null);
setMobileActiveEpisodeIndex(0);
    setDesktopActiveProjectIndex(null);
    setDesktopHoveredProjectIndex(null);
    setDesktopGalleryPlaying(true);
    pendingFullscreenTimeRef.current = null;

    if (isMobile) {
      setMobileMenuOpen(false);
      setMobileAboutOpen(false);
      setMobileContactOpen(false);
    }

const nextRole = hasEntered
  ? section === "narrative"
    ? "Writer · Director"
    : "Director · DOP · Editor"
  : "";

    setRoleVisible(false);

    if (roleTextSwapTimerRef.current) window.clearTimeout(roleTextSwapTimerRef.current);
    if (roleFadeInTimerRef.current) window.clearTimeout(roleFadeInTimerRef.current);

    roleTextSwapTimerRef.current = window.setTimeout(() => {
      setRoleText(nextRole);
    }, 260);

    roleFadeInTimerRef.current = window.setTimeout(() => {
      setRoleVisible(true);
    }, 320);
  }, [section, hasEntered, isMobile]);

  useEffect(() => {
    setVideoReady(!hasVideo);
  }, [displayIndex, hasVideo, section]);

  useEffect(() => {
    if (currentIndex >= projects.length) {
      setCurrentIndex(0);
      setDisplayIndex(0);
      return;
    }

    if (currentIndex === displayIndex) return;

    setIsSwitching(true);

    if (switchTimerRef.current) window.clearTimeout(switchTimerRef.current);

    switchTimerRef.current = window.setTimeout(() => {
      setDisplayIndex(currentIndex);
      setIsSwitching(false);
      navLockUntilRef.current = performance.now() + 220;
    }, 220);

    return () => {
      if (switchTimerRef.current) window.clearTimeout(switchTimerRef.current);
    };
  }, [currentIndex, displayIndex, projects.length]);

  useEffect(() => {
    setIsPlaying(true);
    setShowControls(isFullscreen);
    setCursorHidden(false);
    setCenterCue(null);

    if (hasVideo) {
      setIsActive(isFullscreen);
      if (isFullscreen) {
        setIsMuted(false);
      }
    } else {
      setIsActive(true);
    }
  }, [displayIndex, hasVideo, isFullscreen, section]);

  useEffect(() => {
    if (!videoRef.current || isMobile) return;

    const video = videoRef.current;

    video.muted = isMuted;
    video.volume = isMuted ? 0 : 1;

    if (!hasVideo || !isActive) {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // ignore
      }
      return;
    }

    if (isPlaying) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }

    if (isFullscreen && hasVideo) {
      video.muted = isMuted;
      video.volume = isMuted ? 0 : 1;

      if (isPlaying) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }
  }, [isActive, isPlaying, isMuted, hasVideo, isFullscreen, displayIndex, isMobile, videoReady, currentVideo]);
  useEffect(() => {
    if (
      isMobile ||
      !hasEntered ||
      isFullscreen ||
      !desktopGalleryPlaying ||
      desktopActiveProjectIndex === null
    ) return;

    const container = desktopScrollRef.current;
    const video = desktopGalleryVideoRefs.current[desktopActiveProjectIndex];
    if (!container || !video) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) return;
      video.pause();
      setDesktopGalleryPlaying(false);
    }, { root: container });
    observer.observe(video);

    return () => {
      observer.takeRecords();
      observer.disconnect();
    };
  }, [
    isMobile,
    hasEntered,
    isFullscreen,
    desktopGalleryPlaying,
    desktopActiveProjectIndex,
    episodeByProjectId,
  ]);

useEffect(() => {
  if (progressAnimationRef.current) {
    window.cancelAnimationFrame(progressAnimationRef.current);
  }

  const updateProgress = () => {
    const galleryVideo =
      desktopActiveProjectIndex !== null
        ? desktopGalleryVideoRefs.current[desktopActiveProjectIndex]
        : null;

    const galleryProgress =
      desktopActiveProjectIndex !== null
        ? galleryProgressRefs.current[desktopActiveProjectIndex]
        : null;

    if (galleryVideo && galleryProgress && galleryVideo.duration) {
      const progress = galleryVideo.currentTime / galleryVideo.duration;
      galleryProgress.style.transform = `scaleX(${progress})`;
    }

    const fullscreenVideo = videoRef.current;

    if (fullscreenVideo && fullscreenProgressRef.current && fullscreenVideo.duration) {
      const progress = fullscreenVideo.currentTime / fullscreenVideo.duration;
      fullscreenProgressRef.current.style.transform = `scaleX(${progress})`;
    }

    progressAnimationRef.current = window.requestAnimationFrame(updateProgress);
  };

  progressAnimationRef.current = window.requestAnimationFrame(updateProgress);

  return () => {
    if (progressAnimationRef.current) {
      window.cancelAnimationFrame(progressAnimationRef.current);
    }
  };
}, [desktopActiveProjectIndex, isFullscreen, displayIndex, currentEpisodeIndex]);
  useEffect(() => {
    if (isMobile) return;

    const handleFullscreenChange = () => {
      const active = !!document.fullscreenElement;

if (!active) {
  if (fullscreenProjectOverride?.id === "director-reel") {
    setShowControls(true);
    setCursorHidden(false);
    return;
  }

  setIsFullscreen(false);
  setFullscreenProjectOverride(null);
  setShowControls(false);
  setCursorHidden(false);
  return;
}

      setIsFullscreen(true);
      setShowControls(true);
      setCursorHidden(false);

      if (hasVideo) {
        setIsMuted(false);
        setIsActive(true);
        setIsPlaying(true);

        if (videoRef.current) {
          videoRef.current.muted = false;
          videoRef.current.volume = 1;
          videoRef.current.play().catch(() => {});
        }
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [hasVideo, isMobile]);

useEffect(() => {
  if (isMobile || !isFullscreen) return;

  // Reel opens inside the site's fullscreen-style viewer,
  // but does not automatically force browser/native fullscreen.
  if (fullscreenProjectOverride?.id === "director-reel") {
    return;
  }

  const frameId = window.requestAnimationFrame(() => {
    if (!frameRef.current) return;
    if (document.fullscreenElement) return;

    frameRef.current.requestFullscreen?.().catch(() => {});
  });

  return () => {
    window.cancelAnimationFrame(frameId);
  };
}, [isFullscreen, isMobile, displayIndex, fullscreenProjectOverride]);

  useEffect(() => {
    if (isMobile) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      const isEditable =
        tag === "input" ||
        tag === "textarea" ||
        target?.isContentEditable;

if (isEditable || target?.closest("button, a[href]")) return;
if (e.code !== "Space") return;

if (isFullscreen && currentVimeo) return;
if (!isFullscreen && desktopActiveProjectIndex !== null) {
  const activeProject = projects[desktopActiveProjectIndex];
  if (activeProject && getEpisode(activeProject, getActiveEpisodeIndex(activeProject, desktopActiveProjectIndex))?.vimeo) return;
}
if (!hasVideo && desktopActiveProjectIndex === null) return;

e.preventDefault();

if (!isFullscreen && desktopActiveProjectIndex !== null) {
  setDesktopGalleryPlaying((prev) => !prev);
  return;
}

if (!hasVideo) return;

if (!isActive) {
  activateVideo();
  flashCenterCue("play", 700);
  return;
}

const nextPlaying = !isPlaying;
setIsPlaying(nextPlaying);
revealControls();
flashCenterCue(nextPlaying ? "pause" : "play", 800);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobile, hasVideo, isActive, isPlaying, isFullscreen, desktopActiveProjectIndex, currentVimeo, projects, episodeByProjectId]);

  useEffect(() => {
    return () => {
      [
        controlsTimerRef,
        cursorTimerRef,
        cueTimerRef,
        roleTextSwapTimerRef,
        roleFadeInTimerRef,
        switchTimerRef,
      ].forEach((ref) => {
        if (ref.current) window.clearTimeout(ref.current);
      });
    };
  }, []);

  const scheduleControlsHide = (delay = 1800) => {
    if (controlsTimerRef.current) window.clearTimeout(controlsTimerRef.current);
    controlsTimerRef.current = window.setTimeout(() => {
      setShowControls(false);
    }, delay);
  };

  const scheduleCursorHide = (delay = 1400) => {
    if (cursorTimerRef.current) window.clearTimeout(cursorTimerRef.current);
    cursorTimerRef.current = window.setTimeout(() => {
      setCursorHidden(true);
    }, delay);
  };

  const revealControls = () => {
    setShowControls(true);
    setCursorHidden(false);
    scheduleControlsHide(isFullscreen ? 1800 : 1500);
    scheduleCursorHide(isFullscreen || hasVideo ? 1400 : 1800);
  };

  const flashCenterCue = (type: "play" | "pause", duration = 900) => {
    if (cueTimerRef.current) window.clearTimeout(cueTimerRef.current);
    setCenterCue(type);
    cueTimerRef.current = window.setTimeout(() => {
      setCenterCue(null);
    }, duration);
  };

  const activateVideo = () => {
    if (!hasVideo) return;
    setIsMuted(false);
    setIsActive(true);
    setIsPlaying(true);
    revealControls();
    setCursorHidden(false);
  };

  const handleMouseEnter = () => {
    revealControls();
    if (hasVideo && isActive) {
      flashCenterCue(isPlaying ? "pause" : "play", 800);
    }
  };

  const handleMouseMove = () => {
    revealControls();
    if (hasVideo && isActive) {
      flashCenterCue(isPlaying ? "pause" : "play", 800);
    }
  };

  const handleMouseLeave = () => {
    scheduleControlsHide(700);
    if (hasVideo || isFullscreen) {
      scheduleCursorHide(600);
    }
  };

  const handleViewerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    if (!frameRef.current) return;

    const rect = frameRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const edgeZone = !isFullscreen ? 90 : 72;

    if (x < edgeZone || x > rect.width - edgeZone) return;
    if (!hasVideo) return;

    if (!isActive) {
      activateVideo();
      flashCenterCue("play", 700);
      return;
    }

    const nextPlaying = !isPlaying;
    setIsPlaying(nextPlaying);
    revealControls();
    flashCenterCue(nextPlaying ? "pause" : "play", 800);
  };

  const toggleMute = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (!hasVideo) return;
    setIsMuted((prev) => !prev);
    revealControls();
  };

  const toggleFullscreen = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    revealControls();

    if (!frameRef.current || isMobile) return;

    try {
      if (document.fullscreenElement === frameRef.current) {
        await document.exitFullscreen();
      } else {
        if (hasVideo) {
          setIsMuted(false);
          setIsActive(true);
          setIsPlaying(true);

          if (videoRef.current) {
            videoRef.current.muted = false;
            videoRef.current.volume = 1;
          }
        }

        await frameRef.current.requestFullscreen();

        if (hasVideo && videoRef.current) {
          videoRef.current.muted = false;
          videoRef.current.volume = 1;
          videoRef.current.play().catch(() => {});
        }
      }
    } catch {
      // ignore
    }
  };

const goPrev = (e?: React.MouseEvent) => {
  e?.stopPropagation();
  if (fullscreenProjectOverride) return;
  setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
};

const goNext = (e?: React.MouseEvent) => {
  e?.stopPropagation();
  if (fullscreenProjectOverride) return;
  setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
};

      const handleWheelSwipe = (e: React.WheelEvent<HTMLDivElement>) => {
    if (isMobile || isBioOpen || !hasEntered || isSwitching || !isFullscreen) return;

    const now = performance.now();
    if (now < navLockUntilRef.current) return;

    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);
    const isHorizontalSwipe = absX >= 24 && absX > absY;

    if (!isHorizontalSwipe) return;

    e.preventDefault();
    e.stopPropagation();

    navLockUntilRef.current = now + 650;

    if (e.deltaX > 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isMobile) return;
    if (isBioOpen || !hasEntered || isSwitching) return;

    const touch = e.touches[0];
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isMobile) return;

    if (
      isBioOpen ||
      !hasEntered ||
      isSwitching ||
      touchStartXRef.current === null ||
      touchStartYRef.current === null
    ) {
      touchStartXRef.current = null;
      touchStartYRef.current = null;
      return;
    }

    const now = performance.now();
    if (now < navLockUntilRef.current) {
      touchStartXRef.current = null;
      touchStartYRef.current = null;
      return;
    }

    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStartXRef.current;
    const deltaY = touch.clientY - touchStartYRef.current;

    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (Math.abs(deltaX) < 56 || Math.abs(deltaX) < Math.abs(deltaY)) return;

    navLockUntilRef.current = now + 650;

    if (deltaX < 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  const toggleBio = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setIsBioOpen((prev) => !prev);
  };

  const returnHome = (e?: React.MouseEvent) => {
    e?.stopPropagation();

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    setHasEntered(false);
    setSection("narrative");
    setCurrentIndex(0);
    setDisplayIndex(0);
    setIsFullscreen(false);
    setFullscreenProjectOverride(null);
    setIsActive(false);
    setIsPlaying(true);
    setIsMuted(true);
    setShowControls(false);
    setCursorHidden(false);
    setIsBioOpen(false);
    setDesktopMenuOpen(false);
    setMobileMenuOpen(false);
    setMobileAboutOpen(false);
    setMobileContactOpen(false);
    setMobileActiveProject(null);
    setDesktopActiveProjectIndex(null);
    setDesktopHoveredProjectIndex(null);
    setDesktopGalleryPlaying(true);
    pendingFullscreenTimeRef.current = null;
  };
  const openAbout = () => {
  if (isMobile) {
    setMobileMenuOpen(false);
    setMobileAboutOpen(true);
    return;
  }

  setDesktopMenuOpen(false);
  setIsBioOpen(true);
};

const closeMenus = () => {
  setDesktopMenuOpen(false);
  setMobileMenuOpen(false);
};

const closeReel = () => {
  const returnState = reelReturnRef.current;

  setFullscreenProjectOverride(null);
  pendingFullscreenTimeRef.current = null;

  if (returnState) {
    setHasEntered(returnState.hasEntered);
    setSection(returnState.section);
    setCurrentIndex(returnState.currentIndex);
    setDisplayIndex(returnState.displayIndex);
    setDesktopScrollIndex(returnState.desktopScrollIndex);
  }

  setIsFullscreen(false);
  setIsActive(false);
  setIsPlaying(true);
  setIsMuted(true);
  setShowControls(false);
  setCursorHidden(false);
  setVideoReady(false);

  reelReturnRef.current = null;
};

const openReel = () => {
  reelReturnRef.current = {
    hasEntered,
    section,
    currentIndex,
    displayIndex,
    desktopScrollIndex,
  };

  setHasEntered(true);
  setDesktopMenuOpen(false);
  setMobileMenuOpen(false);
  setMobileAboutOpen(false);
  setMobileContactOpen(false);
  setIsBioOpen(false);

  setFullscreenProjectOverride(reelProject);
  setDesktopActiveProjectIndex(null);
  setDesktopHoveredProjectIndex(null);
  setDesktopGalleryPlaying(true);

  setIsActive(true);
  setIsPlaying(true);
  setIsMuted(false);
  setVideoReady(false);
  setShowControls(true);
  setCursorHidden(false);
  pendingFullscreenTimeRef.current = null;

  if (isMobile) {
    setMobileActiveEpisodeIndex(0);
    setMobileActiveProject(reelProject);
  } else {
    setIsFullscreen(true);
  }
};

const enterSection = (nextSection: "narrative" | "commercial") => {
  setFullscreenProjectOverride(null);
  pendingFullscreenTimeRef.current = null;

  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }

  setSection(nextSection);
  setHasEntered(true);
  setCurrentIndex(0);
  setDisplayIndex(0);
  setIsFullscreen(false);
  setIsActive(false);
  setIsPlaying(true);
  setIsMuted(true);
  setVideoReady(false);
  setShowControls(false);
  setCursorHidden(false);

  setDesktopMenuOpen(false);
  setIsBioOpen(false);
  setDesktopActiveProjectIndex(null);
  setDesktopHoveredProjectIndex(null);
  setDesktopGalleryPlaying(true);

  setMobileMenuOpen(false);
  setMobileAboutOpen(false);
  setMobileContactOpen(false);
  setMobileActiveProject(null);
  setMobileActiveEpisodeIndex(0);

  if (isMobile) {
    window.requestAnimationFrame(() => {
      mobileScrollRef.current?.scrollTo({
        top: 0,
        behavior: "auto",
      });
    });
  } else {
    window.requestAnimationFrame(() => {
      desktopScrollRef.current?.scrollTo({
        top: 0,
        behavior: "auto",
      });
    });
  }
};
useEffect(() => {
  if (isMobile || isFullscreen || !hasEntered) return;

  const container = desktopScrollRef.current;
  if (!container) return;

  const updateActiveIndex = () => {
    const viewportMiddle = window.innerHeight / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    desktopCardRefs.current.forEach((card, index) => {
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const cardMiddle = rect.top + rect.height / 2;
      const distance = Math.abs(cardMiddle - viewportMiddle);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setDesktopScrollIndex(closestIndex);
    setShowDesktopScrollCounter(true);

    if (desktopScrollCounterTimerRef.current) {
      window.clearTimeout(desktopScrollCounterTimerRef.current);
    }

    desktopScrollCounterTimerRef.current = window.setTimeout(() => {
      setShowDesktopScrollCounter(false);
    }, 1100);
  };

  updateActiveIndex();

  container.addEventListener("scroll", updateActiveIndex, { passive: true });
  window.addEventListener("resize", updateActiveIndex);

  return () => {
    container.removeEventListener("scroll", updateActiveIndex);
    window.removeEventListener("resize", updateActiveIndex);

    if (desktopScrollCounterTimerRef.current) {
      window.clearTimeout(desktopScrollCounterTimerRef.current);
    }
  };
}, [isMobile, isFullscreen, hasEntered, section, projects.length]);
  const rightMetaStack = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
      }}
    >
      <div
        style={{
          fontSize: 11,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          opacity: 0.58,
          marginBottom: currentCredits.rightMetaExtra || currentCredits.rightMetaLogo ? 4 : 0,
        }}
      >
        {!currentCredits.rightMetaLogo && currentCredits.rightMetaLink ? (
          <a className="text-hover"
            href={currentCredits.rightMetaLink}
            target="_blank"
            rel="noreferrer"
            style={{
              color: "inherit",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span>{currentCredits.rightMetaText || current.status}</span>
            <ExternalArrowIcon />
          </a>
        ) : (
          currentCredits.rightMetaText || current.status
        )}
      </div>

      {currentCredits.rightMetaExtra ? (
        <div
          style={{
            marginBottom: currentCredits.rightMetaLogo ? 4 : 0,
            fontSize: 9.5,
            letterSpacing: "0.11em",
            textTransform: "uppercase",
            opacity: 0.36,
            whiteSpace: "nowrap",
          }}
        >
          {currentCredits.rightMetaExtra}
        </div>
      ) : null}

      {currentCredits.rightMetaLogo ? (
        currentCredits.rightMetaLogo === instagramLabel ? (
          currentCredits.rightMetaLink ? (
            <a className="text-hover"
              href={currentCredits.rightMetaLink}
              target="_blank"
              rel="noreferrer"
              style={{
                color: "inherit",
                textDecoration: "none",
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  opacity: 0.8,
                  transform: "translateY(1px)",
                }}
              >
                IG
              </div>
            </a>
          ) : (
            <div
              style={{
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                opacity: 0.8,
                transform: "translateY(1px)",
              }}
            >
              IG
            </div>
          )
        ) : currentCredits.rightMetaLink ? (
          <a
            href={currentCredits.rightMetaLink}
            target="_blank"
            rel="noreferrer"
            style={{ display: "block", lineHeight: 0, textDecoration: "none" }}
          >
            <img
              src={currentCredits.rightMetaLogo}
              alt="Platform"
              style={platformLogoStyle(currentCredits.rightMetaLogo)}
            />
          </a>
        ) : (
          <img
            src={currentCredits.rightMetaLogo}
            alt="Platform"
            style={platformLogoStyle(currentCredits.rightMetaLogo)}
          />
        )
      ) : null}
    </div>
  );

  const mobileCommercialUsesScrollHeader =
    isMobile && hasEntered && section === "commercial";

  const showMobileCommercialFixedHeader =
    !mobileCommercialUsesScrollHeader ||
    (!mobileActiveProject &&
      (mobileCommercialCompactHeaderVisible ||
        mobileMenuOpen ||
        mobileAboutOpen ||
        mobileContactOpen));

  const mobileCommercialHeaderLight =
    mobileCommercialUsesScrollHeader &&
    !mobileMenuOpen &&
    !mobileAboutOpen &&
    !mobileContactOpen &&
    !mobileActiveProject;

  const mobileHeaderColor = mobileCommercialHeaderLight ? "#111111" : "white";

  const mobileHeader = (
    <>

      <button
        type="button"
        onClick={returnHome}
        style={{
          position: "fixed",
          top: mobileCommercialUsesScrollHeader
            ? 18
            : isMobileLandscape
              ? 28
              : 46,
          left: isMobileLandscape ? 28 : 20,
          zIndex: 90,
          userSelect: "none",
          opacity: showMobileCommercialFixedHeader ? 0.9 : 0,
          transform: showMobileCommercialFixedHeader
            ? "translateY(0)"
            : "translateY(-10px)",
          transition:
            "opacity 360ms ease, transform 460ms cubic-bezier(0.22, 1, 0.36, 1)",
          textAlign: "left",
          pointerEvents:
            showMobileCommercialFixedHeader && !mobileActiveProject
              ? "auto"
              : "none",
          background: "transparent",
          border: "none",
          color:
            mobileCommercialUsesScrollHeader &&
            !mobileAboutOpen &&
            !mobileContactOpen
              ? "#FFFFFF"
              : mobileHeaderColor,
          mixBlendMode:
            mobileCommercialUsesScrollHeader &&
            !mobileAboutOpen &&
            !mobileContactOpen
              ? "difference"
              : "normal",
          padding: 0,
          margin: 0,
          cursor: "pointer",
          fontFamily: "inherit",
        }}
      >
        <div
          style={{
            fontSize: 13.25,
            letterSpacing: "0.17em",
            textTransform: "uppercase",
            fontWeight: 500,
            lineHeight: 1.15,
          }}
        >
          Oliver McGarvey
        </div>

{mobileCommercialUsesScrollHeader ? (
  <div
    style={{
      marginTop: 8,
      fontSize: 11.25,
      letterSpacing: "0.135em",
      textTransform: "uppercase",
      opacity: 0.66,
      fontWeight: 450,
      lineHeight: 1.15,
    }}
  >
    Director
  </div>
) : roleText ? (
  <div
    style={{
      marginTop: 8,
      fontSize: 11.25,
      letterSpacing: "0.135em",
      textTransform: "uppercase",
      opacity: roleVisible ? 0.7 : 0,
      fontWeight: 450,
      lineHeight: 1.15,
      transform: roleVisible ? "translateY(0)" : "translateY(8px)",
      transition: "opacity 320ms ease, transform 1400ms ease",
    }}
  >
    {roleText}
  </div>
) : null}
      </button>

      <div
        style={{
          position: "fixed",
          top: mobileCommercialUsesScrollHeader
            ? 18
            : isMobileLandscape
              ? 28
              : 46,
          right: isMobileLandscape ? 28 : 20,
          zIndex: 90,
          userSelect: "none",
          opacity: showMobileCommercialFixedHeader ? 1 : 0,
          transform: showMobileCommercialFixedHeader
            ? "translateY(0)"
            : "translateY(-10px)",
          transition:
            "opacity 360ms ease, transform 460ms cubic-bezier(0.22, 1, 0.36, 1)",
          pointerEvents:
            showMobileCommercialFixedHeader && !mobileActiveProject
              ? "auto"
              : "none",
          background: "transparent",
        }}
      >
<button className="text-hover"
  type="button"
  onClick={() => {
    setMobileMenuOpen((prev) => !prev);
    setMobileAboutOpen(false);
    setMobileContactOpen(false);
  }}
  aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
  style={{
    border: "none",
    background: "transparent",
    color:
      mobileCommercialUsesScrollHeader &&
      !mobileAboutOpen &&
      !mobileContactOpen
        ? "#FFFFFF"
        : mobileHeaderColor,
    mixBlendMode:
      mobileCommercialUsesScrollHeader &&
      !mobileAboutOpen &&
      !mobileContactOpen
        ? "difference"
        : "normal",
    padding: 0,
    margin: 0,
    cursor: "pointer",
    fontFamily: "inherit",
    display: "block",
    opacity: mobileMenuOpen ? 0.82 : 0.9,
  }}
>
  <div
    style={{
      fontSize: 13.25,
      letterSpacing: "0.17em",
      textTransform: "uppercase",
      fontWeight: 500,
      lineHeight: 1.15,
    }}
  >
    {mobileMenuOpen ? "Close" : "Menu"}
  </div>
</button>
      </div>

      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 75,
          opacity: mobileMenuOpen ? 1 : 0,
          transform: mobileMenuOpen ? "translateY(0)" : "translateY(-12px)",
          pointerEvents: mobileMenuOpen ? "auto" : "none",
          transition: "opacity 420ms ease, transform 460ms cubic-bezier(0.22, 1, 0.36, 1)",
          background:
            mobileCommercialUsesScrollHeader
              ? "rgba(8,8,8,0.10)"
              : "rgba(0,0,0,0.96)",
          backdropFilter:
            mobileCommercialUsesScrollHeader
              ? "blur(22px) saturate(0.88)"
              : "blur(4px)",
          WebkitBackdropFilter:
            mobileCommercialUsesScrollHeader
              ? "blur(22px) saturate(0.88)"
              : "blur(4px)",
          overflowY: "auto",
          overflowX: "hidden",
          WebkitOverflowScrolling: "touch",
          padding: "156px 20px 80px 20px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 22,
              marginBottom: 48,
            }}
          >
  <button className="text-hover"
    type="button"
    onClick={() => enterSection("narrative")}
    style={{
      background: "transparent",
      border: "none",
      color: "white",
      mixBlendMode: mobileCommercialUsesScrollHeader ? "difference" : "normal",
      textAlign: "left",
      fontSize: 20,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      cursor: "pointer",
      padding: 0,
      margin: 0,
      opacity: section === "narrative" && hasEntered ? 1 : 0.9,
      fontWeight: 500,
    }}
  >
    Narrative
  </button>

  <button className="text-hover"
    type="button"
    onClick={() => enterSection("commercial")}
    style={{
      background: "transparent",
      border: "none",
      color: "white",
      mixBlendMode: mobileCommercialUsesScrollHeader ? "difference" : "normal",
      textAlign: "left",
      fontSize: 20,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      cursor: "pointer",
      padding: 0,
      margin: 0,
      opacity: section === "commercial" && hasEntered ? 1 : 0.9,
      fontWeight: 500,
    }}
  >
    Commercial
  </button>

  <button className="text-hover"
    type="button"
onClick={openReel}
    style={{
      background: "transparent",
      border: "none",
      color: "white",
      mixBlendMode: mobileCommercialUsesScrollHeader ? "difference" : "normal",
      textAlign: "left",
      fontSize: 20,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      cursor: "pointer",
      padding: 0,
      margin: 0,
      opacity: 0.9,
      fontWeight: 500,
    }}
  >
    Reel
  </button>

  <button className="text-hover"
    type="button"
    onClick={() => {
      setMobileMenuOpen(false);
      setMobileContactOpen(false);
      setMobileAboutOpen(true);
    }}
    style={{
      background: "transparent",
      border: "none",
      color: "white",
      mixBlendMode: mobileCommercialUsesScrollHeader ? "difference" : "normal",
      textAlign: "left",
      fontSize: 20,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      cursor: "pointer",
      padding: 0,
      margin: 0,
      opacity: 0.9,
      fontWeight: 500,
    }}
  >
    About
  </button>

  <button className="text-hover"
    type="button"
    onClick={() => {
      setMobileMenuOpen(false);
      setMobileAboutOpen(false);
      setMobileContactOpen(true);
    }}
    style={{
      background: "transparent",
      border: "none",
      color: "white",
      mixBlendMode: mobileCommercialUsesScrollHeader ? "difference" : "normal",
      textAlign: "left",
      fontSize: 20,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      cursor: "pointer",
      padding: 0,
      margin: 0,
      opacity: 0.9,
      fontWeight: 500,
    }}
  >
    Contact
  </button>
  <a
    className="text-hover"
    href={CONSULTING_PATH}
    tabIndex={mobileMenuOpen ? 0 : -1}
    style={{
      color: "white",
      mixBlendMode: mobileCommercialUsesScrollHeader ? "difference" : "normal",
      fontSize: 20,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      textDecoration: "none",
      fontWeight: 500,
      opacity: 0.9,
    }}
  >
    Consulting
  </a>
</div>
        </div>
      </div>

      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 78,
          opacity: mobileAboutOpen ? 1 : 0,
          pointerEvents: mobileAboutOpen ? "auto" : "none",
          transition: "opacity 420ms ease",
          background: "rgba(0,0,0,0.98)",
          overflowY: "auto",
          overflowX: "hidden",
          WebkitOverflowScrolling: "touch",
          padding: "118px 20px 80px 20px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <div style={{ marginBottom: 42 }}>
            <div
              style={{
                fontSize: 10.5,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                opacity: 0.38,
                lineHeight: 1.45,
                marginBottom: 14,
              }}
            >
              Bio
            </div>

            <div
              style={{
                fontSize: 13.5,
                lineHeight: 1.78,
                letterSpacing: "0.01em",
                opacity: 0.86,
              }}
            >
              Oliver McGarvey is a Canadian writer, director and editor working between Edmonton and Berlin across documentary, narrative and commissioned films.
              <br />
              <br />
              His work can be described as a kind of earnest searching. Travelling beneath the surface into the realm of our beautiful, but distorted inner experiences. Open in form, he allows each project to grow naturally, yet gravitates towards visual restraint and emotional realism.
              <br />
              <br />
              A regular Canada Council jury member, he is currently in post-production on an experimental documentary supported by the Canada Council for the Arts and developing his debut feature screenplay with support from Telefilm Canada and the Alberta Media Fund.
            </div>
          </div>

          <div>
            <div
              style={{
                fontSize: 10.5,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                opacity: 0.38,
                lineHeight: 1.45,
                marginBottom: 14,
              }}
            >
              Selected Clients & Features
            </div>

            <div
              style={{
                fontSize: 13.5,
                lineHeight: 1.82,
                letterSpacing: "0.01em",
                opacity: 0.86,
              }}
            >
              Acne Studios · Adidas · ARTE · Asics · Berlin Commercial Awards · Gruppe Magazine · Highsnobiety · i-D
              <br />
              Leica · Miu Miu · MYKITA · Netflix · Nowness · Schinkel Pavillon · Sia Arnika · Slam Jam
              <br />
              The Guardian · Vanity Fair · Vogue
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 78,
          opacity: mobileContactOpen ? 1 : 0,
          pointerEvents: mobileContactOpen ? "auto" : "none",
          transition: "opacity 420ms ease",
          background: "rgba(0,0,0,0.98)",
          overflowY: "auto",
          overflowX: "hidden",
          WebkitOverflowScrolling: "touch",
          padding: "118px 20px 80px 20px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <div style={{ marginBottom: 42 }}>
            <div
              style={{
                fontSize: 10.5,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                opacity: 0.38,
                lineHeight: 1.45,
                marginBottom: 18,
              }}
            >
              Contact
            </div>

            <a className="text-hover"
              href="mailto:contact@olivermcgarvey.com"
              style={{
                fontSize: 13.5,
                lineHeight: 1.72,
                letterSpacing: "0.01em",
                color: "rgba(255,255,255,0.76)",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span>contact@olivermcgarvey.com</span>
              <ExternalArrowIcon />
            </a>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 10,
                marginTop: 24,
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                opacity: 0.58,
              }}
            >
              <a className="text-hover" href={instagramUrl} target="_blank" rel="noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
                Instagram
              </a>
              <a className="text-hover" href={linkedinUrl} target="_blank" rel="noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
                LinkedIn
              </a>
              <a className="text-hover" href={imdbUrl} target="_blank" rel="noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
                IMDb
              </a>
            </div>
          </div>

          <div>
            <div
              style={{
                fontSize: 10.5,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                opacity: 0.38,
                lineHeight: 1.45,
                marginBottom: 14,
              }}
            >
              Founder & Executive Producer
            </div>

            <div
              style={{
                fontSize: 10.5,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                opacity: 0.5,
                lineHeight: 1.45,
                marginBottom: 18,
              }}
            >
              Unknown Pictures Ltd.
            </div>

            <img
              src={unknownPicturesLogo}
              alt="Unknown Pictures"
              style={{ width: 34, height: "auto", opacity: 0.58, display: "block" }}
            />
          </div>
        </div>
      </div>
    </>
  );

  const renderCommercialCard = (project: Project, index: number) => {
    const episodeIndex = getActiveEpisodeIndex(project, index);
    const active = desktopActiveProjectIndex === index;
    const hovered = desktopHoveredProjectIndex === index;
    const playing = active && desktopGalleryPlaying;
    const video = getEpisodeVideo(project, episodeIndex);
    const vimeo = getEpisode(project, episodeIndex)?.vimeo;
    const credits = getFilmCredits(project, episodeIndex);
    const poster = getLandscapeImage(project, episodeIndex);

    const startEpisode = (nextIndex: number) => {
      if (nextIndex !== episodeIndex) {
        setProjectEpisode(project, index, nextIndex);
      }
      if (desktopActiveProjectIndex !== null && desktopActiveProjectIndex !== index) {
        desktopGalleryVideoRefs.current[desktopActiveProjectIndex]?.pause();
      }
      setDesktopActiveProjectIndex(index);
      setDesktopGalleryPlaying(true);
    };

    const play = () => {
      if (active) {
        setDesktopGalleryPlaying((wasPlaying) => !wasPlaying);
      } else {
        startEpisode(episodeIndex);
      }
    };

    const openFullscreen = (event: React.MouseEvent) => {
      event.stopPropagation();
      pendingFullscreenTimeRef.current =
        desktopGalleryVideoRefs.current[index]?.currentTime ?? null;
      if (desktopActiveProjectIndex !== null) {
        desktopGalleryVideoRefs.current[desktopActiveProjectIndex]?.pause();
      }
      setFullscreenProjectOverride(null);
      setCurrentIndex(index);
      setDisplayIndex(index);
      setIsActive(true);
      setIsPlaying(true);
      setIsMuted(false);
      setVideoReady(false);
      setShowControls(true);
      setCursorHidden(false);
      setDesktopActiveProjectIndex(null);
      setDesktopHoveredProjectIndex(null);
      setIsFullscreen(true);
    };

    return (
      <article
        key={project.id || project.title}
        ref={(node) => {
          desktopCardRefs.current[index] = node;
        }}
        style={{ minWidth: 0 }}
      >
        <div
          className="commercial-media"
          onMouseEnter={() => setDesktopHoveredProjectIndex(index)}
          onMouseLeave={() => setDesktopHoveredProjectIndex(null)}
          style={{
            position: "relative",
            aspectRatio: "16 / 9",
            background: "#080808",
            overflow: "hidden",
          }}
        >
          {active && vimeo ? (
            <DesktopVimeoPlayer
              key={vimeo.id}
              vimeo={vimeo}
              title={`${project.title} · ${project.episodes?.[episodeIndex]?.label ?? ""}`}
              scrollRoot={desktopScrollRef}
              onEnded={() => { playNextEpisode(project, index); }}
            />
          ) : (
          <button
            type="button"
            className="commercial-play"
            aria-label={`${playing ? "Pause" : "Play"} ${project.title}`}
            onClick={play}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          >
            {active && video ? (
              <video
                key={video}
                src={video}
                poster={poster}
                autoPlay={playing}
                playsInline
                preload="metadata"
                ref={(node) => {
                  desktopGalleryVideoRefs.current[index] = node;
                  if (!node) return;
                  if (playing) node.play().catch(() => {});
                  else node.pause();
                }}
                onEnded={(event) => {
                  if (!playNextEpisode(project, index)) {
                    event.currentTarget.currentTime = 0;
                    event.currentTarget.play().catch(() => {});
                  }
                }}
                style={{ width: "100%", height: "100%", display: "block", objectFit: "contain" }}
              />
            ) : (
              <img
                src={poster}
                alt=""
                draggable={false}
                style={{ width: "100%", height: "100%", display: "block", objectFit: "cover" }}
              />
            )}
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                display: "grid",
                placeItems: "center",
                color: "white",
                opacity: hovered ? 0.9 : playing ? 0 : 0.72,
                filter: "drop-shadow(0 1px 5px #000)",
                pointerEvents: "none",
              }}
            >
              {playing ? <PauseIcon size={17} /> : <PlayIcon size={17} />}
            </span>
          </button>
          )}

          {project.flashWarning && !playing ? <WarningBadge /> : null}
          {project.episodes?.length ? (
            <EpisodeButtons
              project={project}
              activeEpisodeIndex={episodeIndex}
              onSelect={startEpisode}
            />
          ) : null}
          <div className="commercial-fullscreen" style={{
              position: "absolute", right: 8, bottom: 8, zIndex: 8,
              transition: "opacity 220ms ease",
            }}>
              <ControlButton onClick={openFullscreen} ariaLabel="Open fullscreen">
                <FullscreenIcon active={false} size={17} />
              </ControlButton>
          </div>
          {active ? (
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0, height: 1,
              background: "rgba(255,255,255,0.13)", pointerEvents: "none",
            }}>
              <div
                ref={(node) => { galleryProgressRefs.current[index] = node; }}
                style={{
                  height: "100%", background: "rgba(255,255,255,0.54)",
                  transform: "scaleX(0)", transformOrigin: "left center",
                }}
              />
            </div>
          ) : null}
        </div>

        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "flex-start",
          gap: 12, marginTop: 8, color: "#101010",
          visibility: active && vimeo ? "hidden" : "visible",
        }}>
          <div>
            <button
              type="button"
              className="commercial-title text-hover"
              onClick={play}
              style={{
                textAlign: "left", fontSize: 12, fontWeight: 600, lineHeight: 1.2,
                letterSpacing: "0.1em", textTransform: "uppercase",
              }}
            >
              {project.title}
            </button>
            <div style={{
              marginTop: 4, fontSize: 9.5, lineHeight: 1.35,
              letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.66,
            }}>
              {project.leftMeta || project.role} · {project.year}
            </div>
            {active ? <CommercialFilmCredits project={credits} /> : null}
          </div>
          <CommercialPublicationLogo project={project} />
        </div>
      </article>
    );
  };

  const isLightCommercial =
    hasEntered &&
    section === "commercial" &&
    !isFullscreen &&
    (!isMobile ||
      (!mobileMenuOpen &&
        !mobileAboutOpen &&
        !mobileContactOpen &&
        !mobileActiveProject));

  return (
    <div
      style={{
        background: isLightCommercial ? "#FFFFFF" : "black",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        color: isLightCommercial ? "#111111" : "white",
        position: "relative",
        overscrollBehaviorX: "none",
        overscrollBehaviorY: "none",
        fontFamily: '"Avenir Next", "Helvetica Neue", Helvetica, Arial, sans-serif',
        transition: "background 460ms ease, color 460ms ease",
      }}
    >
<style>{`
  @keyframes warningFadeIn {
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes desktopFlashWhisper {
    0% { opacity: 0; transform: translateY(3px); filter: blur(1.2px); }
    18% { opacity: 0.64; transform: translateY(0); filter: blur(0px); }
    62% { opacity: 0.58; transform: translateY(0); filter: blur(0px); }
    100% { opacity: 0; transform: translateY(-2px); filter: blur(0.7px); }
  }

  @keyframes episodeHint {
    0% { background: rgba(0,0,0,0.48); }
    38% { background: rgba(0,0,0,0.68); }
    100% { background: rgba(0,0,0,0.48); }
  }

  .episode-control-capsule {
    animation: episodeHint 1400ms ease 600ms 1;
  }

  .text-hover {
    filter: blur(0px);
    transition-property: opacity, filter !important;
    transition-duration: 320ms, 420ms !important;
    transition-timing-function: ease !important;
  }

  @media (hover: hover) {
    .text-hover:hover { filter: blur(2px); }
  }

  .commercial-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(14px, 2.8vw, 36px);
    width: 89%;
    max-width: 1540px;
    margin: 0 auto;
    align-items: start;
  }

  .commercial-play, .commercial-title {
    background: transparent;
    border: 0;
    color: inherit;
    padding: 0;
    cursor: pointer;
    font: inherit;
  }

  .desktop-vimeo-toggle {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    border: 0;
    color: white;
    background: rgba(0,0,0,0.42);
    cursor: pointer;
    transition: opacity 220ms ease;
  }

  .desktop-vimeo-toggle[data-playing="true"]:not(:focus-visible) {
    opacity: 0;
  }

  .desktop-vimeo:hover .desktop-vimeo-toggle[data-playing="true"] {
    opacity: 0.9;
  }

  .commercial-media .episode-control-capsule {
    top: 8px !important;
    left: 8px !important;
    max-width: calc(100% - 32px) !important;
    box-sizing: content-box;
  }

  .commercial-media .commercial-fullscreen {
    opacity: 0.75;
  }

  .commercial-media:not(:hover):not(:focus-within) .commercial-fullscreen {
    opacity: 0;
  }
`}</style>

      {isMobile ? (
        mobileHeader
      ) : (
        <>
<button
  type="button"
  onClick={returnHome}
  onMouseEnter={() => setBioLinkHover(true)}
  onMouseLeave={() => setBioLinkHover(false)}
  aria-label={isBioOpen ? "Close bio" : "Open bio"}
  style={{
    position: "absolute",
    top: 42,
    left: 52,
    zIndex: 60,
    userSelect: "none",
    opacity: isFullscreen ? 0 : bioLinkHover ? 0.98 : 0.88,
    transition: "opacity 320ms ease",
    border: "none",
    background: "transparent",
    color: section === "commercial" ? "#FFFFFF" : "inherit",
    mixBlendMode: section === "commercial" ? "difference" : "normal",
    padding: 0,
    margin: 0,
    textAlign: "left",
    cursor: "pointer",
    fontFamily: "inherit",
  }}
>
            <div
              style={{
                fontSize: 14,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
              }}
            >
              Oliver McGarvey
            </div>

{roleText ? (
  <div
    style={{
      marginTop: 5,
      fontSize: 12,
      letterSpacing: "0.13em",
      textTransform: "uppercase",
      opacity: roleVisible ? (bioLinkHover ? 0.58 : 0.46) : 0,
      transform: roleVisible ? "translateY(0)" : "translateY(8px)",
      transition: "opacity 320ms ease, transform 1400ms ease",
    }}
  >
    {section === "commercial" ? "Director" : roleText}
  </div>
) : null}
          </button>

<div
  style={{
    position: "absolute",
    top: 42,
    right: 44,
    zIndex: 70,
    userSelect: "none",
    color: section === "commercial" ? "#FFFFFF" : "inherit",
    mixBlendMode: section === "commercial" ? "difference" : "normal",
    opacity: isFullscreen ? 0 : 1,
    transition: "opacity 520ms ease",
  }}
>
  <button className="text-hover"
    type="button"
    onClick={(e) => {
      e.stopPropagation();
      setDesktopMenuOpen((prev) => !prev);
      setIsBioOpen(false);
    }}
    onMouseEnter={() => {
      setNavHover("about");
    }}
    onMouseLeave={() => {
      setNavHover(null);
    }}
    aria-label={desktopMenuOpen ? "Close menu" : "Open menu"}
    style={{
      border: "none",
      background: "transparent",
      color: "inherit",
      padding: 0,
      margin: 0,
      cursor: "pointer",
      fontSize: 15.5,
      letterSpacing: "0.13em",
      textTransform: "uppercase",
      opacity: navHover === "about" || desktopMenuOpen ? 0.96 : 0.76,
      transition: "opacity 320ms ease",
    }}
  >
    Menu
  </button>

  <div
    style={{
      position: "absolute",
      top: 30,
      right: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      gap: 10,
      opacity: desktopMenuOpen ? 1 : 0,
      transform: desktopMenuOpen ? "translateY(0)" : "translateY(-6px)",
      pointerEvents: desktopMenuOpen ? "auto" : "none",
      transition: "opacity 320ms ease, transform 320ms ease",
    }}
  >
{[
  { label: "Narrative", action: () => enterSection("narrative"), key: "narrative" },
  { label: "Commercial", action: () => enterSection("commercial"), key: "commercial" },
  { label: "Reel", action: openReel, key: "reel" },
  { label: "About", action: openAbout, key: "about" },
].map((item) => (
      <button className="text-hover"
        key={item.key}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          item.action();
        }}
onMouseEnter={() => setNavHover(item.key as "narrative" | "commercial" | "about" | "reel")}
        onMouseLeave={() => setNavHover(null)}
        style={{
          border: "none",
          background: "transparent",
          color: "inherit",
          padding: 0,
          margin: 0,
          cursor: "pointer",
          fontSize: 14,
          letterSpacing: "0.11em",
          textTransform: "uppercase",
          opacity: navHover === item.key ? 0.96 : 0.58,
          transition: "opacity 280ms ease",
          whiteSpace: "nowrap",
        }}
      >
        {item.label}
      </button>
    ))}
    {desktopMenuOpen ? (
      <a className="text-hover" href={CONSULTING_PATH} style={{
        color: "inherit", textDecoration: "none", fontSize: 14,
        letterSpacing: "0.11em", textTransform: "uppercase", opacity: 0.76,
      }}>
        Consulting
      </a>
    ) : null}
  </div>
</div>
          <div
  onClick={closeMenus}
  style={{
    position: "fixed",
    inset: 0,
    zIndex: desktopMenuOpen ? 54 : -1,
    pointerEvents: desktopMenuOpen ? "auto" : "none",
    background: desktopMenuOpen
      ? isLightCommercial
        ? "rgba(255,255,255,0.76)"
        : "rgba(0,0,0,0.35)"
      : "rgba(0,0,0,0)",
    transition: "background 420ms ease",
  }}
/>

          <div
            onClick={() => setIsBioOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: isBioOpen ? 55 : -1,
              pointerEvents: isBioOpen ? "auto" : "none",
              background: isBioOpen
                ? isLightCommercial
                  ? "rgba(255,255,255,0.72)"
                  : "rgba(0,0,0,0.35)"
                : "rgba(0,0,0,0)",
              transition: "background 600ms ease",
            }}
          />

          <div
  style={{
    position: "fixed",
    top: 86,
    left: 52,
    width: 1020,
    minHeight: 390,
    background: isLightCommercial ? "rgba(255,255,255,0.97)" : "rgba(0,0,0,0.9)",
    zIndex: 56,
    opacity: isBioOpen ? 1 : 0,
    transform: isBioOpen ? "translateY(0)" : "translateY(-20px)",
    pointerEvents: isBioOpen ? "auto" : "none",
    transition: "opacity 600ms ease, transform 600ms ease",
    padding: "34px 40px 38px 40px",
    boxSizing: "border-box",
    display: "grid",
    gridTemplateColumns: "520px 280px",
    gridTemplateRows: "auto auto",
    columnGap: 80,
    rowGap: 30,
    alignItems: "start",
    backdropFilter: "blur(4px)",
  }}
>
  <div>
    <div
      style={{
        fontSize: 10.5,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        opacity: 0.38,
        lineHeight: 1.45,
        marginBottom: 14,
      }}
    >
      Bio
    </div>

    <div
      style={{
        fontSize: 14,
        lineHeight: 1.7,
        letterSpacing: "0.01em",
        opacity: 0.9,
      }}
    >
      <div style={{ marginBottom: 20 }}>
        Oliver McGarvey is a Canadian writer, director and editor working between Edmonton and Berlin across documentary, narrative and commissioned films.
      </div>

      <div style={{ marginBottom: 20 }}>
        His work can be described as a kind of earnest searching. Travelling beneath the surface into the realm of our beautiful, but distorted inner experiences. Open in form, he allows each project to grow naturally, yet gravitates towards visual restraint and poetic realism.
      </div>

      <div>
        Alongside being a regular Canada Council jury member, he is currently in post-production on an experimental documentary and developing his debut feature screenplay with support from Telefilm Canada.
      </div>
    </div>
  </div>
  <div>
    <div
      style={{
        fontSize: 10.5,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        opacity: 0.38,
        lineHeight: 1.45,
        marginTop: -2,
        marginBottom: 14,
      }}
    >
      Contact
    </div>

    <a className="text-hover"
      href="mailto:contact@olivermcgarvey.com"
      style={{
        fontSize: 14,
        lineHeight: 1.7,
        letterSpacing: "0.01em",
        color: isLightCommercial ? "rgba(17,17,17,0.78)" : "rgba(255,255,255,0.86)",
        opacity: 0.72,
        textDecoration: "none",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        transition: "opacity 200ms ease",
        whiteSpace: "nowrap",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.opacity = "0.96";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.opacity = "0.72";
      }}
    >
      <span>contact@olivermcgarvey.com</span>
      <ExternalArrowIcon />
    </a>

    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 8,
        marginTop: 22,
        fontSize: 10.5,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        opacity: 0.5,
      }}
    >
      <a className="text-hover" href={instagramUrl} target="_blank" rel="noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
        Instagram
      </a>
      <a className="text-hover" href={linkedinUrl} target="_blank" rel="noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
        LinkedIn
      </a>
      <a className="text-hover" href={imdbUrl} target="_blank" rel="noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
        IMDb
      </a>
    </div>
  </div>

  <div>
    <div
      style={{
        fontSize: 10.5,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        opacity: 0.38,
        lineHeight: 1.45,
        marginBottom: 14,
      }}
    >
      Selected Clients & Features
    </div>
<div
  style={{
    fontSize: 14,
    lineHeight: 1.7,
    letterSpacing: "0.01em",
    opacity: 0.78,
  }}
>
  Acne Studios · Adidas · ARTE · Asics · Berlin Commercial Awards
  <br />
  Gruppe Magazine · Highsnobiety · i-D · Leica · Miu Miu · MYKITA
  <br />
  Netflix · Nowness · Schinkel Pavillon · Sia Arnika · Slam Jam
  <br />
  The Guardian · Vanity Fair · Vogue
</div>
  </div>

  <div>
    <div
      style={{
        fontSize: 10.5,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        opacity: 0.38,
        lineHeight: 1.45,
        marginBottom: 14,
        whiteSpace: "nowrap",
      }}
    >
      Founder & Executive Producer
    </div>

    <div
      style={{
        fontSize: 10.5,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        opacity: 0.65,
        lineHeight: 1.45,
        marginBottom: 18,
        whiteSpace: "nowrap",
      }}
    >
      Unknown Pictures Ltd.
    </div>

    <img
      src={unknownPicturesLogo}
      alt="Unknown Pictures"
      style={{
        width: 36,
        height: "auto",
        opacity: 0.72,
        marginTop: 8,
        display: "block",
        filter: isLightCommercial ? "brightness(0)" : "none",
      }}
    />
  </div>
</div>
        </>
      )}
{!isMobile && hasEntered && !isFullscreen && section === "narrative" ? (
  <div
    style={{
      position: "fixed",
      top: 42,
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: 65,
      fontSize: 10,
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      opacity: 0.32,
      userSelect: "none",
      pointerEvents: "none",
    }}
  >
    {String(desktopScrollIndex + 1).padStart(2, "0")} /{" "}
    {String(projects.length).padStart(2, "0")}
  </div>
) : null}
      {!hasEntered ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 30,
            opacity: landingVisible ? 1 : 0,
            transition: "opacity 900ms ease",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: isMobile ? "45%" : "52%",
              transform: "translate(-50%, -50%)",
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: "center",
              justifyContent: "center",
              gap: isMobile ? 28 : 68,
              opacity: landingChoicesVisible ? 1 : 0,
              transition: "opacity 1100ms ease",
            }}
          >
            {(["narrative", "commercial"] as const).map((choice) => (
              <button
                key={choice}
                type="button"
                className="text-hover"
                onClick={() => enterSection(choice)}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "inherit",
                  cursor: "pointer",
                  padding: 0,
                  fontSize: isMobile ? 15 : 16,
                  textTransform: "uppercase",
                  fontWeight: isMobile ? 450 : 300,
                  letterSpacing: "0.22em",
                  opacity: isMobile ? 0.82 : 0.68,
                }}
              >
                {choice}
              </button>
            ))}
          </div>
        </div>
      ) : isMobile ? (
        <>
          <div
            ref={mobileScrollRef}
            onScroll={handleMobileCommercialScroll}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              overflowY: "auto",
              overflowX: "hidden",
              WebkitOverflowScrolling: "touch",
              touchAction: "pan-y",
              overscrollBehaviorY: "contain",
              paddingBottom: isMobileLandscape ? 64 : section === "commercial" ? 0 : 96,
              zIndex: 10,
              background: section === "commercial" ? "#FFFFFF" : "black",
              transition: "background 460ms ease",
            }}
          >
            {section === "commercial" ? (() => {
              const kristaIndex = projects.findIndex(
                (project) => project.title === "Krista Papista",
              );
              const miuOneIndex = projects.findIndex(
                (project) => project.id === "miu-miu-1",
              );
              const miuTwoIndex = projects.findIndex(
                (project) => project.id === "miu-miu-2",
              );
              const tumiIndex = projects.findIndex(
                (project) => project.title === "MYKITA · TUMI",
              );
              const katIndex = projects.findIndex(
                (project) => project.title === "MYKITA · KAT",
              );
              const leicaIndex = projects.findIndex(
                (project) => project.title === "MYKITA · LEICA",
              );
              const adidasOneIndex = projects.findIndex(
                (project) => project.id === "adidas-1",
              );
              const adidasTwoIndex = projects.findIndex(
                (project) => project.id === "adidas-2",
              );
              const homeshakeIndex = projects.findIndex(
                (project) => project.title === "HOMESHAKE",
              );
              const mykitaIndex = projects.findIndex(
                (project) => project.title === "MYKITA",
              );

              const renderMobileCampaignLogo = (project: Project) => {
                if (
                  !project.rightMetaLogo ||
                  project.rightMetaLogo === instagramLabel
                ) {
                  return null;
                }

                const logo = (
                  <img
                    src={project.rightMetaLogo}
                    alt="Platform"
                    style={{
                      height:
                        project.rightMetaLogo === nownessLogo ||
                        project.rightMetaLogo === idLogo
                          ? 10
                          : project.rightMetaLogo === highsnobietyLogo
                            ? 11
                            : 10,
                      width: "auto",
                      display: "block",
                      opacity: 0.88,
                      filter: "brightness(0) invert(1)",
                    }}
                  />
                );

                return project.rightMetaLink ? (
                  <a
                    href={project.rightMetaLink}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      display: "block",
                      lineHeight: 0,
                      textDecoration: "none",
                    }}
                  >
                    {logo}
                  </a>
                ) : (
                  logo
                );
              };

              const renderMobileCampaignCard = (
                index: number,
                options?: {
                  aspect?: string;
                  episodeIndex?: number;
                  mediaScale?: number;
                  title?: string;
                  credit?: string | null;
                  sequence?: string;
                  proof?: string | null;
                  showLogo?: boolean;
                  showWarning?: boolean;
                  showCenterPlay?: boolean;
                },
              ) => {
                if (index < 0) return null;

                const project = projects[index];
                const episodeIndex =
                  options?.episodeIndex ??
                  getActiveEpisodeIndex(project, index);
                const aspect = options?.aspect || "16 / 9";
                const isVertical = aspect === "9 / 16";
                const poster = isVertical
                  ? getPortraitImage(project, episodeIndex)
                  : getLandscapeImage(project, episodeIndex);
                const cardHasPlayback =
                  !!getEpisodeVideo(project, episodeIndex) ||
                  !!getEpisode(project, episodeIndex)?.vimeo ||
                  !!project.mobileVimeoId;

                const title = options?.title || project.title;
                const credit =
                  options?.credit === undefined
                    ? `${project.leftMeta || project.role}${
                        project.year ? ` · ${project.year}` : ""
                      }`
                    : options.credit;
                const proof =
                  options?.proof === undefined
                    ? project.rightMetaExtra || null
                    : options.proof;
                const showLogo = options?.showLogo !== false;
                const mediaScale = options?.mediaScale ?? 1;

                return (
                  <div
                    key={`${project.id || project.title}-${index}-${episodeIndex}-${aspect}`}
                    style={{
                      position: "relative",
                      width: "100%",
                      aspectRatio: aspect,
                      overflow: "hidden",
                      background: "#080808",
                      cursor: cardHasPlayback ? "pointer" : "default",
                      touchAction: "pan-y",
                      WebkitTapHighlightColor: "transparent",
                      userSelect: "none",
                    }}
                    onClick={() => {
                      if (!cardHasPlayback) return;
                      setMobileActiveProject(project);
                      setMobileActiveEpisodeIndex(episodeIndex);
                    }}
                  >
                    <img
                      src={poster}
                      alt={project.title}
                      draggable={false}
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                        transform: `scale(${mediaScale})`,
                        transformOrigin: "center center",
                        touchAction: "pan-y",
                        userSelect: "none",
                      }}
                    />

                    {cardHasPlayback &&
                    options?.showCenterPlay !== false ? (
                      <div
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          left: "50%",
                          top: isVertical ? "56%" : "50%",
                          zIndex: 3,
                          color: "rgba(255,255,255,0.72)",
                          transform: "translate(-50%, -50%)",
                          filter: "drop-shadow(0 1px 7px rgba(0,0,0,0.24))",
                          pointerEvents: "none",
                        }}
                      >
                        <PlayIcon size={13} />
                      </div>
                    ) : null}

                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: isVertical ? "31%" : "42%",
                        background:
                          "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.10) 36%, rgba(0,0,0,0.55) 100%)",
                        pointerEvents: "none",
                      }}
                    />

                    <div
                      style={{
                        position: "absolute",
                        left: 14,
                        right: 14,
                        bottom: 13,
                        zIndex: 4,
                        display: "grid",
                        gridTemplateColumns: "minmax(0, 1fr) auto",
                        gap: 16,
                        alignItems: "end",
                        color: "white",
                        pointerEvents: "none",
                        textShadow: "0 1px 10px rgba(0,0,0,0.28)",
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            minWidth: 0,
                            fontSize: 11.6,
                            lineHeight: 1.08,
                            fontWeight: 550,
                            letterSpacing: "0.115em",
                            textTransform: "uppercase",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {title}
                        </div>

                        {credit ? (
                          <div
                            style={{
                              marginTop: 5,
                              maxWidth: "92%",
                              fontSize: 8.25,
                              lineHeight: 1.28,
                              fontWeight: 450,
                              letterSpacing: "0.09em",
                              textTransform: "uppercase",
                              opacity: 0.76,
                            }}
                          >
                            {credit}
                          </div>
                        ) : null}
                      </div>

                      <div
                        style={{
                          minWidth: 52,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "flex-end",
                          gap: 6,
                          textAlign: "right",
                          paddingBottom: 1,
                        }}
                      >
                        {options?.sequence ? (
                          <div
                            style={{
                              fontSize: 8.4,
                              lineHeight: 1,
                              letterSpacing: "0.11em",
                              textTransform: "uppercase",
                              opacity: 0.7,
                              whiteSpace: "nowrap",
                            }}
                          >
                            {options.sequence}
                          </div>
                        ) : null}

                        {proof ? (
                          <div
                            style={{
                              fontSize: 8.1,
                              lineHeight: 1.15,
                              letterSpacing: "0.085em",
                              textTransform: "uppercase",
                              opacity: 0.68,
                              whiteSpace: "nowrap",
                            }}
                          >
                            {proof}
                          </div>
                        ) : null}

                        {showLogo
                          ? renderMobileCampaignLogo(project)
                          : null}
                      </div>
                    </div>

                    {(options?.showWarning ?? true) && project.flashWarning ? (
                      project.title === "Krista Papista" ? (
                        <div
                          style={{
                            position: "absolute",
                            top: 82,
                            left: 14,
                            zIndex: 5,
                            color: "rgba(255,255,255,0.62)",
                            fontSize: 7.25,
                            lineHeight: 1,
                            letterSpacing: "0.145em",
                            textTransform: "uppercase",
                            fontWeight: 450,
                            textShadow: "0 1px 8px rgba(0,0,0,0.32)",
                            pointerEvents: "none",
                            opacity: 0,
                            animation: "desktopFlashWhisper 2200ms ease 420ms both",
                          }}
                        >
                          Flashing imagery
                        </div>
                      ) : (
                        <WarningBadge />
                      )
                    ) : null}
                  </div>
                );
              };

              const hairlineGap = 0;
              const projectGap = 0;

              return (
                <div
                  style={{
                    width: "100%",
                    padding: 0,
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    gap: projectGap,
                    background: "#FFFFFF",
                    paddingBottom: "max(12px, env(safe-area-inset-bottom))",
                  }}
                >
                  {renderMobileCampaignCard(kristaIndex, {
                    aspect: "16 / 9",
                    proof: null,
                  })}

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: hairlineGap,
                    }}
                  >
                    {renderMobileCampaignCard(miuOneIndex, {
                      aspect: "9 / 16",
                      episodeIndex: 0,
                      credit: "CINEMATOGRAPHY / MODEL DIRECTION · SS23",
                      sequence: "01 / 04",
                      showLogo: false,
                      showCenterPlay: false,
                    })}

                    {renderMobileCampaignCard(miuOneIndex, {
                      aspect: "9 / 16",
                      episodeIndex: 1,
                      credit: null,
                      sequence: "02 / 04",
                      showLogo: false,
                      showCenterPlay: false,
                    })}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: hairlineGap,
                    }}
                  >
                    {renderMobileCampaignCard(tumiIndex, {
                      aspect: "16 / 9",
                    })}
                    {renderMobileCampaignCard(katIndex, {
                      aspect: "16 / 9",
                    })}
                  </div>

                  {renderMobileCampaignCard(leicaIndex, {
                    aspect: "2.39 / 1",
                    mediaScale: 1.07,
                  })}

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: hairlineGap,
                    }}
                  >
                    {renderMobileCampaignCard(adidasOneIndex, {
                      aspect: "16 / 9",
                    })}
                    {renderMobileCampaignCard(adidasTwoIndex, {
                      aspect: "16 / 9",
                    })}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: hairlineGap,
                    }}
                  >
                    {renderMobileCampaignCard(miuTwoIndex, {
                      aspect: "9 / 16",
                      episodeIndex: 0,
                      credit: null,
                      sequence: "03 / 04",
                      showLogo: false,
                      showCenterPlay: false,
                    })}

                    {renderMobileCampaignCard(miuTwoIndex, {
                      aspect: "9 / 16",
                      episodeIndex: 1,
                      credit: null,
                      sequence: "04 / 04",
                      showLogo: false,
                      showCenterPlay: false,
                    })}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: hairlineGap,
                    }}
                  >
                    {renderMobileCampaignCard(homeshakeIndex, {
                      aspect: "16 / 9",
                    })}
                    {renderMobileCampaignCard(mykitaIndex, {
                      aspect: "16 / 9",
                    })}
                  </div>
                </div>
              );
            })() : (
              <div
                style={{
                  width: isMobileLandscape ? "78vw" : "100%",
                  maxWidth: isMobileLandscape ? 720 : 980,
                  margin: "0 auto",
                  padding: isMobileLandscape
                    ? "96px 0 0 0"
                    : "132px 20px 0 20px",
                  boxSizing: "border-box",
                }}
              >
                {projects.map((project, i) => {
                  const activeEpisodeIndex = getActiveEpisodeIndex(project, i);
                  const cardPoster = getMobileListPoster(
                    project,
                    section,
                    activeEpisodeIndex,
                  );
                  const cardHasPlayback =
                    !!project.mobileVimeoId || !!project.video;
                  const cardAspect = getMobileCardAspect(project, section);

                  return (
                    <div
                      key={`${section}-${project.title}-${i}`}
                      style={{
                        marginBottom: isMobileLandscape ? 38 : 44,
                      }}
                    >
                      <div
                        onClick={() => {
                          if (!cardHasPlayback) return;
                          setMobileActiveProject(project);
                          setMobileActiveEpisodeIndex(activeEpisodeIndex);
                        }}
                        style={{
                          position: "relative",
                          width: "100%",
                          aspectRatio: cardAspect,
                          overflow: "hidden",
                          background: "black",
                          cursor: cardHasPlayback ? "pointer" : "default",
                        }}
                      >
                        <img
                          src={cardPoster}
                          alt={project.title}
                          style={{
                            position: "absolute",
                            inset: 0,
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                          }}
                        />

                        <EpisodeButtons
                          project={project}
                          activeEpisodeIndex={activeEpisodeIndex}
                          onSelect={(episodeIndex) =>
                            setProjectEpisode(project, i, episodeIndex)
                          }
                        />

                        {cardHasPlayback ? (
                          <div
                            style={{
                              position: "absolute",
                              inset: 0,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              pointerEvents: "none",
                              color: "rgba(255,255,255,0.92)",
                            }}
                          >
                            <PlayIcon size={24} />
                          </div>
                        ) : null}

                        {project.flashWarning ? <WarningBadge /> : null}
                      </div>

                      <MobileCardMeta project={project} />
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {mobileActiveProject ? (
            <MobileVimeoOverlay
              project={mobileActiveProject}
              episodeIndex={mobileActiveEpisodeIndex}
              preferVimeo={
                section === "commercial" &&
                mobileActiveEpisodeIndex === 0 &&
                mobileActiveProject.aspect === "vertical" &&
                mobileActiveProject.title !== "MYKITA · LEICA"
              }
              onClose={() => {
                setMobileActiveProject(null);
                setMobileActiveEpisodeIndex(0);
              }}
            />
          ) : null}
        </>
      ) : (
        <>
          {!isFullscreen ? (
            <div
              ref={desktopScrollRef}
              style={{
                position: "fixed",
                inset: 0,
                overflowY: "auto",
                overflowX: "hidden",
                WebkitOverflowScrolling: "touch",
                padding: section === "commercial" ? "92px 0 64px 0" : "132px 0 120px 0",
                boxSizing: "border-box",
                zIndex: 10,
                background: section === "commercial" ? "#FFFFFF" : "transparent",
                transition: "background 460ms ease",
              }}
            >
{section === "commercial" ? (
  <div className="commercial-grid">
    {commercialProjects.map((project, index) => renderCommercialCard(project, index))}
  </div>
) : (
  <div
    style={{
      width: frameWidth,
      maxWidth: frameMaxWidth,
      margin: "0 auto",
    }}
  >
    {projects.map((project, i) => {
      const activeEpisodeIndex = getActiveEpisodeIndex(project, i);
      const activeVideo = getEpisodeVideo(project, activeEpisodeIndex);
      const cardHasPlayback = !!activeVideo;
      const cardIsVertical = project.aspect === "vertical";
      const cardObjectFit = cardIsVertical ? "contain" : "cover";
      const isDesktopCardActive = desktopActiveProjectIndex === i;

      return (
        <div
          key={`${section}-${project.title}-${i}`}
          ref={(el) => {
            desktopCardRefs.current[i] = el;
          }}
          style={{
            marginBottom:
              i === projects.length - 1 ? 24 : 148,
          }}
        >
          <div
            onMouseEnter={() => setDesktopHoveredProjectIndex(i)}
            onMouseMove={() => setDesktopHoveredProjectIndex(i)}
            onMouseLeave={() => setDesktopHoveredProjectIndex(null)}
            onClick={() => {
              if (!cardHasPlayback) return;

              if (desktopActiveProjectIndex === i) {
                setDesktopGalleryPlaying((prev) => !prev);
              } else {
                setDesktopActiveProjectIndex(i);
                setDesktopGalleryPlaying(true);
              }
            }}
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "16 / 9",
              overflow: "hidden",
              background: "black",
              cursor: cardHasPlayback ? "pointer" : "default",
            }}
          >
            {cardHasPlayback && isDesktopCardActive ? (
              <video
                key={`${project.id || project.title}-${i}-${activeEpisodeIndex}`}
                src={activeVideo}
                autoPlay={desktopGalleryPlaying}
                muted={false}
                playsInline
                preload="metadata"
                onEnded={(e) => {
                  if (!playNextEpisode(project, i)) {
                    e.currentTarget.currentTime = 0;
                    e.currentTarget.play().catch(() => {});
                  }
                }}
                ref={(node) => {
                  desktopGalleryVideoRefs.current[i] = node;
                  if (!node) return;

                  if (desktopGalleryPlaying) {
                    node.play().catch(() => {});
                  } else {
                    node.pause();
                  }
                }}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: cardObjectFit,
                  display: "block",
                  background: "black",
                }}
              />
            ) : (
              <img
                src={getDesktopImage(project, activeEpisodeIndex)}
                alt={project.title}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: cardObjectFit,
                  display: "block",
                  background: "black",
                }}
              />
            )}

            <EpisodeButtons
              project={project}
              activeEpisodeIndex={activeEpisodeIndex}
              onSelect={(episodeIndex) =>
                setProjectEpisode(project, i, episodeIndex)
              }
            />

            {cardHasPlayback ? (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                  color: "rgba(255,255,255,0.56)",
                  opacity:
                    !isDesktopCardActive ||
                    !desktopGalleryPlaying ||
                    desktopHoveredProjectIndex === i
                      ? 1
                      : 0,
                  transition: "opacity 420ms ease",
                }}
              >
                {!isDesktopCardActive || !desktopGalleryPlaying ? (
                  <PlayIcon size={24} />
                ) : (
                  <PauseIcon size={24} />
                )}
              </div>
            ) : null}

            <div
              style={{
                position: "absolute",
                right: 14,
                bottom: 14,
                zIndex: 6,
                display: "flex",
                gap: 8,
                opacity:
                  desktopHoveredProjectIndex === i ? 0.86 : 0,
                transition: "opacity 420ms ease",
                pointerEvents:
                  desktopHoveredProjectIndex === i
                    ? "auto"
                    : "none",
              }}
            >
              <ControlButton
                onClick={(e) => {
                  e.stopPropagation();

                  const sourceVideo =
                    desktopGalleryVideoRefs.current[i];

                  pendingFullscreenTimeRef.current =
                    sourceVideo
                      ? sourceVideo.currentTime
                      : null;

                  setFullscreenProjectOverride(null);
                  setCurrentIndex(i);
                  setDisplayIndex(i);
                  setIsActive(cardHasPlayback);
                  setIsPlaying(true);
                  setIsMuted(false);
                  setVideoReady(!cardHasPlayback);
                  setShowControls(true);
                  setCursorHidden(false);
                  setDesktopActiveProjectIndex(null);
                  setDesktopHoveredProjectIndex(null);
                  setDesktopGalleryPlaying(true);
                  setIsFullscreen(true);
                }}
                ariaLabel="Open fullscreen"
              >
                <FullscreenIcon active={false} size={18} />
              </ControlButton>
            </div>

            {cardHasPlayback && isDesktopCardActive ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: 1,
                  background: "rgba(255,255,255,0.14)",
                  opacity:
                    desktopHoveredProjectIndex === i ? 1 : 0,
                  transition: "opacity 320ms ease",
                  pointerEvents: "none",
                  zIndex: 7,
                }}
              >
                <div
                  ref={(node) => {
                    galleryProgressRefs.current[i] = node;
                  }}
                  style={{
                    width: "100%",
                    height: "100%",
                    background: "rgba(255,255,255,0.46)",
                    transform: "scaleX(0)",
                    transformOrigin: "left center",
                    willChange: "transform",
                  }}
                />
              </div>
            ) : null}

            {project.flashWarning &&
            (!isDesktopCardActive ||
              !desktopGalleryPlaying ||
              desktopHoveredProjectIndex === i) ? (
              <WarningBadge />
            ) : null}
          </div>

          <div
            style={{
              marginTop: 22,
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: 32,
              alignItems: "start",
            }}
          >
            <div style={{ minHeight: 64 }}>
              <div
                style={{
                  fontSize: 13,
                  letterSpacing: "0.13em",
                  textTransform: "uppercase",
                  marginBottom: 5,
                  opacity: 0.72,
                  fontWeight: 300,
                }}
              >
                {project.title}
              </div>

              <div
                style={{
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  opacity: 0.52,
                  marginBottom:
                    project.leftMeta ||
                    project.leftMetaExtra ||
                    project.leftMetaThird
                      ? 4
                      : 0,
                }}
              >
                {project.role} · {project.year}
              </div>

              {project.leftMeta ? (
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    opacity: 0.5,
                    marginBottom:
                      project.leftMetaExtra ||
                      project.leftMetaThird
                        ? 4
                        : 0,
                  }}
                >
                  <LinkedMeta
                    text={project.leftMeta}
                    link={project.leftMetaLink}
                  />
                </div>
              ) : null}

              {project.leftMetaExtra ? (
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    opacity: 0.5,
                    marginBottom:
                      project.leftMetaThird ? 4 : 0,
                  }}
                >
                  <LinkedMeta
                    text={project.leftMetaExtra}
                    link={project.leftMetaExtraLink}
                  />
                </div>
              ) : null}

              {project.leftMetaThird ? (
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    opacity: isSoftProofMeta(
                      project.leftMetaThird,
                    )
                      ? 0.38
                      : 0.5,
                  }}
                >
                  {project.leftMetaThird}
                </div>
              ) : null}
            </div>

            <div
              style={{
                textAlign: "right",
                minWidth: 140,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  opacity: 0.58,
                  marginBottom:
                    project.rightMetaExtra ||
                    project.rightMetaLogo
                      ? 4
                      : 0,
                }}
              >
                {!project.rightMetaLogo &&
                project.rightMetaLink ? (
                  <a className="text-hover"
                    href={project.rightMetaLink}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: "inherit",
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <span>
                      {project.rightMetaText ||
                        project.status}
                    </span>
                    <ExternalArrowIcon />
                  </a>
                ) : (
                  project.rightMetaText || project.status
                )}
              </div>

              {project.rightMetaExtra ? (
                <div
                  style={{
                    marginBottom:
                      project.rightMetaLogo ? 4 : 0,
                    fontSize: 9.5,
                    letterSpacing: "0.11em",
                    textTransform: "uppercase",
                    opacity: 0.36,
                    whiteSpace: "nowrap",
                  }}
                >
                  {project.rightMetaExtra}
                </div>
              ) : null}

              {project.rightMetaLogo ? (
                project.rightMetaLogo === instagramLabel ? (
                  project.rightMetaLink ? (
                    <a className="text-hover"
                      href={project.rightMetaLink}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        color: "inherit",
                        textDecoration: "none",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 11,
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          opacity: 0.8,
                          transform: "translateY(1px)",
                        }}
                      >
                        IG
                      </div>
                    </a>
                  ) : (
                    <div
                      style={{
                        fontSize: 11,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        opacity: 0.8,
                        transform: "translateY(1px)",
                      }}
                    >
                      IG
                    </div>
                  )
                ) : project.rightMetaLink ? (
                  <a
                    href={project.rightMetaLink}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "block",
                      lineHeight: 0,
                      textDecoration: "none",
                    }}
                  >
                    <img
                      src={project.rightMetaLogo}
                      alt="Platform"
                      style={platformLogoStyle(
                        project.rightMetaLogo,
                      )}
                    />
                  </a>
                ) : (
                  <img
                    src={project.rightMetaLogo}
                    alt="Platform"
                    style={platformLogoStyle(
                      project.rightMetaLogo,
                    )}
                  />
                )
              ) : null}
            </div>
          </div>
        </div>
      );
    })}
  </div>
)}
            </div>
          ) : (
            <div
              onWheel={handleWheelSwipe}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 200,
                background: "black",
                overflow: "hidden",
                touchAction: "pan-y",
              }}
            >
              <div
                ref={frameRef}
                onMouseEnter={handleMouseEnter}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={handleViewerClick}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  overflow: "hidden",
                  background: "black",
                  cursor: cursorHidden ? "none" : hasVideo && !isActive ? "pointer" : "default",
                  zIndex: 10,
                }}
              >
{hasVideo ? (
  <img
    src={getDesktopImage(current, currentEpisodeIndex)}
    alt={current.title}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: fullscreenObjectFit,
                      display: "block",
                      opacity: isActive && videoReady ? 0 : 1,
                      transition: "opacity 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                      background: "black",
                    }}
                  />
            ) : (
  <img
    src={getDesktopImage(current, currentEpisodeIndex)}
    alt={current.title}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: fullscreenObjectFit,
                      display: "block",
                      opacity: 1,
                      transition: "opacity 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                      background: "black",
                    }}
                  />
                )}

                {currentVimeo ? (
                  <DesktopVimeoPlayer
                    key={currentVimeo.id}
                    vimeo={currentVimeo}
                    title={current.title}
                    onEnded={() => { playNextEpisode(current, safeDisplayIndex); }}
                  />
                ) : currentVideo ? (
<video
  key={`${current.id || current.title}-${displayIndex}-${currentEpisodeIndex}`}
  ref={videoRef}
  src={currentVideo}
  muted={isMuted}
  controls={fullscreenProjectOverride?.id === "director-reel"}
  playsInline
  preload="metadata"
  onEnded={(e) => {
    if (fullscreenProjectOverride?.id === "director-reel") {
      setIsPlaying(false);
      setShowControls(true);
      setCursorHidden(false);
      return;
    }

    if (!playNextEpisode(current, safeDisplayIndex)) {
      e.currentTarget.currentTime = 0;
      e.currentTarget.play().catch(() => {});
    }
  }}
  onLoadedMetadata={(e) => {
    const pendingTime = pendingFullscreenTimeRef.current;

    if (pendingTime !== null) {
      try {
        e.currentTarget.currentTime = pendingTime;
      } catch {
        // ignore
      }

      pendingFullscreenTimeRef.current = null;
    }
  }}
  onLoadedData={() => setVideoReady(true)}
  style={{
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "contain",
    display: "block",
    opacity: isActive && videoReady ? 1 : 0,
    transition: "opacity 700ms cubic-bezier(0.22, 1, 0.36, 1)",
    background: "black",
  }}
/>
                ) : null}

                {currentVideo && !isActive ? (
                  <CenterCue type="play" visible={true} opacity={showControls ? 0.72 : 0.22} />
                ) : null}

                {currentVideo && isActive ? (
                  <CenterCue
                    type={isPlaying ? "pause" : "play"}
                    visible={showControls}
                    opacity={0.72}
                  />
                ) : null}

                {current.flashWarning && (!isActive || (section === "commercial" && showControls)) ? (
                  <WarningBadge />
                ) : null}


                {!fullscreenProjectOverride ? (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous project"
                      style={{
                        position: "absolute",
                        left: 18,
                        top: "50%",
                        transform: "translateY(-50%)",
                        border: "none",
                        background: "transparent",
                        color: showControls ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.12)",
                        cursor: "pointer",
                        transition: "color 220ms ease",
                        zIndex: 125,
                        padding: 18,
                      }}
                    >
                      <ArrowIcon direction="left" />
                    </button>

                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next project"
                      style={{
                        position: "absolute",
                        right: 18,
                        top: "50%",
                        transform: "translateY(-50%)",
                        border: "none",
                        background: "transparent",
                        color: showControls ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.12)",
                        cursor: "pointer",
                        transition: "color 220ms ease",
                        zIndex: 125,
                        padding: 18,
                      }}
                    >
                      <ArrowIcon direction="right" />
                    </button>
                  </>
                ) : null}

                <button
                  type="button"
                  aria-label="Exit fullscreen"
onClick={(e) => {
  e.stopPropagation();

  if (fullscreenProjectOverride?.id === "director-reel") {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    closeReel();
    return;
  }

  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  } else {
    setIsFullscreen(false);
    setShowControls(false);
    setCursorHidden(false);
  }
}}
                  style={{
                    position: "absolute",
                    top: 34,
                    right: 38,
                    zIndex: 135,
                    border: "none",
                    background: "transparent",
                    color: "rgba(255,255,255,0.76)",
                    fontSize: 30,
                    fontWeight: 100,
                    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
                    lineHeight: 0.8,
                    cursor: "pointer",
                    opacity: showControls ? 0.9 : 0.18,
                    transition: "opacity 320ms ease",
                  }}
                >
                  ×
                </button>

                <div
                  style={{
                    position: "absolute",
                    right: 16,
                    bottom: 16,
                    display: "flex",
                    gap: 8,
                    opacity: showControls ? 0.9 : 0,
                    transition: "opacity 520ms ease",
                    zIndex: 120,
                    pointerEvents: showControls ? "auto" : "none",
                  }}
                >
                  {currentVideo ? (
                    <>
                      <ControlButton
                        onClick={(e) => {
                          e.stopPropagation();
                          const nextPlaying = !isPlaying;
                          setIsPlaying(nextPlaying);
                          revealControls();
                          flashCenterCue(nextPlaying ? "pause" : "play", 800);
                        }}
                        ariaLabel={isPlaying ? "Pause" : "Play"}
                      >
                        {isPlaying ? <PauseIcon /> : <PlayIcon />}
                      </ControlButton>

                      <ControlButton
                        onClick={toggleMute}
                        ariaLabel={isMuted ? "Unmute" : "Mute"}
                      >
                        <MuteIcon muted={isMuted} />
                      </ControlButton>
                    </>
                  ) : null}
                </div>

{currentVideo ? (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: 1,
      background: "rgba(255,255,255,0.12)",
      opacity: showControls ? 1 : 0,
      transition: "opacity 320ms ease",
      pointerEvents: "none",
      zIndex: 128,
    }}
  >
<div
  ref={fullscreenProgressRef}
  style={{
    width: "100%",
    height: "100%",
    background: "rgba(255,255,255,0.42)",
    transform: "scaleX(0)",
    transformOrigin: "left center",
    willChange: "transform",
  }}
/>
  </div>
) : null}

{!currentVimeo && (showFullscreenImageMeta || showFullscreenVideoMeta) ? (
  <div
    style={{
      position: "absolute",
      left: 50,
      right: 50,
      bottom: fullscreenMetaBottom,
      zIndex: 130,
      userSelect: "none",
      opacity: hasVideo ? (showControls ? 1 : 0) : 1,
      transition: "opacity 520ms ease",
      pointerEvents: "none",
      display: "grid",
      gridTemplateColumns: "1fr auto",
      gap: 28,
      alignItems: "start",
    }}
  >
    <div>
      {!fullscreenProjectOverride ? (
        <div
          style={{
            fontSize: 13,
            letterSpacing: "0.13em",
            textTransform: "uppercase",
            marginBottom: 5,
            opacity: 0.74,
            fontWeight: 300,
          }}
        >
          {current.title}
        </div>
      ) : null}

<div
  style={{
    fontSize: 11,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    opacity: 0.52,
    marginBottom:
      currentCredits.leftMeta || currentCredits.leftMetaExtra || currentCredits.leftMetaThird ? 4 : 0,
  }}
>
{fullscreenProjectOverride?.id === "director-reel"
  ? currentCredits.leftMeta
  : `${current.role} · ${current.year}`}
</div>

{currentCredits.leftMeta && fullscreenProjectOverride?.id !== "director-reel" ? (
  <div
    style={{
      fontSize: 11,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      opacity: 0.42,
      marginBottom: currentCredits.leftMetaExtra || currentCredits.leftMetaThird ? 4 : 0,
    }}
  >
    <LinkedMeta text={currentCredits.leftMeta} link={currentCredits.leftMetaLink} />
  </div>
) : null}

      {currentCredits.leftMetaExtra ? (
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            opacity: 0.42,
            marginBottom: currentCredits.leftMetaThird ? 4 : 0,
          }}
        >
          <LinkedMeta text={currentCredits.leftMetaExtra} link={currentCredits.leftMetaExtraLink} />
        </div>
      ) : null}

      {currentCredits.leftMetaThird ? (
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            opacity: 0.42,
          }}
        >
          {currentCredits.leftMetaThird}
        </div>
      ) : null}
    </div>

    <div
      style={{
        textAlign: "right",
        minWidth: 140,
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "flex-end",
        flexDirection: "column",
      }}
    >
      {rightMetaStack}
    </div>
  </div>
) : null}
{current.episodes?.length ? (
  <div
    style={{
      position: "absolute",
      left: "50%",
      bottom: 54,
      transform: "translateX(-50%)",
      zIndex: 132,
      display: "flex",
      gap: 16,
      opacity: !currentVimeo && hasVideo ? (showControls ? 0.8 : 0) : 0.8,
      transition: "opacity 420ms ease",
      pointerEvents: !currentVimeo && hasVideo ? (showControls ? "auto" : "none") : "auto",
    }}
  >
    {current.episodes.map((episode, episodeIndex) => (
      <button className="text-hover"
        key={episode.label}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (currentEpisodeIndex === episodeIndex) {
            setIsPlaying(true);
            revealControls();
            return;
          }
          setProjectEpisode(current, safeDisplayIndex, episodeIndex);
          setIsActive(true);
          setIsPlaying(true);
          setShowControls(true);
        }}
        style={{
          border: "none",
          background: "transparent",
          color: "rgba(255,255,255,0.86)",
          padding: 0,
          margin: 0,
          cursor: "pointer",
          fontSize: 10.5,
          letterSpacing: "0.13em",
          textTransform: "uppercase",
          opacity: currentEpisodeIndex === episodeIndex ? 0.86 : 0.34,
          transition: "opacity 240ms ease",
          fontFamily: "inherit",
        }}
      >
        {episode.label}
      </button>
    ))}
  </div>
) : null}
{!fullscreenProjectOverride ? (
  <div
    style={{
      position: "absolute",
      bottom: 28,
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: 130,
      fontSize: 11,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      opacity: showControls ? 0.34 : 0,
      transition: "opacity 520ms ease",
      pointerEvents: "none",
    }}
  >
    {currentIndex + 1} / {projects.length}
  </div>
) : null}
              </div>
            </div>
          )}
        </>
      )}
      <Analytics />
    </div>
  );
}
