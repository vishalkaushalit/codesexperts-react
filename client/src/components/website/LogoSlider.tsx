import { useEffect, useState, type CSSProperties } from 'react';
import type { Logo } from '../../types/models';
import { uploadUrl } from '../../utils/helpers';

const ROTATION_INTERVAL = 2400;
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const DESKTOP = '(min-width: 62rem)';

export default function LogoSlider({ items }: { items: Logo[] }) {
    // Both former marquee rows feed the same slider; show each uploaded logo once.
    const logos = items.filter((item, index) => item.image && items.findIndex((logo) => logo.image === item.image) === index);
    const signature = logos.map((logo) => `${logo.id}:${logo.image}`).join('|');

    if (!logos.length) return null;
    return <LogoRotation key={signature} logos={logos} />;
}

function LogoRotation({ logos }: { logos: Logo[] }) {
    const [round, setRound] = useState(0);
    const [hovered, setHovered] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia(REDUCED_MOTION).matches);
    const [desktop, setDesktop] = useState(() => window.matchMedia(DESKTOP).matches);
    const slotCount = Math.min(desktop ? 6 : 4, logos.length);
    const canRotate = logos.length > slotCount;
    const stopped = hovered || reducedMotion;

    useEffect(() => {
        const query = window.matchMedia(REDUCED_MOTION);
        const update = () => setReducedMotion(query.matches);
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);

    useEffect(() => {
        const query = window.matchMedia(DESKTOP);
        const update = () => {
            setDesktop(query.matches);
            setRound(0);
        };
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);

    useEffect(() => {
        if (stopped || !canRotate) return;
        const timer = window.setInterval(() => setRound((value) => value + 1), ROTATION_INTERVAL);
        return () => window.clearInterval(timer);
    }, [stopped, canRotate]);

    return (
        <div className="mt-5 sm:mt-6" role="region" aria-label="Trusted companies">
            {reducedMotion ? (
                <ul className="grid grid-cols-2 items-center gap-4 py-2 sm:grid-cols-4 lg:grid-cols-6">
                    {logos.map((logo) => (
                        <li key={logo.id} className="flex justify-center">
                            <img src={uploadUrl(logo.image)} alt={logo.heading} className="h-auto w-auto max-w-full object-contain" />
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
                </>
            )}
        </div>
    );
}
