import React, { useState, useMemo, useEffect } from 'react';
import { Project, PROJECTS_DATA } from '../data/projectsData';
import { ProjectIframePreview } from './ProjectIframePreview';
import { ArrowUpRight, Github } from 'lucide-react';

interface ProjectsSectionProps {
  onThemeDarkChange?: (isDark: boolean) => void;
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

const matchesCategory = (project: Project, category: string): boolean => {
  if (category === 'All') return true;
  if (category === 'Live Sites') return Boolean(project.liveUrl);
  if (category === 'Open Source') return Boolean(project.githubUrl);
  if (category === 'Solo Projects') {
    return Boolean(project.isSolo || project.category === 'Solo Project');
  }
  if (category === 'Web App') {
    return (
      project.category === 'Web App' ||
      project.id === 'toothalie-clinic-suite' ||
      project.id === 'faina-financial-tracker'
    );
  }
  return project.category === category;
};

const CATEGORIES = ['All', 'Live Sites', 'Open Source', 'Solo Projects', 'Web App', 'AI / Data'] as const;

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onThemeDarkChange }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of CATEGORIES) {
      counts[cat] = PROJECTS_DATA.filter((p) => matchesCategory(p, cat)).length;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(
    () => PROJECTS_DATA.filter((project) => matchesCategory(project, selectedCategory)),
    [selectedCategory]
  );

  const activeHoveredProject = useMemo(
    () => filteredProjects.find((p) => p.id === hoveredProjectId) ?? null,
    [filteredProjects, hoveredProjectId]
  );

  const activeTheme = activeHoveredProject?.theme ?? null;
  const isDarkTheme = Boolean(activeTheme?.isDark);

  useEffect(() => {
    onThemeDarkChange?.(isDarkTheme);
  }, [isDarkTheme, onThemeDarkChange]);

  useEffect(() => {
    return () => onThemeDarkChange?.(false);
  }, [onThemeDarkChange]);

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    setHoveredProjectId(null);
  };

  const renderProjectTitle = (title: string) => {
    const separator = ' — ';
    if (!title.includes(separator)) {
      return <span>{title}</span>;
    }
    const [primary, ...rest] = title.split(separator);
    const secondary = rest.join(separator);
    return (
      <>
        <span>{primary}</span>
        <span
          className={`font-normal transition-colors duration-500 ${
            isDarkTheme ? 'text-white/65' : 'text-neutral-500'
          }`}
        >
          {' '}— {secondary}
        </span>
      </>
    );
  };

  const renderProjectSpread = (project: Project, idx: number) => {
    const isReversed = idx % 2 === 1;
    const isOnHold = project.tags.some((t) => t.toLowerCase() === 'on hold');
    const showSoloTag = Boolean(project.isSolo && project.category !== 'Solo Project');
    const displayTags = project.tags.filter((t) => t.toLowerCase() !== 'on hold');
    const isThisHovered = activeHoveredProject?.id === project.id;
    const isDimmed = Boolean(activeHoveredProject && !isThisHovered);

    return (
      <article
        key={project.id}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') {
            setHoveredProjectId(project.id);
          }
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') {
            setHoveredProjectId((current) => (current === project.id ? null : current));
          }
        }}
        className={`relative grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 xl:gap-16 items-center py-6 sm:py-8 transition-opacity duration-500 ${
          isDimmed ? 'opacity-40' : 'opacity-100'
        }`}
      >
        {/* Localized Atmospheric Aura behind the Hovered Frame */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(ellipse 64% 68% at ${isReversed ? '72%' : '28%'} 50%, ${project.theme.glow}, transparent 70%)`,
          }}
          className={`pointer-events-none absolute -inset-x-4 sm:-inset-x-6 -inset-y-2 sm:-inset-y-4 rounded-3xl sm:rounded-[32px] overflow-hidden transition-opacity duration-700 ease-out ${
            isThisHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Visual / Frame Column (Left on even rows, Right on odd rows) */}
        <div
          className={`relative z-10 lg:col-span-6 w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isReversed ? 'lg:order-2' : 'lg:order-1'
          } ${isThisHovered ? '-translate-y-1' : 'translate-y-0'}`}
        >
          <ProjectIframePreview
            liveUrl={project.liveUrl}
            githubUrl={project.githubUrl}
            embeddable={project.embeddable}
            fallbackImage={project.fallbackImage}
            videoUrl={project.videoUrl}
            title={project.title}
            isDarkSurface={isDarkTheme}
          />
        </div>

        {/* Structured Editorial Info Column (Right on even rows, Left on odd rows) */}
        <div
          className={`relative z-10 lg:col-span-6 flex flex-col ${
            isReversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          {/* Tier 1: Tracked Monospace Index & Metadata Eyebrow */}
          <div
            className={`flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] transition-colors duration-500 ${
              isDarkTheme ? 'text-white/75' : 'text-neutral-600'
            }`}
          >
            <span
              className={`font-semibold select-none transition-colors duration-500 ${
                isDarkTheme ? 'text-white/65' : 'text-neutral-500'
              }`}
            >
              {String(idx + 1).padStart(2, '0')}
            </span>
            <span
              className={`transition-colors duration-500 ${
                isDarkTheme ? 'text-white/45' : 'text-neutral-400'
              }`}
              aria-hidden="true"
            >
              /
            </span>
            <span
              className={`font-semibold transition-colors duration-500 ${
                isDarkTheme ? 'text-white' : 'text-neutral-900'
              }`}
            >
              {project.category}
            </span>
            <span
              className={`transition-colors duration-500 ${
                isDarkTheme ? 'text-white/45' : 'text-neutral-400'
              }`}
              aria-hidden="true"
            >
              ·
            </span>
            <span>{project.year}</span>
            {showSoloTag && (
              <>
                <span
                  className={`transition-colors duration-500 ${
                    isDarkTheme ? 'text-white/45' : 'text-neutral-400'
                  }`}
                  aria-hidden="true"
                >
                  ·
                </span>
                <span>Solo</span>
              </>
            )}
            {project.githubUrl && (
              <>
                <span
                  className={`transition-colors duration-500 ${
                    isDarkTheme ? 'text-white/45' : 'text-neutral-400'
                  }`}
                  aria-hidden="true"
                >
                  ·
                </span>
                <span
                  className={`font-semibold transition-colors duration-500 ${
                    isDarkTheme ? 'text-indigo-300' : 'text-neutral-900'
                  }`}
                >
                  Open Source
                </span>
              </>
            )}
            {isOnHold && (
              <>
                <span
                  className={`transition-colors duration-500 ${
                    isDarkTheme ? 'text-white/45' : 'text-neutral-400'
                  }`}
                  aria-hidden="true"
                >
                  ·
                </span>
                <span
                  className={`font-semibold transition-colors duration-500 ${
                    isDarkTheme ? 'text-amber-300' : 'text-amber-700'
                  }`}
                >
                  On Hold
                </span>
              </>
            )}
          </div>

          {/* Tier 2: Commanding Display Title with Primary/Descriptor Contrast */}
          <h3
            className={`mt-3 text-2xl sm:text-[28px] lg:text-[32px] font-bold tracking-tight font-display leading-[1.15] text-balance transition-colors duration-500 ${
              isDarkTheme ? 'text-white' : 'text-neutral-950'
            }`}
          >
            {renderProjectTitle(project.title)}
          </h3>

          {/* Direct Site & Repo Links beneath Title */}
          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-3 flex flex-wrap items-center gap-3.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex items-center gap-1 text-xs sm:text-[13px] font-medium border-b pb-0.5 transition-colors duration-300 ${
                    isDarkTheme
                      ? 'text-white border-white/35 hover:border-white'
                      : 'text-neutral-900 border-neutral-300 hover:border-neutral-950'
                  }`}
                >
                  <span>{getDisplayUrl(project.liveUrl)}</span>
                  <ArrowUpRight
                    className={`w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all ${
                      isDarkTheme
                        ? 'text-white/70 group-hover:text-white'
                        : 'text-neutral-500 group-hover:text-neutral-950'
                    }`}
                  />
                </a>
              )}

              {project.liveUrl && project.githubUrl && (
                <span
                  className={`h-3.5 w-px transition-colors duration-500 ${
                    isDarkTheme ? 'bg-white/20' : 'bg-neutral-200'
                  }`}
                  aria-hidden="true"
                />
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium border-b pb-0.5 transition-colors duration-300 ${
                    project.liveUrl
                      ? isDarkTheme
                        ? 'text-white/75 border-transparent hover:text-white hover:border-white'
                        : 'text-neutral-600 border-transparent hover:text-neutral-950 hover:border-neutral-950'
                      : isDarkTheme
                        ? 'text-white border-white/35 hover:border-white'
                        : 'text-neutral-900 border-neutral-300 hover:border-neutral-950'
                  }`}
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>{project.liveUrl ? 'Source' : getDisplayUrl(project.githubUrl)}</span>
                  <ArrowUpRight
                    className={`w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all ${
                      isDarkTheme
                        ? 'text-white/60 group-hover:text-white'
                        : 'text-neutral-400 group-hover:text-neutral-950'
                    }`}
                  />
                </a>
              )}
            </div>
          )}

          {/* Tier 3: Optimal-Measure Editorial Description */}
          <p
            className={`mt-4 sm:mt-5 text-sm sm:text-[15px] leading-[1.7] max-w-[54ch] transition-colors duration-500 ${
              isDarkTheme ? 'text-white/75' : 'text-neutral-600'
            }`}
          >
            {project.shortDescription}
          </p>

          {/* Tier 4: Minimal 2-Row Architectural Role & Stack Ledger (No Background) */}
          <div
            className={`mt-7 border-t text-xs transition-colors duration-500 ${
              isDarkTheme ? 'border-white/18' : 'border-neutral-900/12'
            }`}
          >
            <div className="py-3.5 grid grid-cols-[72px_1fr] sm:grid-cols-[88px_1fr] gap-4 items-baseline">
              <span
                className={`text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] transition-colors duration-500 ${
                  isDarkTheme ? 'text-white/60' : 'text-neutral-500'
                }`}
              >
                Role
              </span>
              <span
                className={`text-xs sm:text-sm font-semibold tracking-tight transition-colors duration-500 ${
                  isDarkTheme ? 'text-white' : 'text-neutral-950'
                }`}
              >
                {project.role}
              </span>
            </div>

            <div
              className={`pt-3.5 border-t grid grid-cols-[72px_1fr] sm:grid-cols-[88px_1fr] gap-4 items-baseline transition-colors duration-500 ${
                isDarkTheme ? 'border-white/15' : 'border-neutral-900/10'
              }`}
            >
              <span
                className={`text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] transition-colors duration-500 ${
                  isDarkTheme ? 'text-white/60' : 'text-neutral-500'
                }`}
              >
                Stack
              </span>
              <div
                className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-[13px] leading-relaxed transition-colors duration-500 ${
                  isDarkTheme ? 'text-white/80' : 'text-neutral-700'
                }`}
              >
                {displayTags.map((tag, tagIdx) => (
                  <React.Fragment key={tag}>
                    <span>{tag}</span>
                    {tagIdx < displayTags.length - 1 && (
                      <span
                        className={`select-none transition-colors duration-500 ${
                          isDarkTheme ? 'text-white/40' : 'text-neutral-400'
                        }`}
                        aria-hidden="true"
                      >
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="projects"
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') {
          setHoveredProjectId(null);
        }
      }}
      style={{ backgroundColor: activeTheme ? activeTheme.bg : '#FAFAFA' }}
      className={`relative w-full overflow-x-clip px-4 sm:px-8 md:px-12 lg:px-16 py-20 sm:py-28 border-t transition-[background-color,border-color,color] duration-700 ease-out ${
        isDarkTheme ? 'text-white border-transparent' : 'text-[#111111] border-neutral-200/70'
      }`}
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header & Pop-Up Category Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <h2
              className={`text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-display transition-colors duration-500 ${
                isDarkTheme ? 'text-white' : 'text-neutral-950'
              }`}
            >
              Projects.
            </h2>
            <p
              className={`mt-2.5 text-xs sm:text-sm md:text-base max-w-xl transition-colors duration-500 ${
                isDarkTheme ? 'text-white/70' : 'text-neutral-600'
              }`}
            >
              Live deployed platforms prioritized first, followed by open-source tools and selected engineering work.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-2">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count = categoryCounts[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectCategory(cat)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isSelected
                      ? isDarkTheme
                        ? 'bg-white text-neutral-950 -translate-y-1.5 scale-[1.03] shadow-[0_10px_24px_-6px_rgba(0,0,0,0.45)]'
                        : 'bg-neutral-950 text-white -translate-y-1.5 scale-[1.03] shadow-[0_10px_22px_-6px_rgba(17,17,17,0.38)]'
                      : isDarkTheme
                        ? 'bg-white/12 text-white/80 translate-y-0 scale-100 hover:-translate-y-1.5 hover:scale-[1.03] hover:bg-white/22 hover:text-white hover:shadow-[0_8px_18px_-6px_rgba(0,0,0,0.35)] active:-translate-y-0.5 active:scale-[0.98]'
                        : 'bg-[#F0EFEA]/90 text-neutral-700 translate-y-0 scale-100 hover:-translate-y-1.5 hover:scale-[1.03] hover:bg-neutral-200/90 hover:text-neutral-950 hover:shadow-[0_8px_18px_-6px_rgba(17,17,17,0.2)] active:-translate-y-0.5 active:scale-[0.98]'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] font-mono ${
                      isSelected ? 'opacity-70' : 'opacity-50'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="w-full py-20 text-center rounded-2xl bg-[#F0EFEA]/60 px-4">
            <p className="text-neutral-600 text-sm">No projects found matching the active filter.</p>
            <button
              type="button"
              onClick={() => handleSelectCategory('All')}
              className="mt-4 px-4 py-2 rounded-full bg-neutral-950 text-white text-xs font-semibold cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="space-y-12 sm:space-y-16 lg:space-y-20">
            {filteredProjects.map((project, idx) => renderProjectSpread(project, idx))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
