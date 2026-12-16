const services = [
    {
        index: '01',
        title: 'Sistemas de operação',
        body: 'Back-office, ERP satélite, estoque, documentos, o que o time usa toda segunda-feira — não o que aparece só no pitch.',
    },
    {
        index: '02',
        title: 'APIs e integrações',
        body: 'Pagamentos, gateways, arquivos fiscais, B2B. O sistema conversa com o resto da empresa sem planilha no meio.',
    },
    {
        index: '03',
        title: 'Produto no browser',
        body: 'SPA em React com a API em .NET. Tela que o operador entende e o financeiro fecha. Design entra no mesmo ciclo, não depois.',
    },
    {
        index: '04',
        title: 'Resgate e modernização',
        body: 'Código legado que ainda fatura. Refatoramos o que trava, sem reescrever o mundo nem inventar um segundo sistema paralelo.',
    },
];

export const SectionServices = () => {
    return (
        <section id="services" className="section-skills bg-neutral-50">
            <div className="container mx-auto py-24">
                <div className="mx-auto max-w-3xl space-y-4 text-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Serviços</p>
                    <h2 className="text-4xl font-semibold text-slate-800">
                        Quatro frentes. <span className="text-primary">Uma</span> responsabilidade.
                    </h2>
                    <p className="text-lg leading-relaxed text-slate-600">
                        Freelance profissional: você fala com quem escreve o código. Escopo fechado ou
                        acompanhamento contínuo — o combinado vale.
                    </p>
                </div>

                <div className="mt-16 grid gap-6 md:grid-cols-2">
                    {services.map(item => (
                        <article key={item.index} className="service-card">
                            <p className="service-card-index">{item.index}</p>
                            <h3 className="mt-3 text-2xl font-semibold text-slate-800">{item.title}</h3>
                            <p className="mt-3 leading-relaxed text-slate-600">{item.body}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};
