import { useEffect, useState, type CSSProperties } from 'react';
import { Pause, Play } from 'lucide-react';
import type { Logo } from '../../types/models';
import { uploadUrl } from '../../utils/helpers';

const ROTATION_INTERVAL = 2400;
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

export default function LogoSlider({ items }: { items: Logo[] }) {
    // Both former marquee rows feed the same slider; show each uploaded logo once.
    const logos = items.filter((item, index) => item.image && items.findIndex((logo) => logo.image === item.image) === index);
    const signature = logos.map((logo) => `${logo.id}:${logo.image}`).join('|');

    if (!logos.length) return null;
    return <LogoRotation key={signature} logos={logos} />;
}

function LogoRotation({ logos }: { logos: Logo[] }) {
    const [round, setRound] = useState(0);
    const [paused, setPaused] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia(REDUCED_MOTION).matches);
    const slotCount = Math.min(4, logos.length);
    const canRotate = logos.length > slotCount;
    const stopped = paused || hovered || reducedMotion;

    useEffect(() => {
        const query = window.matchMedia(REDUCED_MOTION);
        const update = () => setReducedMotion(query.matches);
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);

    useEffect(() => {
        if (stopped || !canRotate) return;
        const timer = window.setInterval(() => setRound((value) => value + 1), ROTATION_INTERVAL);
        return () => window.clearInterval(timer);
    }, [stopped, canRotate]);

    return (
        <div className="mt-10 border-y border-white/10 py-5" role="region" aria-label="Trusted companies">
            {reducedMotion ? (
                <ul className="grid grid-cols-2 items-center gap-8 py-4 sm:grid-cols-4">
                    {logos.map((logo) => (
                        <li key={logo.id} className="flex justify-center">
                            <img src={uploadUrl(logo.image)} alt={logo.heading} className="h-10 w-full max-w-40 object-contain" />
                        </li>
                    ))}
                </ul>
            ) : (
                <>
                    <ul className="sr-only">
                        {logos.map((logo) => <li key={logo.id}>{logo.heading}</li>)}
                    </ul>
                    <div
                        className="logo-slider-grid"
                        style={{
                            '--logo-columns': slotCount,
                            '--logo-mobile-columns': Math.min(2, slotCount),
                            animationPlayState: stopped ? 'paused' : 'running',
                        } as CSSProperties}
                        onMouseEnter={() => setHovered(true)}
                        onMouseLeave={() => setHovered(false)}
                        aria-hidden="true"
                    >
                        {Array.from({ length: slotCount }, (_, slot) => {
                            const group = logos.filter((_, index) => index % slotCount === slot);
                            const current = round % group.length;
                            const previous = (round - 1 + group.length) % group.length;
                            const transitioning = round > 0 && group.length > 1;

                            return (
                                <div key={slot} className="logo-slider-slot" style={{ '--logo-delay': `${slot * 140}ms` } as CSSProperties}>
                                    <div key={round} className="logo-slider-frame">
                                        {/* Mount every image up front so later rotations use already loaded assets. */}
                                        {group.map((logo, index) => (
                                            <img
                                                key={logo.id}
                                                src={uploadUrl(logo.image)}
                                                alt=""
                                                className={`logo-slider-image ${index === current
                                                    ? transitioning ? 'logo-slider-in' : ''
                                                    : transitioning && index === previous ? 'logo-slider-out' : 'invisible'}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    {canRotate && (
                        <div className="mt-2 flex justify-end">
                            <button
                                type="button"
                                onClick={() => setPaused((value) => !value)}
                                className="inline-flex min-h-10 items-center gap-2 rounded px-3 text-sm text-white/70 transition-colors hover:text-white"
                                aria-label={paused ? 'Resume logo animation' : 'Pause logo animation'}
                            >
                                {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
                                {paused ? 'Resume' : 'Pause'}
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
