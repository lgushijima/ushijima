import {Building2, Mail, MapPin} from 'lucide-react';

const contacts = [
    {
        icon: Building2,
        title: 'Empresa',
        body: (
            <p>
                Ushijima Tech
                <br />
                CNPJ 48.741.035/0001-08
            </p>
        ),
    },
    {
        icon: MapPin,
        title: 'Sede',
        body: (
            <p>
                Curitiba / PR
                <br />
                Brasil
            </p>
        ),
    },
    {
        icon: Mail,
        title: 'Contato',
        body: (
            <a href="mailto:contato@ushijima.com.br" className="hover:text-primary">
                contato@ushijima.com.br
            </a>
        ),
    },
];

export const SectionFooter = () => {
    return (
        <footer id="contact" className="section-footer bg-white">
            <div className="container mx-auto py-20">
                <div className="mb-12 text-center">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Contato</p>
                    <h2 className="text-4xl font-semibold text-slate-800">
                        Fale com a <span className="text-primary">Ushijima Tech</span>
                    </h2>
                    <p className="mt-3 text-slate-600">
                        Estamos à disposição para avaliar sua demanda e apresentar uma proposta.
                    </p>
                    <a href="mailto:contato@ushijima.com.br" className="hero-btn hero-btn-primary mt-8">
                        Escrever para contato@ushijima.com.br
                    </a>
                </div>

                <div className="grid gap-6 sm:grid-cols-3">
                    {contacts.map(item => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.title}
                                className="rounded-xl border border-slate-200 bg-neutral-50 px-6 py-8 text-center">
                                <Icon className="mx-auto size-8 text-primary" strokeWidth={1.25} />
                                <h3 className="mt-4 text-lg font-medium text-slate-800">{item.title}</h3>
                                <div className="mt-2 text-slate-600">{item.body}</div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="border-t border-slate-200 bg-neutral-50 py-6 text-center">
                <p className="text-sm text-slate-700">
                    © {new Date().getFullYear()} Ushijima Tech · CNPJ 48.741.035/0001-08
                </p>
            </div>
        </footer>
    );
};
