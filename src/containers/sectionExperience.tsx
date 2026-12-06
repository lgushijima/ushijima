import {useState} from 'react';
import {ChevronDown} from 'lucide-react';

type Role = {
    role: string;
    start: string;
    end: string;
    name: string;
    desc: string[];
    badge?: string;
};

const featured: Role[] = [
    {
        role: 'Senior Software Engineer',
        start: 'Jun 2026',
        end: 'Present',
        name: 'VetnCare — Remote',
        desc: [
            'Senior engineer on a remote product team building software for veterinary care.',
        ],
    },
    {
        role: 'Senior Frontend Developer',
        start: 'Jun 2025',
        end: 'May 2026',
        name: 'Muzit — Remote',
        desc: ['Frontend development on a remote product team.'],
    },
    {
        role: 'Full-Stack Engineer',
        start: 'Sep 2019',
        end: 'Dec 2025',
        name: 'Blockcerts — Victoria, BC, Canada',
        desc: [
            'Built a distributed wallet in Electron, Web3, and Ethers.js for wallets, transactions, NFTs, and balances.',
            'Added internal messaging and video meetings with Twilio and Jitsi; dashboards with Highcharts.',
            'Worked with design, product, and a team split across India, Canada, the US, and Europe.',
        ],
    },
    {
        role: 'Full-Stack Developer',
        start: 'Mar 2019',
        end: 'Sep 2019',
        name: 'SEGFY — Curitiba, PR, Brazil',
        desc: [
            'Shipped a SaaS insurance platform with Vue.js on the front end and .NET Core APIs.',
            'Integrated third-party services and sat with UI/UX to extend what brokers could do in the product.',
        ],
    },
    {
        role: 'Full-Stack Developer',
        start: 'Nov 2015',
        end: 'Mar 2019',
        name: 'Racco Cosméticos — Curitiba, PR, Brazil',
        desc: [
            'Led a refactor of the client back-office toward maintainable, responsive, cross-browser code.',
            'Owned ERP satellite systems: payment gateways, document management, and B2B/B2C web apps.',
            'Built e-commerce and a multilevel marketing platform for international expansion — including requirements and effort estimates.',
        ],
    },
    {
        role: 'Full-Stack Developer',
        start: 'Mar 2013',
        end: 'Nov 2015',
        name: 'WFR Sistemas — Curitiba, PR, Brazil',
        desc: [
            'Built tools, UI plugins, and coding patterns that sped up web delivery.',
            'Shipped after-sales software for machinery dealers, a solar-equipment monitoring app, and a WPF construction management system.',
        ],
    },
];

const earlier: Role[] = [
    {
        role: 'Full-Stack Developer',
        start: 'Aug 2009',
        end: 'Dec 2011',
        name: 'Racco Cosméticos — Curitiba, PR, Brazil',
        desc: [
            'Migrated desktop sales tools to ASP.NET MVC, opening a new online sales channel.',
            'Moved B2B software distribution from physical media to web services.',
            'Built a document management system and MS SQL reporting for the business.',
        ],
    },
    {
        role: 'ASP.NET Developer',
        start: 'Aug 2009',
        end: 'Aug 2011',
        name: 'E-Sat — Curitiba, PR, Brazil',
        desc: [
            'Outsourced to Racco Cosméticos, building ASP.NET solutions and maintaining VB.NET desktop apps.',
        ],
    },
    {
        role: 'ASP.NET Developer',
        start: 'Oct 2007',
        end: 'Aug 2008',
        name: 'Medalhão Persa — Curitiba, PR, Brazil',
        desc: ['Supported and maintained a C# ASP.NET e-commerce platform.'],
    },
];

const inno: Role = {
    role: 'Co-founder',
    start: 'Jan 2012',
    end: '2024',
    name: 'Inno Tech — Curitiba, PR, Brazil',
    badge: 'Alongside full-time roles',
    desc: [
        'Ran a small studio in parallel with employment: UI plugins, coding patterns, and internal tools.',
        'Shipped an after-sales system for machinery dealers and a construction management product in WPF.',
    ],
};

function RoleBlock({item}: {item: Role}) {
    return (
        <div>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-xl font-semibold text-slate-800">{item.role}</h3>
                <p className="shrink-0 text-sm font-medium text-slate-500">
                    {item.start} – {item.end}
                </p>
            </div>
            <p className="mt-1 text-base text-slate-700">
                {item.name}
                {item.badge ? (
                    <span className="ml-2 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium uppercase tracking-wide text-primary">
                        {item.badge}
                    </span>
                ) : null}
            </p>
            <ul className="mt-3 space-y-2">
                {item.desc.map(line => (
                    <li key={line} className="text-slate-600">
                        {line}
                    </li>
                ))}
            </ul>
        </div>
    );
}

function Timeline({items}: {items: Role[]}) {
    return (
        <ol className="space-y-0">
            {items.map((item, index) => (
                <li key={`${item.name}-${item.start}`} className="flex gap-5">
                    <div className="flex w-4 shrink-0 flex-col items-center">
                        <span className="mt-2 h-3 w-3 rounded-full bg-primary" />
                        {index < items.length - 1 ? (
                            <span className="mt-1 w-px flex-1 bg-primary/25" />
                        ) : null}
                    </div>
                    <div className="min-w-0 flex-1 pb-10">
                        <RoleBlock item={item} />
                    </div>
                </li>
            ))}
        </ol>
    );
}

export const SectionExperience = () => {
    const [showEarlier, setShowEarlier] = useState(false);

    return (
        <section id="experience" className="section-experience">
            <div className="container mx-auto py-24">
                <div className="mx-auto max-w-3xl space-y-4 text-center">
                    <h2 className="text-4xl font-semibold text-slate-800">
                        Experience <span className="text-primary">timeline</span>
                    </h2>
                    <p className="text-lg leading-relaxed text-slate-600">
                        Operations software in Brazilian industry, then a remote fintech wallet with a
                        team across four continents. Inno Tech ran as a studio alongside employment.
                    </p>
                </div>

                <div className="mx-auto mt-16 max-w-3xl">
                    <Timeline items={featured} />

                    <div className="mb-10 rounded-xl border border-slate-200 bg-neutral-50 p-6">
                        <RoleBlock item={inno} />
                    </div>

                    {showEarlier ? <Timeline items={earlier} /> : null}

                    <button
                        type="button"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                        onClick={() => setShowEarlier(value => !value)}
                        aria-expanded={showEarlier}>
                        <ChevronDown
                            className={`h-4 w-4 transition-transform ${showEarlier ? 'rotate-180' : ''}`}
                        />
                        {showEarlier ? 'Hide earlier roles' : 'Show earlier roles (2007–2011)'}
                    </button>
                </div>
            </div>
        </section>
    );
};
