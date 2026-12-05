import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Search, Sparkles } from 'lucide-react';
import { GithubIcon } from '@/components/GithubIcon';
import { PROJECTS, type EnvMode, type ProjectItem } from '@/data/projects';
import { BentoCard } from '@/components/BentoCard';
import { ProjectDetailModal } from '@/components/ProjectDetailModal';
import { CommandPalette } from '@/components/CommandPalette';

const ENV_STORAGE_KEY = 'gloodbuster-hub-env';

function getInitialEnv(): EnvMode {
  try {
    const saved = window.localStorage.getItem(ENV_STORAGE_KEY);
    if (saved === 'local' || saved === 'prod') return saved;
  } catch {
    // Ignore storage access issues
  }
  return import.meta.env.DEV ? 'local' : 'prod';
}

export function App() {
  const [env, setEnv] = useState<EnvMode>(getInitialEnv);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(ENV_STORAGE_KEY, env);
    } catch {
      // Ignore storage access issues
    }
  }, [env]);

  const activeAura = hoveredProject?.glow ?? 'rgba(168, 85, 247, 0.34)';

  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-gradient-to-br from-[#161032] via-[#201549] to-[#181138] text-violet-50">
      {/* Dynamic Neon-Purple Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 transition-all duration-500"
        style={{
          background: `
            radial-gradient(760px 380px at 14% 0%, ${activeAura}, transparent 68%),
            radial-gradient(620px 320px at 88% 8%, rgba(56, 189, 248, 0.2), transparent 65%),
            radial-gradient(560px 340px at 52% 100%, rgba(236, 72, 153, 0.2), transparent 72%)
          `,
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex min-h-dvh max-w-6xl flex-col px-5 py-4 sm:px-8 sm:py-5">
        {/* Header / Launcher Top Bar */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-violet-300/15 pb-4"
        >
          <div className="flex items-center gap-3.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-purple-300 via-indigo-400 to-sky-400 font-[family-name:var(--font-display)] text-sm font-bold text-[#12092b] shadow-[0_0_24px_rgba(192,132,252,0.45)] xl:h-11 xl:w-11 xl:text-base">
              GB
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white xl:text-2xl">
                  GloodBuster
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full border border-fuchsia-300/25 bg-fuchsia-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-fuchsia-200 xl:text-[11px]">
                  <Sparkles className="h-2.5 w-2.5" />
                  HUB
                </span>
              </div>
              <p className="font-mono text-[11px] text-violet-300/80 xl:text-xs">
                PROYECTOS, PROTOTIPOS E IDEAS · {PROJECTS.length} REPOS
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="inline-flex items-center gap-2.5 rounded-xl border border-violet-300/25 bg-white/[0.07] px-3 py-2 text-xs text-violet-100 backdrop-blur-sm transition hover:border-violet-200/45 hover:bg-purple-400/20"
            >
              <Search className="h-3.5 w-3.5 text-violet-200" />
              <span className="hidden sm:inline">Buscar o lanzar…</span>
              <kbd className="rounded bg-purple-500/35 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                Ctrl K
              </kbd>
            </button>

            <div
              role="group"
              aria-label="Seleccionar entorno de enlaces"
              className="inline-flex rounded-xl border border-violet-300/20 bg-[#120b2c]/65 p-1"
            >
              <button
                type="button"
                onClick={() => setEnv('local')}
                className={[
                  'rounded-lg px-2.5 py-1 font-mono text-[10.5px] font-semibold transition',
                  env === 'local'
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-sm'
                    : 'text-violet-300 hover:text-white',
                ].join(' ')}
              >
                LOCAL
              </button>
              <button
                type="button"
                onClick={() => setEnv('prod')}
                className={[
                  'rounded-lg px-2.5 py-1 font-mono text-[10.5px] font-semibold transition',
                  env === 'prod'
                    ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-sm'
                    : 'text-violet-300 hover:text-white',
                ].join(' ')}
              >
                PROD
              </button>
            </div>
          </div>
        </motion.header>

        {/* Hero + Twin Bento Grid */}
        <main className="mt-5 flex-1">
          <section
            aria-label="Proyectos de GloodBuster"
            className="grid grid-cols-1 gap-4 md:grid-cols-12 xl:gap-5"
          >
            {PROJECTS.map((project, index) => (
              <BentoCard
                key={project.id}
                project={project}
                env={env}
                index={index}
                isFeatured={Boolean(project.featured)}
                onSelect={setSelectedProject}
                onHoverChange={setHoveredProject}
              />
            ))}
          </section>
        </main>

        {/* Compact Footer */}
        <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-violet-300/15 pt-3.5 text-xs text-violet-300/75">
          <span className="font-mono text-[11px]">
            GloodBuster Workspace · Modo {env === 'local' ? 'Desarrollo (localhost)' : 'Producción'}
          </span>

          <a
            href="https://github.com/GloodBuster"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-violet-200 transition hover:text-white"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            github.com/GloodBuster
          </a>
        </footer>
      </div>

      {/* Interactive Modals */}
      <ProjectDetailModal
        project={selectedProject}
        env={env}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={cmdOpen}
        env={env}
        onOpenChange={setCmdOpen}
        onSelectProject={setSelectedProject}
        onToggleEnv={setEnv}
      />
    </div>
  );
}
