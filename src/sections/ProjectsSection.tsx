import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import { PROJECTS, type Project } from '../data/content';

const IMAGE_RADIUS = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';

interface ProjectCardProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function ProjectCard({ project, index, total, progress }: ProjectCardProps) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    <div className="h-[85vh]">
      <div className="sticky top-24 md:top-32">
        <motion.article
          style={{ scale, top: `${index * 28}px`, transformOrigin: 'top' }}
          className="relative rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4 sm:mb-6 sm:gap-8 md:mb-8">
            <div className="flex min-w-0 items-center gap-4 sm:gap-8 md:gap-12">
              <span
                className="shrink-0 font-black leading-none text-[#D7E2EA]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {project.number}
              </span>
              <div className="flex min-w-0 flex-col gap-1 sm:gap-2">
                <span className="text-xs font-light uppercase tracking-widest text-[#D7E2EA] opacity-60 sm:text-sm md:text-base">
                  {project.category}
                </span>
                <h3
                  className="font-medium uppercase leading-tight text-[#D7E2EA]"
                  style={{ fontSize: 'clamp(1.1rem, 2.6vw, 2.6rem)' }}
                >
                  {project.name}
                </h3>
              </div>
            </div>
            <LiveProjectButton className="shrink-0" />
          </div>

          <div className="flex gap-3 sm:gap-4 md:gap-5">
            <div className="flex w-[40%] flex-col gap-3 sm:gap-4 md:gap-5">
              <img
                src={project.col1Image1}
                alt={`${project.name} — detail 1`}
                loading="lazy"
                className={`w-full object-cover ${IMAGE_RADIUS}`}
                style={{ height: 'clamp(130px, 16vw, 230px)' }}
              />
              <img
                src={project.col1Image2}
                alt={`${project.name} — detail 2`}
                loading="lazy"
                className={`w-full object-cover ${IMAGE_RADIUS}`}
                style={{ height: 'clamp(160px, 22vw, 340px)' }}
              />
            </div>
            <div className="w-[60%]">
              <img
                src={project.col2Image}
                alt={`${project.name} — showcase`}
                loading="lazy"
                className={`h-full w-full object-cover ${IMAGE_RADIUS}`}
              />
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-16 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <FadeIn y={40}>
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative mt-12 sm:mt-16 md:mt-24">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            total={PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
