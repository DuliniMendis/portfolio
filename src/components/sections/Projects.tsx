import { ArrowUpRight, CodeXml } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { sideProjects, type SideProject } from "@/content/sideProjects";
import { cn } from "@/lib/utils";

const LINK =
  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-y border-border bg-surface py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Side projects"
          title="Things I've built lately."
          lead="Small products I build end to end, from the plan to the evals to the deploy, to stay sharp on AI and the modern web. Each one is live to try."
        />
        <div className="mt-16 flex flex-col gap-20 md:gap-28">
          {sideProjects.map((p, i) => (
            <ProjectRow key={p.slug} project={p} flip={i % 2 === 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProjectRow({ project: p, flip }: { project: SideProject; flip: boolean }) {
  const host = new URL(p.demo).host;
  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Reveal className={cn("lg:col-span-7", flip && "lg:order-2")}>
        <a
          href={p.demo}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open the ${p.title} live demo`}
          className="group block overflow-hidden rounded-card border border-border bg-background shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
        >
          {/* Browser frame: a hint that the screenshot is a live site you can open. */}
          <div aria-hidden className="flex items-center gap-2 border-b border-border px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="ml-3 truncate rounded-full bg-surface px-3 py-0.5 text-xs text-muted">{host}</span>
          </div>
          <Image
            src={p.image.src}
            alt={p.image.alt}
            placeholder="blur"
            sizes="(min-width: 1200px) 680px, (min-width: 1024px) 58vw, 100vw"
            className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </a>
      </Reveal>

      <Reveal className={cn("lg:col-span-5", flip && "lg:order-1")} delay={0.1}>
        <h3 className="text-3xl font-semibold">{p.title}</h3>
        <p className="mt-2 text-lg font-medium text-blue-text">{p.tagline}</p>
        {p.description.map((para) => (
          <p key={para.slice(0, 24)} className="mt-4 text-muted">
            {para}
          </p>
        ))}
        <ul aria-label="Tech and topics" className="mt-6 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={p.demo} target="_blank" rel="noreferrer" className={cn(LINK, "bg-accent text-ink hover:bg-blue-light")}>
            Live demo <ArrowUpRight size={16} aria-hidden />
          </a>
          {p.repo ? (
            <a
              href={p.repo}
              target="_blank"
              rel="noreferrer"
              className={cn(LINK, "border border-border bg-surface text-ink hover:border-ink")}
            >
              <CodeXml size={16} aria-hidden /> Code on GitHub
            </a>
          ) : null}
        </div>
        {p.note ? <p className="mt-4 text-xs text-muted">{p.note}</p> : null}
      </Reveal>
    </article>
  );
}
