const cases = [
    {
        image: '/portfolio/work-wallet.jpg',
        kicker: 'Desktop · Web3',
        title: 'Carteira blockchain',
        summary:
            'Aplicação desktop para carteiras digitais: saldos, transações, permissões e comunicação em tempo real, com API .NET Core no centro da operação.',
        stack: ['.NET Core', 'Electron', 'MSSQL'],
    },
    {
        image: '/portfolio/work-farm.jpg',
        kicker: 'Mobile · Operação',
        title: 'Gestão de granja',
        summary:
            'Aplicativo móvel para o campo, com uso offline, dashboards operacionais e visão web de apoio à gestão da produção.',
        stack: ['React Native', 'Integrações'],
    },
    {
        image: '/portfolio/work-parking.jpg',
        kicker: 'Web · Operação',
        title: 'Gestão de estacionamento',
        summary:
            'Sistema web para reservas, controle de acesso, painéis ao vivo e alertas em múltiplos sítios.',
        stack: ['ASP.NET MVC', '.NET', 'MSSQL'],
    },
    {
        image: '/portfolio/work-nfe.jpg',
        kicker: 'Fiscal · Integração',
        title: 'Integração de nota fiscal com a SEFAZ',
        summary:
            'Emissão, consulta e acompanhamento de documentos fiscais eletrônicos junto à SEFAZ, com persistência segura e rastreio do ciclo de vida da nota.',
        stack: ['.NET', 'MSSQL'],
    },
    {
        image: '/portfolio/work-analytics.jpg',
        kicker: 'Dados · Integração',
        title: 'Integração com sistemas terceirizados',
        summary:
            'Importação e consolidação de dados de sistemas externos para geração de relatórios analíticos e de performance, com rotinas confiáveis em .NET.',
        stack: ['.NET', 'MSSQL'],
    },
    {
        image: '/portfolio/work-mvp.jpg',
        kicker: 'Produto · Startup',
        title: 'Protótipos e MVPs para startups',
        summary:
            'Desenvolvimento de plataformas e conceitos inovadores para empresas em estágio inicial — do primeiro recorte navegável à validação com usuários reais.',
        stack: ['.NET', 'Frameworks modernos'],
    },
];

export const SectionPortfolio = () => {
    return (
        <section id="work" className="section-portfolio bg-neutral-50">
            <div className="container mx-auto py-24">
                <div className="mx-auto max-w-3xl space-y-4 text-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Trabalho</p>
                    <h2 className="text-4xl font-semibold text-slate-800">
                        O que já <span className="text-primary">saiu</span> da oficina
                    </h2>
                    <p className="text-lg leading-relaxed text-slate-600">
                        Operação, integrações fiscais e de dados, e produtos em estágio inicial — o
                        tipo de entrega que a Ushijima Tech realiza.
                    </p>
                </div>

                <div className="mt-16 grid gap-8 lg:grid-cols-3">
                    {cases.map(item => (
                        <article
                            key={item.title}
                            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                            <div className="h-52 overflow-hidden bg-slate-100">
                                <img
                                    src={item.image}
                                    alt=""
                                    className="h-full w-full object-cover"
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
            </div>
        </section>
    );
};
