import { cn } from "@/utilities/utils";
import Image from "next/image";
import { Calendar } from "./icons/calendar";
import { Cloud } from "./icons/cloud";
import { Download } from "./icons/download";
import { Code } from "./icons/code";
import { Computer } from "./icons/computer";
import { Controller } from "./icons/controller";
import { Database } from "./icons/database";
import { Document } from "./icons/document";
import { Github } from "./icons/github";
import { Globe } from "./icons/globe";
import { Idea } from "./icons/idea";
import { Info } from "./icons/info";
import { Linkedin } from "./icons/linkedin";
import { Location } from "./icons/location";
import { Music } from "./icons/music";
import { Home } from "./icons/home";
import { Avatar } from "./icons/avatar";
import { Suitcase } from "./icons/suitcase";
import { Folder } from "./icons/folder";
import { Mail } from "./icons/mail";
import { GraduationHat } from "./icons/graduationHat";
import { Gear } from "./icons/gear";
import { Hamburger } from "./icons/hamburger";
import { AlternateEmail } from "./icons/alternateEmail";
import { Devpost } from "./icons/devpost";
import { Expo } from "./icons/expo";
import { Link } from "./icons/link";
import { MachineLearning } from "./icons/machineLearning";
import { Sparkles } from "./icons/sparkles";
import { Docker } from "./icons/docker";
import { Vite } from "./icons/vite";
import { OpenAI } from "./icons/openAI";
import { MetaMask } from "./icons/metaMask";
import { Twitter } from "./icons/twitter";
import { GitlabIcon } from "./icons/gitlab";
import { JestIcon } from "./icons/jest";
import { Auth0Icon } from "./icons/auth0";
import { Lucidchart } from "./icons/lucidchart";
import { Dotnet } from "./icons/dotnet";
import { Confluence } from "./icons/confluance";
import { Angular } from "./icons/angular";
import { GoogleCloudPlatform } from "./icons/googleCloudPlatform";
import { Notion } from "./icons/notion";
import { Capacitor } from "./icons/capacitor";
import { Figma } from "./icons/figma";
import { ArrowUp } from "./icons/arrowUp";
const icons = {
  arrowUp: {
    type: "svg",
    svg: ArrowUp,
  },
  metamask: {
    type: "svg",
    svg: MetaMask,
  },
  vite: {
    type: "svg",
    svg: Vite,
  },
  openai: {
    type: "svg",
    svg: OpenAI,
  },
  suitcase: {
    type: "svg",
    svg: Suitcase,
  },
  sparkles: {
    type: "svg",
    svg: Sparkles,
  },
  graduationHat: {
    type: "svg",
    svg: GraduationHat,
  },
  gear: {
    type: "svg",
    svg: Gear,
  },
  hamburger: {
    type: "svg",
    svg: Hamburger,
  },
  folder: {
    type: "svg",
    svg: Folder,
  },
  mail: {
    type: "svg",
    svg: Mail,
  },
  avatar: {
    type: "svg",
    svg: Avatar,
  },
  me: {
    type: "img",
    path: "/me.jpeg",
    alt: "Jason Brutus - Full Stack Developer",
  },
  download: {
    type: "svg",
    svg: Download,
  },
  github: {
    type: "svg",
    svg: Github,
  },
  linkedin: {
    type: "svg",
    svg: Linkedin,
  },
  home: {
    type: "svg",
    svg: Home,
  },
  document: {
    type: "svg",
    svg: Document,
  },
  meThinking: {
    type: "img",
    alt: "Me who's thinking about something",
    path: "/me-thinking.png",
  },
  controller: {
    type: "svg",
    svg: Controller,
  },
  music: {
    type: "svg",
    svg: Music,
  },
  idea: {
    type: "svg",
    svg: Idea,
  },
  react: {
    type: "img",
    alt: "React",
    path: "/tags/react.svg",
  },
  python: {
    type: "img",
    alt: "Python",
    path: "/tags/python.svg",
  },
  Csharp: {
    type: "svg",
    svg: Dotnet,
  },
  typescript: {
    type: "img",
    alt: "TypeScript",
    path: "/tags/typescript.svg",
  },
  nodejs: {
    type: "img",
    alt: "NodeJs",
    path: "/tags/nodejs.svg",
  },
  electron: {
    type: "img",
    alt: "Electron",
    path: "/tags/electron.svg",
  },
  graphql: {
    type: "img",
    alt: "Graphql",
    path: "/tags/graphql.svg",
  },
  nextjs: {
    type: "img",
    alt: "NextJs",
    path: "/tags/nextjs.svg",
  },
  postgres: {
    type: "img",
    alt: "PostgreSQL",
    path: "/tags/postgres.svg",
  },
  sqlite: {
    type: "img",
    alt: "SQLite",
    path: "/tags/sqlite.svg",
  },
  supabase: {
    type: "img",
    alt: "Supabase",
    path: "/tags/supabase.svg",
  },
  tailwind: {
    type: "img",
    alt: "Tailwind",
    path: "/tags/tailwind.svg",
  },
  mongodb: {
    type: "img",
    alt: "MongoDB",
    path: "/tags/mongodb.svg",
  },
  calendar: {
    type: "svg",
    svg: Calendar,
  },
  location: {
    type: "svg",
    svg: Location,
  },
  code: {
    type: "svg",
    svg: Code,
  },
  info: {
    type: "svg",
    svg: Info,
  },
  computer: {
    type: "svg",
    svg: Computer,
  },
  machineLearning: {
    type: "svg",
    svg: MachineLearning,
  },
  docker: {
    type: "svg",
    svg: Docker,
  },
  database: {
    type: "svg",
    svg: Database,
  },
  cloud: {
    type: "svg",
    svg: Cloud,
  },
  globe: {
    type: "svg",
    svg: Globe,
  },
  alternateEmail: {
    type: "svg",
    svg: AlternateEmail,
  },
  link: {
    type: "svg",
    svg: Link,
  },
  devpost: {
    type: "svg",
    svg: Devpost,
  },
  expo: {
    type: "svg",
    svg: Expo,
  },
  twitter: {
    type: "svg",
    svg: Twitter,
  },
  gitlab: {
    type: "svg",
    svg: GitlabIcon,
  },
  jest: {
    type: "svg",
    svg: JestIcon,
  },
  auth0: {
    type: "svg",
    svg: Auth0Icon,
  },
  lucidchart: {
    type: "svg",
    svg: Lucidchart,
  },
  confluance: {
    type: "svg",
    svg: Confluence,
  },
  angular: {
    type: "svg",
    svg: Angular,
  },
  googleCloudPlatform: {
    type: "svg",
    svg: GoogleCloudPlatform,
  },
  notion: {
    type: "svg",
    svg: Notion,
  },
  capacitor: {
    type: "svg",
    svg: Capacitor,
  },
  figma: {
    type: "svg",
    svg: Figma,
  },
} satisfies Record<string, Info>;

export type IconsType = keyof typeof icons;

type InfoSimpleImage = {
  type: "img";
  path: string;
  alt: string;
};

type InfoSvg = {
  type: "svg";
  svg: React.FC<React.SVGProps<SVGSVGElement>>;
};

type Info = InfoSimpleImage | InfoSvg;

type Props = {
  iconType: IconsType;
  size: "sm" | "md" | "lg" | "5xl" | "4xl" | "full";
  className?: string;
};

export const Icons: React.FC<Props> = (props: Props) => {
  const icon = icons[props.iconType];

  const classNameInfo = cn(
    props.size === "sm" && "w-4 h-4",
    props.size === "md" && "w-6 h-6",
    props.size === "lg" && "w-8 h-8",
    props.size === "5xl" && "w-52 h-52 md:w-72 md:h-72 lg:w-96 lg:h-96",
    props.size === "4xl" && "w-44 h-44 md:w-72 md:h-72",

    props.className,
  );

  if (icon.type === "img") {
    return (
      <Image alt={icon.alt} src={icon.path} width={9999} height={9999} className={classNameInfo} />
    );
  }

  return <icon.svg className={classNameInfo} />;
};
