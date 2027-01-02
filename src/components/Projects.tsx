import { useState } from "react";
import { ArrowUpRight, Images } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ProjectGallery, { type ProjectImage } from "@/components/ProjectGallery";

interface ProjectLink {
  label: "App Store" | "Google Play";
  url: string;
}

interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  links: ProjectLink[];
  images: ProjectImage[];
}

const projects: Project[] = [
  {
    id: "tusanaliz",
    name: "TUSAnaliz",
    tagline: "Medical exam prep & study tracking",
    description:
      "A full-stack platform where medical graduates solve mock exams, track their study time and see exactly which subjects need work.",
    highlights: [
      "Mock exams with subject-level analysis",
      "Study timer, calendar, goals and streaks",
      "Used by 1,500+ active subscribers",
    ],
    technologies: ["React Native", "Expo", ".NET", "MySQL", "React"],
    links: [
      { label: "App Store", url: "https://apps.apple.com/tr/app/tus-analiz/id6754662279" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.tusanaliz.app" },
    ],
    images: [
      { src: "/projects/tusanaliz/01-cover.webp", caption: "Overview" },
      { src: "/projects/tusanaliz/02-study-timer.webp", caption: "Focus timer" },
      { src: "/projects/tusanaliz/03-study-calendar.webp", caption: "Study calendar" },
      { src: "/projects/tusanaliz/04-goals-analytics.webp", caption: "Goals and analytics" },
      { src: "/projects/tusanaliz/05-mock-exams.webp", caption: "Mock exams" },
      { src: "/projects/tusanaliz/06-question-review.webp", caption: "Question review" },
    ],
  },
  {
    id: "unipadel",
    name: "UniPadel (Tennist)",
    tagline: "Tennis & padel matchmaking",
    description:
      "A mobile app that helps tennis and padel players find a match at their level, plan it in chat and follow their progress.",
    highlights: [
      "Open matches for singles and doubles",
      "Separate tennis and padel ratings",
      "Clubs, real-time chat and tournaments",
    ],
    technologies: ["React", "TypeScript", "Capacitor", "Supabase"],
    links: [
      { label: "App Store", url: "https://apps.apple.com/tr/app/tennist/id6760188271" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.tennist.app" },
    ],
    images: [
      { src: "/projects/unipadel/01-cover.webp", caption: "Overview" },
      { src: "/projects/unipadel/02-find-a-match.webp", caption: "Find a match" },
      { src: "/projects/unipadel/03-ratings.webp", caption: "Ratings" },
      { src: "/projects/unipadel/04-clubs.webp", caption: "Clubs" },
      { src: "/projects/unipadel/05-chat.webp", caption: "Chat" },
      { src: "/projects/unipadel/06-tournaments.webp", caption: "Tournaments" },
    ],
  },
  {
    id: "yes-no-stories",
    name: "Yes-No-Stories",
    tagline: "Party puzzle game for iOS",
    description:
      "A native party game: one player narrates a mystery and the others solve it by asking only yes or no questions.",
    highlights: [
      "Timed rounds with card-flip answers",
      "Stories in English and Turkish",
      "In-app purchases and progress sync",
    ],
    technologies: ["SwiftUI", "CloudKit", "Firebase", "RevenueCat"],
    links: [
      { label: "App Store", url: "https://apps.apple.com/us/app/yes-no-stories/id6742315631" },
    ],
    images: [
      { src: "/projects/yes-no-stories/01-cover.webp", caption: "Overview" },
      { src: "/projects/yes-no-stories/02-gameplay.webp", caption: "Gameplay" },
      { src: "/projects/yes-no-stories/03-library.webp", caption: "Story library" },
      { src: "/projects/yes-no-stories/04-onboarding-premium.webp", caption: "Onboarding and premium" },
    ],
  },
];

const ProjectShowcase = ({ project, reversed }: { project: Project; reversed: boolean }) => {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const cover = project.images[0];

  return (
    <article className="grid items-center gap-6 md:grid-cols-[1.35fr_1fr] md:gap-12">
      <button
        type="button"
        aria-label={`View ${project.name} screens`}
        onClick={() => setIsGalleryOpen(true)}
        className={`group relative block w-full overflow-hidden rounded-2xl shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500 focus-visible:ring-offset-4 ${
          reversed ? "md:order-2" : ""
        }`}
      >
        <img
          src={cover.src}
          alt=""
          width={1600}
          height={1200}
          loading="lazy"
          className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg bg-slate-900/85 px-2.5 py-1 text-sm font-medium text-white">
          <Images className="h-4 w-4" />
          {project.images.length} images
        </span>
      </button>

      <div>
        <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-800 dark:text-white">
          {project.name}
        </h3>
        <p className="mt-1 font-semibold text-indigo-600 dark:text-indigo-400">{project.tagline}</p>
        <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>

        <ul className="mt-4 space-y-2">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600" />
              {highlight}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <Badge key={technology} variant="secondary" className="text-sm font-medium">
              {technology}
            </Badge>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Button variant="outline" className="rounded-xl" onClick={() => setIsGalleryOpen(true)}>
            View screens
          </Button>
          {project.links.map((link) => (
            <Button key={link.label} variant="ghost" className="rounded-xl" asChild>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} on ${link.label} (opens in a new tab)`}
              >
                {link.label}
                <ArrowUpRight />
              </a>
            </Button>
          ))}
        </div>
      </div>

      <ProjectGallery
        name={project.name}
        images={project.images}
        open={isGalleryOpen}
        onOpenChange={setIsGalleryOpen}
      />
    </article>
  );
};

const Projects = () => {
  return (
    <section className="py-24 px-4 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent mb-4">
            Featured Projects
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Mobile products I have worked on, from backend to app
          </p>
        </div>

        <div className="space-y-20">
          {projects.map((project, index) => (
            <ProjectShowcase key={project.id} project={project} reversed={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
