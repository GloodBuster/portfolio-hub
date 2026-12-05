import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { GithubIcon } from './GithubIcon';
import {
  getActiveUrl,
  isProjectLaunchable,
  STATUS_CONFIG,
  type EnvMode,
  type ProjectItem,
} from '@/data/projects';
import { ProjectArtwork } from './ProjectArtwork';

interface BentoCardProps {
  project: ProjectItem;
  env: EnvMode;
  index: number;
  isFeatured?: boolean;
  onSelect: (project: ProjectItem) => void;
  onHoverChange?: (project: ProjectItem | null) => void;
}

export function BentoCard({
  project,
  env,
  index,
  isFeatured = false,
  onSelect,
  onHoverChange,
}: BentoCardProps) {
  const [pointer, setPointer] = useState({ x: 50, y: 50, active: false });

  const statusMeta = STATUS_CONFIG[project.status];
  const activeUrl = getActiveUrl(project, env);
  const launchable = isProjectLaunchable(project, env);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setPointer((prev) => ({ ...prev, active: false }));
    onHoverChange?.(null);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.42,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => onHoverChange?.(project)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      style={{
        boxShadow: pointer.active
          ? `0 20px 44px -14px ${project.glow}, 0 0 0 1px ${project.accent}`
          : '0 12px 32px -16px rgba(8, 4, 28, 0.7)',
        borderColor: pointer.active ? project.accent : 'rgba(216, 180, 254, 0.22)',
      }}
      className={[
        'group relative cursor-pointer overflow-hidden rounded-2xl border transition-[border-color,box-shadow] duration-200',
        'bg-gradient-to-br from-[#34246c]/75 via-[#261955]/85 to-[#1e1446]/92 backdrop-blur-md',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400',
        isFeatured
          ? 'md:col-span-12 grid grid-cols-1 md:grid-cols-[1.15fr_0.95fr]'
          : 'md:col-span-6 flex flex-col',
      ].join(' ')}
    >
      {/* Subtle pointer-following spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${pointer.x}% ${pointer.y}%, ${project.glow}, transparent 68%)`,
        }}
      />

      {/* Visual Artwork Banner */}
      <div
        className={[
          'relative flex items-center justify-center overflow-hidden p-3 sm:p-4',
          isFeatured
            ? 'order-first md:order-last min-h-[165px] md:min-h-[205px]'
            : 'h-32 sm:h-36',
        ].join(' ')}
        style={{ background: project.bannerGradient }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a113c]/40 via-transparent to-white/10"
        />
        <div className="relative z-10 flex w-full max-w-[290px] items-center justify-center transition-transform duration-300 group-hover:scale-[1.04] xl:max-w-[330px]">
          <ProjectArtwork artwork={project.artwork} size={isFeatured ? 'hero' : 'card'} />
        </div>
      </div>

      {/* Card Body */}
      <div className="relative z-10 flex flex-1 flex-col justify-between gap-3.5 p-4 sm:p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#120b2c]/65 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-violet-50 xl:text-xs">
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: statusMeta.dotColor,
                  boxShadow: `0 0 10px ${statusMeta.dotColor}`,
                }}
              />
              {project.statusLabel}
            </span>
            <span className="font-mono text-[11px] text-violet-300/80 xl:text-xs">
              {project.order} · {project.category}
            </span>
          </div>

          <h2
            className={[
              'mt-2.5 font-[family-name:var(--font-display)] font-bold tracking-tight text-white',
              isFeatured
                ? 'text-2xl xl:text-[28px]'
                : 'text-xl xl:text-2xl',
            ].join(' ')}
          >
            {project.name}
          </h2>

          <p className="mt-1 text-sm leading-relaxed text-violet-200/85 xl:text-[15px]">
            {project.tagline}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-violet-200/10 bg-white/[0.07] px-2.5 py-0.5 font-mono text-[10.5px] text-violet-100/90 xl:text-[11px]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Card Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-violet-300/15 pt-3">
          <span className="truncate font-mono text-[11px] text-violet-300/75 xl:text-xs">
            {activeUrl ?? (env === 'prod' ? 'Deploy pendiente' : 'Sin puerto local')}
          </span>

          <div className="flex items-center gap-2">
            {project.urls.repo && (
              <a
                href={project.urls.repo}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Abrir repositorio de ${project.name} en GitHub`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-violet-300/20 bg-white/[0.06] text-violet-100 transition hover:border-violet-200/45 hover:bg-white/15 xl:h-9 xl:w-9"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            )}

            {launchable && activeUrl ? (
              <a
                href={activeUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                style={{ backgroundColor: project.accent }}
                className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-[family-name:var(--font-display)] text-xs font-bold text-[#100826] transition hover:brightness-110 xl:px-4 xl:py-2 xl:text-[13px]"
              >
                Abrir App
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span
                style={{ backgroundColor: project.accent }}
                className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-[family-name:var(--font-display)] text-xs font-bold text-[#100826] transition group-hover:brightness-110 xl:px-4 xl:py-2 xl:text-[13px]"
              >
                <FileText className="h-3.5 w-3.5" />
                Ver Ficha
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
