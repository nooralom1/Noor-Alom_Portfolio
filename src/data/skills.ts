import { FC, SVGProps } from "react";
import {
  FiAward,
  FiClock,
  FiCode,
  FiLayers,
  FiMessageSquare,
  FiServer,
  FiSmartphone,
  FiTarget,
  FiTool,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from "react-icons/fi";
import {
  SiAndroidstudio,
  SiApple,
  SiDart,
  SiFastlane,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithubactions,
  SiGooglemaps,
  SiGoogleplay,
  SiGraphql,
  SiHive,
  SiJira,
  SiKotlin,
  SiPostman,
  SiSentry,
  SiSocketdotio,
  SiSqlite,
  SiStripe,
  SiSupabase,
  SiSwift,
  SiTestinglibrary,
  SiXcode,
} from "react-icons/si";

import { type SkillsShowcaseProps } from "@/components/skills/skills-showcase";

export const SKILLS_DATA: SkillsShowcaseProps["skills"] = [
  {
    sectionName: "Core Mobile & Native Platforms",
    description: "Cross-platform mobile apps with native capabilities",
    categoryIcon: FiSmartphone,
    skills: [
      { name: "Flutter", icon: SiFlutter, highlight: true },
      { name: "Dart 3", icon: SiDart, highlight: true },
      { name: "Android (Kotlin)", icon: SiKotlin, highlight: true },
      { name: "iOS (Swift)", icon: SiSwift, highlight: true },
      { name: "Platform Channels", icon: SiFlutter },
      { name: "Responsive UI", icon: SiFlutter },
    ],
  },
  {
    sectionName: "Architecture & State Management",
    description: "Clean, testable, and enterprise-grade design patterns",
    categoryIcon: FiLayers,
    skills: [
      { name: "BLoC & Cubit", icon: SiFlutter, highlight: true },
      { name: "Riverpod 2.0", icon: SiFlutter, highlight: true },
      { name: "Clean Architecture", icon: SiFlutter, highlight: true },
      { name: "Provider", icon: SiFlutter },
      { name: "GetX", icon: SiDart },
      { name: "MVVM & SOLID", icon: SiDart },
    ],
  },
  {
    sectionName: "Backend, Cloud & Offline Storage",
    description: "Robust data flow, real-time sync, and local caching",
    categoryIcon: FiServer,
    skills: [
      { name: "REST APIs & Dio", icon: SiPostman, highlight: true },
      { name: "Firebase Suite", icon: SiFirebase, highlight: true },
      { name: "Supabase", icon: SiSupabase },
      { name: "Offline-First / Drift", icon: SiSqlite, highlight: true },
      { name: "Hive & GetStorage", icon: SiHive },
      { name: "WebSockets & Realtime", icon: SiSocketdotio },
      { name: "GraphQL", icon: SiGraphql },
    ],
  },
  {
    sectionName: "Integrations, Maps & Monetization",
    description: "Third-party SDKs, payment flows, and hardware APIs",
    categoryIcon: FiZap,
    skills: [
      { name: "Stripe, SSLCommerz & bKash", icon: SiStripe, highlight: true },
      { name: "In-App Purchases", icon: SiGoogleplay, highlight: true },
      { name: "Google Maps SDK", icon: SiGooglemaps, highlight: true },
      { name: "Push Notifications (FCM)", icon: SiFirebase },
      { name: "Deep Linking & Universal Links", icon: SiFlutter },
    ],
  },
  {
    sectionName: "CI/CD, DevOps & Quality Assurance",
    description: "Automated pipelines, crash monitoring, and store releases",
    categoryIcon: FiTool,
    skills: [
      { name: "Fastlane Automation", icon: SiFastlane, highlight: true },
      { name: "GitHub Actions CI/CD", icon: SiGithubactions, highlight: true },
      { name: "Google Play Console", icon: SiGoogleplay, highlight: true },
      { name: "Apple App Store Connect", icon: SiApple, highlight: true },
      { name: "Unit & Widget Testing", icon: SiTestinglibrary },
      { name: "Sentry & Crashlytics", icon: SiSentry },
      { name: "DevTools & Profiling", icon: SiFlutter },
    ],
  },
  {
    sectionName: "Tools & Team Workflow",
    description: "Modern developer tooling and collaborative delivery",
    categoryIcon: FiCode,
    skills: [
      { name: "Android Studio", icon: SiAndroidstudio },
      { name: "Xcode", icon: SiXcode },
      { name: "Postman", icon: SiPostman },
      { name: "Figma (Pixel-Perfect)", icon: SiFigma, highlight: true },
      { name: "Git & GitHub Flow", icon: SiGit, highlight: true },
      { name: "Jira & Agile Scrum", icon: SiJira },
    ],
  },
];

export interface SoftSkill {
  title: string;
  description: string;
  icon: FC<SVGProps<SVGSVGElement>>;
  tags: string[];
}

export const SOFT_SKILLS_DATA: SoftSkill[] = [
  {
    title: "Cross-Functional Collaboration",
    description:
      "Partnering seamlessly with UI/UX designers, backend engineers, and product managers to align on features, review PRs, and ship polished releases.",
    icon: FiUsers,
    tags: ["Design Sync", "Code Reviews", "Cross-Team Work"],
  },
  {
    title: "Problem Solving & Analytical Debugging",
    description:
      "Methodical root-cause analysis for race conditions, native platform crashes, memory leaks, and complex mobile state bugs.",
    icon: FiTarget,
    tags: ["Root Cause Analysis", "Performance Profiling", "Critical Thinking"],
  },
  {
    title: "Agile & Sprint Delivery",
    description:
      "Active engagement in Scrum ceremonies, sprint estimations, backlog grooming, and consistently meeting release deadlines.",
    icon: FiClock,
    tags: ["Scrum & Kanban", "Sprint Planning", "Deadline Focused"],
  },
  {
    title: "Product & User-Centric Mindset",
    description:
      "Designing with empathy for real users — prioritizing touch responsiveness, intuitive micro-interactions, accessibility, and offline recovery.",
    icon: FiAward,
    tags: ["UX Empathy", "Attention to Detail", "Quality First"],
  },
  {
    title: "Clear Technical Communication",
    description:
      "Articulating architectural decisions, trade-offs, and progress clearly to both technical engineering peers and business stakeholders.",
    icon: FiMessageSquare,
    tags: ["Documentation", "Stakeholder Updates", "Transparency"],
  },
  {
    title: "Fast Adaptability & Continuous Learning",
    description:
      "Quickly adopting emerging mobile paradigms, new Dart/Flutter engine upgrades (Impeller, Dart 3 patterns), and modern industry toolchains.",
    icon: FiTrendingUp,
    tags: ["Self-Directed", "Modern Toolchains", "Growth Mindset"],
  },
];
