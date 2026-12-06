const groups = [
    {
        title: 'Backend',
        items: ['C#', '.NET', 'ASP.NET', 'REST APIs', 'MS SQL'],
    },
    {
        title: 'Frontend',
        items: ['React', 'TypeScript', 'Tailwind', 'React Query', 'Vue.js'],
    },
    {
        title: 'Apps',
        items: ['Electron', 'React Native', 'SignalR', 'Ethers.js'],
    },
];

export const SectionSkills = () => {
    return (
        <section id="skills" className="section-skills bg-neutral-50">
            <div className="container mx-auto py-24">
                <div className="mx-auto max-w-3xl space-y-4 text-center">
                    <h2 className="text-4xl font-semibold text-slate-800">
                        Skills I <span className="text-primary">use</span>
                    </h2>
                    <p className="text-lg leading-relaxed text-slate-600">
                        Strongest when the work is full-stack: SQL and APIs on one side, a UI that
                        non-engineers can use on the other.
                    </p>
                </div>

                <div className="mt-16 grid gap-10 md:grid-cols-3">
                    {groups.map(group => (
                        <div key={group.title}>
                            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                                {group.title}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {group.items.map(item => (
                                    <span key={item} className="skill-chip">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <p className="mt-12 text-center text-sm text-slate-500">
                    Also used in production: Bootstrap, MediatR, OpenAPI/Swagger, Redux, Zod.{' '}
                    <a
                        href="https://www.hackerrank.com/lgu85"
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-primary hover:underline">
                        HackerRank
                    </a>
                </p>
            </div>
        </section>
    );
};
