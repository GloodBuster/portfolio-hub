import { useEffect } from 'react';
import { Command } from 'cmdk';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, FileText, Globe, Laptop, Search } from 'lucide-react';
import { GithubIcon } from './GithubIcon';
import {
  getActiveUrl,
  isProjectLaunchable,
  PROJECTS,
  type EnvMode,
  type ProjectItem,
} from '@/data/projects';

interface CommandPaletteProps {
  open: boolean;
  env: EnvMode;
  onOpenChange: (open: boolean) => void;
  onSelectProject: (project: ProjectItem) => void;
  onToggleEnv: (env: EnvMode) => void;
}

export function CommandPalette({
  open,
  env,
  onOpenChange,
  onSelectProject,
  onToggleEnv,
}: CommandPaletteProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={() => onOpenChange(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#0f0826]/75 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-violet-300/35 bg-gradient-to-b from-[#291b5e] to-[#1a113d] shadow-[0_24px_70px_rgba(8,4,28,0.75)]"
          >
            <Command label="Paleta rápida de GloodBuster" className="text-violet-50">
              <div className="flex items-center gap-2.5 border-b border-violet-300/20 px-4 py-3">
                <Search className="h-4 w-4 text-violet-300" />
                <Command.Input
                  autoFocus
                  placeholder="Buscar proyecto, abrir app o cambiar entorno..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-violet-300/65 focus:outline-none"
                />
                <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-violet-200">
                  ESC
                </kbd>
              </div>

              <Command.List className="max-h-80 overflow-y-auto p-2">
                <Command.Empty className="py-8 text-center text-xs text-violet-300/75">
                  No se encontraron resultados.
                </Command.Empty>

                <Command.Group
                  heading="Proyectos"
                  className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10.5px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-violet-300/70"
                >
                  {PROJECTS.map((project) => {
                    const launchable = isProjectLaunchable(project, env);
                    const url = getActiveUrl(project, env);
                    return (
                      <Command.Item
                        key={project.id}
                        value={`${project.name} ${project.category} ${project.tags.join(' ')}`}
                        onSelect={() => {
                          onOpenChange(false);
                          onSelectProject(project);
                        }}
                        className="flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm text-violet-100 aria-selected:bg-white/12 aria-selected:text-white"
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{
                              backgroundColor: project.accent,
                              boxShadow: `0 0 10px ${project.accent}`,
                            }}
                          />
                          <div>
                            <div className="font-medium">{project.name}</div>
                            <div className="text-[11px] text-violet-300/80">
                              {project.statusLabel} · {project.category}
                            </div>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-violet-300">
                          {launchable && url ? (
                            <>
                              Ficha / App <ArrowUpRight className="h-3.5 w-3.5" />
                            </>
                          ) : (
                            <>
                              Ficha <FileText className="h-3.5 w-3.5" />
                            </>
                          )}
                        </span>
                      </Command.Item>
                    );
                  })}
                </Command.Group>

                <Command.Group
                  heading="Acciones rápidas"
                  className="mt-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10.5px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-violet-300/70"
                >
                  <Command.Item
                    value="cambiar entorno local desarrollo"
                    onSelect={() => {
                      onToggleEnv('local');
                      onOpenChange(false);
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-xs text-violet-100 aria-selected:bg-white/12"
                  >
                    <span className="flex items-center gap-2">
                      <Laptop className="h-3.5 w-3.5 text-sky-300" />
                      Usar enlaces Local (localhost)
                    </span>
                    {env === 'local' && (
                      <span className="font-mono text-[10px] text-sky-300">ACTIVO</span>
                    )}
                  </Command.Item>

                  <Command.Item
                    value="cambiar entorno produccion publico"
                    onSelect={() => {
                      onToggleEnv('prod');
                      onOpenChange(false);
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-xs text-violet-100 aria-selected:bg-white/12"
                  >
                    <span className="flex items-center gap-2">
                      <Globe className="h-3.5 w-3.5 text-fuchsia-300" />
                      Usar enlaces Producción
                    </span>
                    {env === 'prod' && (
                      <span className="font-mono text-[10px] text-fuchsia-300">ACTIVO</span>
                    )}
                  </Command.Item>

                  <Command.Item
                    value="abrir github perfil gloodbuster"
                    onSelect={() => {
                      window.open('https://github.com/GloodBuster', '_blank', 'noopener,noreferrer');
                      onOpenChange(false);
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-xs text-violet-100 aria-selected:bg-white/12"
                  >
                    <span className="flex items-center gap-2">
                      <GithubIcon className="h-3.5 w-3.5 text-violet-200" />
                      Abrir perfil GitHub (@GloodBuster)
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-violet-300" />
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
