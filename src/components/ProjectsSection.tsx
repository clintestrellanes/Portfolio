import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Project, PROJECTS_DATA } from '../data/projectsData';
import { ProjectIframePreview } from './ProjectIframePreview';
import { ArrowUpRight, Github, Sparkles, X } from 'lucide-react';
import { TechItem } from './TechLogos';

interface ProjectsSectionProps {
  selectedTechFilter?: TechItem | null;
  onClearTechFilter?: () => void;
}

const getDisplayUrl = (url: string): string => {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    const path = parsed.pathname.replace(/\/+$/, '');
    return path ? `${host}${path}` : host;
  } catch {
    return url;
  }
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  selectedTechFilter,
  onClearTechFilter,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Live Sites', 'Solo Projects', 'Web App', 'AI / Data'];

  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((project) => {
      if (selectedTechFilter) {
        const matchesTech =
          (project.techStack as string[]).includes(selectedTechFilter.id) ||
          project.tags.some(
            (t) =>
              t.toLowerCase().includes(selectedTechFilter.id.toLowerCase()) ||
              t.toLowerCase().includes(selectedTechFilter.name.toLowerCase())
          );
        if (!matchesTech) return false;
      }

      if (selectedCategory !== 'All') {
        if (selectedCategory === 'Live Sites') {
          if (!project.liveUrl) return false;
        } else if (selectedCategory === 'Solo Projects') {
          if (!project.isSolo && project.category !== 'Solo Project') return false;
        } else if (selectedCategory === 'Web App') {
          const isWeb =
            project.category === 'Web App' || project.id === 'toothalie-clinic-suite';
          if (!isWeb) return false;
        } else if (project.category !== selectedCategory) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, selectedTechFilter]);

  const renderProjectSpread = (project: Project, idx: number) => {
    const isReversed = idx % 2 === 1;
    const isOnHold = project.tags.some((t) => t.toLowerCase() === 'on hold');
    const displayTags = project.tags.filter((t) => t.toLowerCase() !== 'on hold');

    return (
      <motion.article
        key={project.id}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.5,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 xl:gap-16 items-center"
      >
        {/* Visual / Frame Column (Left on even rows, Right on odd rows) */}
        <div className={`lg:col-span-6 w-full ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
          <ProjectIframePreview
            liveUrl={project.liveUrl}
            embeddable={project.embeddable}
            fallbackImage={project.fallbackImage}
            videoUrl={project.videoUrl}
            title={project.title}
          />
        </div>

        {/* Minimal Editorial Info Column (Right on even rows, Left on odd rows) */}
        <div className={`lg:col-span-6 flex flex-col ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
          {/* Subtle Eyebrow Metadata */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500">
            <span className="text-neutral-900 font-semibold">{project.category}</span>
            <span className="text-neutral-300" aria-hidden="true">·</span>
            <span className="font-mono text-neutral-500">{project.year}</span>
            {project.isSolo && (
              <>
                <span className="text-neutral-300" aria-hidden="true">·</span>
                <span className="text-neutral-600">Solo Project</span>
              </>
            )}
            {isOnHold && (
              <>
                <span className="text-neutral-300" aria-hidden="true">·</span>
                <span className="text-amber-700">On Hold</span>
              </>
            )}
          </div>

          {/* Title */}
          <h3 className="mt-2.5 text-2xl sm:text-3xl lg:text-[32px] font-bold text-neutral-950 tracking-tight font-display leading-[1.14]">
            {project.title}
          </h3>

          {/* Direct Site / Repo Links right below Title */}
          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-xs sm:text-[13px] font-mono text-neutral-600 hover:text-neutral-950 underline underline-offset-4 decoration-neutral-300 hover:decoration-neutral-900 transition-colors"
                >
                  <span>{getDisplayUrl(project.liveUrl)}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-950 transition-colors" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-xs sm:text-[13px] font-mono text-neutral-500 hover:text-neutral-950 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-400 group-hover:text-neutral-950 transition-colors" />
                </a>
              )}
            </div>
          )}

          {/* Short Description */}
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-neutral-600 max-w-xl">
            {project.shortDescription}
          </p>

          {/* Minimal Role & Stack (No Background) */}
          <div className="mt-6 pt-5 border-t border-neutral-200/80">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-neutral-400">
              Role &amp; Stack
            </span>
            <p className="mt-1.5 text-sm sm:text-[15px] font-semibold text-neutral-950 tracking-tight font-display">
              {project.role}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {displayTags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono text-neutral-600 bg-neutral-200/50 px-2.5 py-0.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.article>
    );
  };

  return (
    <section
      id="projects"
      className="relative w-full bg-[#FAFAFA] text-[#111111] px-4 sm:px-8 md:px-12 lg:px-16 py-20 sm:py-28 border-t border-neutral-200/70"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header & Category Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-950 font-display">
              Projects.
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm md:text-base text-neutral-600 max-w-xl">
              Live deployed platforms prioritized first, followed by selected engineering work.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-neutral-950 text-white'
                    : 'bg-[#F0EFEA]/90 text-neutral-700 hover:bg-neutral-200/80 hover:text-neutral-950'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Active Tech Stack Filter Banner */}
        {selectedTechFilter && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 p-3 sm:p-3.5 px-4 rounded-2xl bg-neutral-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-0"
          >
            <div className="flex items-center gap-2.5 text-xs">
              <Sparkles className="w-4 h-4 text-neutral-300 shrink-0" />
              <span>
                Filtered by tech stack:{' '}
                <strong className="underline underline-offset-4 decoration-neutral-400 font-bold">
                  {selectedTechFilter.name}
                </strong>
              </span>
            </div>
            <button
              type="button"
              onClick={onClearTechFilter}
              className="flex items-center gap-1 text-xs font-mono text-neutral-300 hover:text-white px-2.5 py-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 transition-colors self-start sm:self-auto cursor-pointer"
            >
              <span>Reset filter</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}

        {/* Seamless Alternating Editorial Project List */}
        {filteredProjects.length === 0 ? (
          <div className="w-full py-20 text-center rounded-2xl bg-[#F0EFEA]/60 px-4">
            <p className="text-neutral-600 text-sm">No projects found matching the active filters.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                onClearTechFilter?.();
              }}
              className="mt-4 px-4 py-2 rounded-full bg-neutral-950 text-white text-xs font-semibold cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="space-y-20 sm:space-y-28 lg:space-y-32">
            {filteredProjects.map((project, idx) => renderProjectSpread(project, idx))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
