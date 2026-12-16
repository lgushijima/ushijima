const seals = [
    {src: '/images/tech/dotnet.svg', label: '.NET', name: 'Microsoft .NET'},
    {src: '/images/tech/mssql.svg', label: 'SQL Server', name: 'Microsoft SQL Server'},
    {src: '/images/tech/azure.svg', label: 'Azure', name: 'Microsoft Azure'},
];

export const SectionStudio = () => {
    return (
        <section id="about" className="section-profile">
            <div className="container mx-auto py-24">
                <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
                    <div className="space-y-6 lg:col-span-6">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Empresa</p>
                        <h2 className="text-4xl font-semibold text-slate-800">
                            Experiência a serviço do <span className="text-primary">seu projeto</span>
                        </h2>
                        <p className="text-lg leading-relaxed text-slate-600">
                            A Ushijima Tech atende demandas de diferentes portes: de trabalhos pontuais
                            de freelance a integrações entre sistemas e plataformas completas de gestão.
                            Cada projeto é tratado com o mesmo critério — entender o negócio, respeitar
                            o que já existe e entregar com responsabilidade.
                        </p>
                        <p className="text-lg leading-relaxed text-slate-600">
                            Contamos com uma equipe de elevada dedicação, formada por profissionais
                            qualificados e competentes, com trajetória em indústria, seguros, pagamentos
                            e fintech. Essa diversidade de segmentos nos ajuda a conversar com operação,
                            financeiro e produto sem perder o foco no resultado.
                        </p>
                        <p className="text-lg leading-relaxed text-slate-600">
                            Possuímos ampla experiência com as ferramentas e a plataforma Microsoft, bem
                            como com frameworks modernos de mercado, escolhendo a stack que melhor
                            sustenta o sistema no dia a dia do cliente.
                        </p>

                        <ul className="tech-seals" aria-label="Tecnologias">
                            {seals.map(seal => (
                                <li key={seal.label} className="tech-seal">
                                    <img src={seal.src} alt="" />
                                    <span>
                                        <strong>{seal.label}</strong>
                                        {seal.name}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-6">
                        <div className="studio-photo">
                            <img
                                src="/images/studio.jpg"
                                alt="Reunião de trabalho da Ushijima Tech"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
