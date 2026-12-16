const steps = [
    {
        num: '01',
        title: 'Briefing curto',
        body: 'Uma página: o problema, quem usa, o que já existe, a data que importa. Sem workshop de três semanas para descobrir o óbvio.',
    },
    {
        num: '02',
        title: 'Corte honesto',
        body: 'O que entra agora, o que espera, o que não faremos. Estimativa e risco no mesmo e-mail. Se não couber, dizemos antes de assinar.',
    },
    {
        num: '03',
        title: 'Sistema no ar',
        body: 'Entrega contínua, ambiente de verdade, acesso seu. Você vê o produto crescer — não um status report colorido.',
    },
];

export const SectionMethod = () => {
    return (
        <section id="method" className="section-experience">
            <div className="container mx-auto py-24">
                <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Método</p>
                    <h2 className="mt-3 text-4xl font-semibold text-slate-800">
                        Três passos. <span className="text-primary">Zero teatro.</span>
                    </h2>
                </div>

                <div className="mt-16 grid gap-10 lg:grid-cols-3">
                    {steps.map(step => (
                        <article key={step.num} className="method-step">
                            <span className="method-num">{step.num}</span>
                            <div>
                                <h3 className="text-xl font-semibold text-slate-800">{step.title}</h3>
                                <p className="mt-2 leading-relaxed text-slate-600">{step.body}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};
