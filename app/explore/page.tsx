import ExperienceExplorer from '@/components/ExperienceExplorer';

export default async function ExplorePage({ searchParams }: {
    searchParams: Promise<{ route?: string | string[] }>;
}) {
    const { route } = await searchParams;
    const slug = typeof route === 'string' ? route : undefined;
    return <ExperienceExplorer key={slug} slug={slug} />;
}
