import { useEffect, useMemo, useState } from 'react';
import PageBanner from '../../components/website/PageBanner';
import { Container, Section, SectionIntro } from '../../components/website/ui';
import useApi from '../../hooks/useApi';
import type { ProjectsData } from '../../types/models';
import { cn, uploadUrl } from '../../utils/helpers';

type Filter = 'all' | number;

export default function Projects() {
    const { data, loading } = useApi<ProjectsData>('/projects');
    const [active, setActive] = useState<Filter>('all');
    const [displayed, setDisplayed] = useState<Filter>('all');
    const switching = active !== displayed;

    useEffect(() => {
        if (active === displayed) return;
        // Keep the outgoing projects mounted until the fade and zoom finish. A new selection
        // cancels this timer so rapid clicks always settle on the latest category.
        const timer = window.setTimeout(() => setDisplayed(active), 200);
        return () => window.clearTimeout(timer);
    }, [active, displayed]);

    const selectTab = (id: Filter) => {
        setActive(id);
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setDisplayed(id);
    };

    const projects = useMemo(() => data?.projects ?? [], [data]);
    const categories = useMemo(() => {
        const map = new Map<number, string>();
        for (const project of projects) {
            for (const category of project.categories) map.set(category.id, category.name);
        }
        return [...map];
    }, [projects]);

    const visible = displayed === 'all' ? projects : projects.filter((p) => p.categories.some((category) => category.id === displayed));
    const tabs: Array<[Filter, string]> = [['all', 'All Projects'], ...categories];

    return (
        <>
            <PageBanner title="Project" subtitle="Our Work Speaks for Itself" />

            <Section>
                <Container>
                    <SectionIntro title="What We’ve Built" text="Explore the impactful work we’ve done across industries." />

                    <div className="mt-12 mb-4 flex flex-wrap justify-center gap-1" role="tablist" aria-label="Project categories">
                        {tabs.map(([id, name]) => (
                            <button
                                key={id}
                                type="button"
                                role="tab"
                                id={`project-tab-${id}`}
                                aria-controls="project-panel"
                                aria-selected={active === id}
                                onClick={() => selectTab(id)}
                                className={cn(
                                    'cursor-pointer rounded-md px-4 py-2 text-white transition-colors',
                                    active === id ? 'bg-brand' : 'hover:text-brand',
                                )}
                            >
                                {name}
                            </button>
                        ))}
                    </div>

                    <div
                        id="project-panel"
                        className={cn(
                            'mt-4 flex origin-top flex-wrap justify-center gap-6 transition-[opacity,scale] duration-200 ease-in-out motion-reduce:scale-100 motion-reduce:transition-none',
                            switching ? 'pointer-events-none scale-95 opacity-0' : 'scale-100 opacity-100',
                        )}
                        role="tabpanel"
                        aria-labelledby={`project-tab-${displayed}`}
                        aria-busy={switching}
                    >
                        {visible.map((p) => (
                            <div key={p.id} className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-4.5rem)/4)]">
                                <div className="mb-4 text-center">
                                    <h3 className="text-xl font-medium text-white">{p.heading}</h3>
                                    {displayed === 'all' && <p className="text-sm text-white">({p.categories.map((category) => category.name).join(', ')})</p>}
                                </div>
                                <div className="group relative mx-auto mb-5 size-[300px] overflow-hidden">
                                    {/* Scroll with transform (GPU-composited) rather than object-position, which repaints every frame. */}
                                    <img
                                        src={uploadUrl(p.image)}
                                        alt={`${p.heading} website screenshot`}
                                        loading="lazy"
                                        decoding="async"
                                        className="absolute inset-x-0 top-0 h-auto min-h-full w-full object-cover object-top transition-transform duration-[4000ms] ease-in-out will-change-transform group-hover:translate-y-[calc(-100%+300px)]"
                                    />
                                </div>
                            </div>
                        ))}
                        {!loading && projects.length === 0 && <p className="text-center text-white">Projects will be added soon.</p>}
                    </div>
                </Container>
            </Section>
        </>
    );
}
