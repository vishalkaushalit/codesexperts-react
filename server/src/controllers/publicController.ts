import type { Request, Response } from 'express';
import { all, collection, noId, one } from '../config/db.ts';
import type { MetaTag, Setting } from '../types.ts';

export async function home(_req: Request, res: Response) {
    const [testimonials, leftMarquee, rightMarquee] = await Promise.all([
        all('testimonial'),
        all('logoSlider', { direction: 'left' }, { id: -1 }),
        all('logoSlider', { direction: 'right' }, { id: -1 }),
    ]);
    res.json({ testimonials, leftMarquee, rightMarquee });
}

export async function about(_req: Request, res: Response) {
    const [testimonials, services] = await Promise.all([
        all('testimonial'),
        all('services', {}, { id: -1 }),
    ]);
    res.json({ testimonials, services });
}

export async function services(_req: Request, res: Response) {
    res.json({ services: await all('services') });
}

export async function webDevelopment(_req: Request, res: Response) {
    const [webServices, webTechnologies] = await Promise.all([all('webServices'), all('webTechnology')]);
    res.json({ webServices, webTechnologies });
}

export async function projects(_req: Request, res: Response) {
    // Inner join: projects whose category no longer exists are left out.
    const rows = await (await collection('projects'))
        .aggregate([
            { $sort: { id: -1 } },
            { $lookup: { from: 'project_category', localField: 'category', foreignField: 'id', as: 'cat' } },
            { $unwind: '$cat' },
            { $set: { category_name: '$cat.category_name', category_id: '$cat.id' } },
            { $project: { ...noId, cat: 0 } },
        ])
        .toArray();
    res.json({ projects: rows });
}

export async function blog(_req: Request, res: Response) {
    res.json({ blog: await all('blog') });
}

export async function privacyPolicy(_req: Request, res: Response) {
    res.json({ policy: await one('policy', { id: 1 }) });
}

/** Footer social links from Admin > Settings. */
export async function site(_req: Request, res: Response) {
    const s = await one<Setting>('setting', { id: 1 }, { facebook: 1, instagram: 1 });
    res.json({
        social: {
            facebook: s?.facebook && s.facebook !== 'N/A' ? s.facebook : '#',
            instagram: s?.instagram || '#',
        },
    });
}

export async function metaForPath(path: unknown): Promise<MetaTag | null> {
    const clean = '/' + String(path ?? '/').replace(/^\/+|\/+$/g, '');
    try {
        return await one<MetaTag>(
            'meta_tags',
            { page_path: clean, is_active: true },
            { meta_title: 1, meta_description: 1, meta_keywords: 1, robots: 1, canonical_url: 1 },
        );
    } catch {
        return null;
    }
}

export async function meta(req: Request, res: Response) {
    res.json({ meta: await metaForPath(req.query.path) });
}
