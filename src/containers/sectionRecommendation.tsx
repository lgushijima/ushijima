const yes = [
    'Escopo escrito e data combinada',
    'Código e acesso seus, desde o primeiro deploy',
    'Stack que a operação aguenta: .NET, React, SQL',
    'Uma conversa, uma pessoa responsável',
];

const no = [
    'Squad de 12 para um CRUD',
    'Discovery infinito sem entrega',
    'Software que só o comercial entende',
    'Lock-in de ferramenta da moda',
];

export const SectionEngagement = () => {
    return (
        <section className="section-recomendation bg-zinc-950 py-20">
            <div className="container mx-auto">
                <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    Contrato mental
                </p>
                <h2 className="mb-12 text-center text-4xl font-semibold text-white">
                    O que entra. <span className="text-primary">O que não.</span>
                </h2>
                <div className="split-board">
                    <div className="split-yes">
                        <h3 className="font-semibold uppercase tracking-[0.14em]">Fazemos</h3>
                        <ul className="split-list">
                            {yes.map(line => (
                                <li key={line}>{line}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="split-no">
                        <h3 className="font-semibold uppercase tracking-[0.14em]">Não fazemos</h3>
                        <ul className="split-list">
                            {no.map(line => (
                                <li key={line}>{line}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};
