import {ArrowUpRight} from 'lucide-react';

const cases = [
    {
        image: '/portfolio/projeto-bw-thumb.png',
        kicker: 'Desktop · Web3',
        title: 'Blockchain wallet',
        summary:
            'Electron desktop wallet for NFTs, transactions, and balances, with live chat, payments, and role-based access on a .NET Core API.',
        stack: ['.NET Core', 'C#', 'Electron', 'Ethers.js', 'SignalR', 'MSSQL'],
    },
    {
        image: '/portfolio/projeto-cg-thumb.png',
        kicker: 'Mobile',
        title: 'Poultry farm management',
        summary:
            'Offline-first React Native app for farm operations — dashboards, import/export, local storage, and a companion web view.',
        stack: ['React Native', 'Redux', 'React Query', 'Tailwind'],
    },
    {
        image: '/portfolio/projeto-bp-thumb.png',
        kicker: 'Web · Operations',
        title: 'Parking management',
        summary:
            'ASP.NET MVC SPA for reservations, access control, live dashboards, and email alerts across sites.',
        stack: ['ASP.NET MVC', 'C#', 'MSSQL', 'SignalR', 'Highcharts'],
    },
];

const alsoShipped = [
    'Abrigo Deus Cristo e Caridade',
    'InnoCheff restaurant orders',
    'CityComputer site & admin',
    'Inno Tech website',
    'WFR Sistemas site & admin',
    'Racco Cosméticos site & admin',
    'Medlux site & support tickets',
];

export const SectionPortfolio = () => {
    return (
        <section id="work" className="section-portfolio bg-neutral-50">
            <div className="container mx-auto py-24">
                <div className="mx-auto max-w-3xl space-y-4 text-center">
                    <h2 className="text-4xl font-semibold text-slate-800">
                        Selected <span className="text-primary">work</span>
                    </h2>
                    <p className="text-lg leading-relaxed text-slate-600">
                        A few products that show the range — desktop, mobile, and operations web.
                        Dozens of other sites and internal tools sit behind these.
                    </p>
                </div>

                <div className="mt-16 grid gap-8 lg:grid-cols-3">
                    {cases.map(item => (
                        <article
                            key={item.title}
                            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                            <div className="flex h-52 items-center justify-center bg-slate-100 p-6">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="max-h-full max-w-full object-contain"
                                />
                            </div>
                            <div className="space-y-3 p-6">
                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                                    {item.kicker}
                                </p>
                                <h3 className="text-xl font-semibold text-slate-800">{item.title}</h3>
                                <p className="leading-relaxed text-slate-600">{item.summary}</p>
                                <div className="flex flex-wrap gap-2 pt-1">
                                    {item.stack.map(tech => (
                                        <span key={tech} className="skill-chip skill-chip-sm">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-16 rounded-xl border border-slate-200 bg-white p-8">
                    <h3 className="text-lg font-semibold text-slate-800">Also shipped</h3>
                    <p className="mt-1 text-slate-600">
                        Websites and admin panels in ASP.NET MVC, C#, MSSQL, and Bootstrap.
                    </p>
                    <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                        {alsoShipped.map(name => (
                            <li key={name} className="text-slate-700">
                                {name}
                            </li>
                        ))}
                    </ul>
                    <p className="mt-8 text-slate-600">
                        UI kits and plugins:{' '}
                        <a
                            href="https://codecanyon.net/user/lgushijima"
                            target="_blank"
                            rel="noreferrer"
                            className="font-semibold text-primary hover:underline">
                            Codecanyon profile
                        </a>
                    </p>
                </div>

                <a
                    href="https://tools.ushijima.com.br/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 flex flex-col gap-3 rounded-xl border border-primary/25 bg-white p-8 shadow-sm transition hover:border-primary sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                            Live side project
                        </p>
                        <h3 className="mt-2 text-lg font-semibold text-slate-800">Ushijima Tools</h3>
                        <p className="mt-1 max-w-2xl text-slate-600">
                            A small personal toolkit I keep online: weather for Brazilian cities, Série A
                            football, and public social video downloads.
                        </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-primary">
                        tools.ushijima.com.br
                        <ArrowUpRight className="h-4 w-4" />
                    </span>
                </a>
            </div>
        </section>
    );
};
