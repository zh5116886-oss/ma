import {useEffect, useState} from 'react';
import {Play, X, Maximize2} from 'lucide-react';
import type {Language, ProjectCategory, ProjectItem, SiteConfig} from '../types/site';
import type {UiTranslations} from '../data/translations';

interface ProjectsSectionProps {
  config: SiteConfig;
  lang: Language;
  t: UiTranslations;
}

type FilterKey = 'all' | ProjectCategory;

export function ProjectsSection({config, lang, t}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedMedia, setFailedMedia] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const filterTabs: Array<{key: FilterKey; label: string}> = [
    {key: 'all', label: t.projects.filterAll},
    {key: 'bathroom', label: t.projects.filterBathroom},
    {key: 'marble', label: t.projects.filterMarble},
    {key: 'stone', label: t.projects.filterStone},
    {key: 'flooring', label: t.projects.filterFlooring},
  ];

  const visibleProjects =
    filter === 'all'
      ? config.projects
      : config.projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="bg-[#0B0B0C] text-white py-16 sm:py-24 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#D4AF63]">
              {t.projects.kicker}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
              style={{textWrap: 'balance'}}
            >
              {t.projects.title}
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed">
              {t.projects.subtitle}
            </p>
          </div>

          {/* Interactive category filter segmented bar */}
          <div
            role="tablist"
            aria-label="Project categories"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#151517] border border-neutral-800 rounded-sm self-start lg:self-auto"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={filter === tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.key
                    ? 'bg-[#B89146] text-black font-semibold'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <div className="py-16 text-center border border-neutral-800 rounded-sm bg-[#151517] text-neutral-400 text-sm">
            {t.projects.emptyState}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project, index) => {
              const isFeatured = index === 0 && filter === 'all' && visibleProjects.length >= 4;
              const isBroken = Boolean(failedMedia[project.id]);

              return (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className={`group relative rounded-sm overflow-hidden border border-neutral-800 bg-[#151517] cursor-pointer transition-colors hover:border-[#B89146] ${
                    isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-neutral-900 ${
                      isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    {!isBroken && project.mediaUrl ? (
                      project.mediaType === 'video' ? (
                        <>
                          <video
                            src={project.mediaUrl}
                            muted
                            playsInline
                            preload="metadata"
                            onError={() =>
                              setFailedMedia((prev) => ({...prev, [project.id]: true}))
                            }
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                            <span className="w-12 h-12 rounded-full bg-[#B89146] text-black flex items-center justify-center shadow-lg">
                              <Play className="w-5 h-5 fill-current ms-0.5" />
                            </span>
                          </div>
                        </>
                      ) : (
                        <img
                          src={project.mediaUrl}
                          alt={project.title[lang]}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedMedia((prev) => ({...prev, [project.id]: true}))
                          }
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      )
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center bg-gradient-to-br from-[#1B1B1E] to-[#0B0B0C]">
                        <span className="font-display text-xl text-[#D4AF63]">
                          {project.title[lang]}
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                    <div className="absolute top-3 end-3 opacity-80 group-hover:opacity-100 transition-opacity">
                      <span className="w-8 h-8 rounded-sm bg-black/70 border border-white/15 text-white flex items-center justify-center">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <div className="flex items-center gap-2 text-[11px] text-[#D4AF63] font-medium mb-1">
                        <span>{project.locationLabel[lang]}</span>
                        {project.mediaType === 'video' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{t.projects.videoBadge}</span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                        {project.title[lang]}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-neutral-300 line-clamp-2 max-w-xl">
                        {project.caption[lang]}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title[lang]}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#111113] border border-neutral-800 rounded-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-neutral-800">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                  {selectedProject.title[lang]}
                </h3>
                <p className="text-xs text-[#D4AF63] mt-0.5">
                  {selectedProject.locationLabel[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={t.actions.close}
                className="w-10 h-10 rounded-sm border border-neutral-700 text-neutral-200 hover:text-white hover:border-[#B89146] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-black flex items-center justify-center max-h-[70vh] overflow-hidden">
              {selectedProject.mediaType === 'video' ? (
                <video
                  src={selectedProject.mediaUrl}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[70vh] object-contain"
                />
              ) : (
                <img
                  src={selectedProject.mediaUrl}
                  alt={selectedProject.title[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[70vh] object-contain"
                />
              )}
            </div>

            <div className="px-5 py-4 border-t border-neutral-800 text-sm text-neutral-300">
              {selectedProject.caption[lang]}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
