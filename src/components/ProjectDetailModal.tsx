import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Compass, X } from 'lucide-react';
import { GithubIcon } from './GithubIcon';
import {
  getActiveUrl,
  isProjectLaunchable,
  STATUS_CONFIG,
  type EnvMode,
  type ProjectItem,
} from '@/data/projects';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  env: EnvMode;
  onClose: () => void;
}

export function ProjectDetailModal({ project, env, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f0826]/75 p-4 backdrop-blur-md"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              borderColor: project.accent,
              boxShadow: `0 28px 70px -16px ${project.glow}`,
            }}
            className="relative max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border bg-gradient-to-br from-[#281b5c] via-[#1e1446] to-[#170f38] text-violet-50"
          >
            {/* Banner Header */}
            <div
              className="relative flex items-center justify-center px-6 py-5"
              style={{ background: project.bannerGradient }}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar ficha del proyecto"
                className="absolute top-3.5 right-3.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-[#120a2c]/65 text-white backdrop-blur-sm transition hover:bg-[#120a2c]/90"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="w-full max-w-[260px]">
                <ProjectArtwork artwork={project.artwork} size="modal" />
              </div>
            </div>

            {/* Body */}
            <div className="space-y-5 p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#120b2c]/70 px-2.5 py-1 font-mono text-[11px] font-semibold">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: STATUS_CONFIG[project.status].dotColor }}
                    />
                    {project.statusLabel}
                  </span>
                  <span className="font-mono text-xs text-violet-300/80">
                    {project.order} · {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-violet-300/65">
                    {project.ideaDocPath}
                  </span>
                </div>

                <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white">
                  {project.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-violet-200/90">
                  {project.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-violet-200/15 bg-white/[0.08] px-2.5 py-0.5 font-mono text-[11px] text-violet-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Highlights & Next Steps */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-violet-300/15 bg-white/[0.04] p-4">
                  <h3 className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                    <CheckCircle2 className="h-3.5 w-3.5" style={{ color: project.accent }} />
                    Qué hace / Highlights
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-violet-100/90">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span style={{ color: project.accent }}>•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-violet-300/15 bg-white/[0.04] p-4">
                  <h3 className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                    <Compass className="h-3.5 w-3.5" style={{ color: project.accent }} />
                    Próximos pasos
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-violet-100/90">
                    {project.nextSteps.map((step) => (
                      <li key={step} className="flex gap-2">
                        <span className="text-fuchsia-300">→</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-violet-300/15 pt-4">
                <div className="font-mono text-xs text-violet-300/80">
                  {env === 'local'
                    ? `Local: ${project.urls.local ?? 'sin configurar'}`
                    : `Producción: ${project.urls.prod ?? 'próximo despliegue'}`}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {project.urls.repo && (
                    <a
                      href={project.urls.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-violet-300/25 bg-white/[0.07] px-3.5 py-2 text-xs font-semibold text-violet-50 transition hover:bg-white/15"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      Ver en GitHub
                    </a>
                  )}

                  {isProjectLaunchable(project, env) && getActiveUrl(project, env) ? (
                    <a
                      href={getActiveUrl(project, env)}
                      target="_blank"
                      rel="noreferrer"
                      style={{ backgroundColor: project.accent }}
                      className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 font-[family-name:var(--font-display)] text-xs font-bold text-[#100826] transition hover:brightness-110"
                    >
                      Abrir App
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="rounded-lg border border-fuchsia-300/25 bg-fuchsia-500/15 px-3 py-2 font-mono text-[11px] text-fuchsia-200">
                      {project.status === 'idea'
                        ? 'En backlog · lista para iniciar'
                        : 'Cambia a LOCAL para abrir prototipo'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
