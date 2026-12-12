import {Github, Linkedin, Mail, MapPin, Smartphone} from 'lucide-react';

const contacts = [
    {
        icon: MapPin,
        title: 'Location',
        body: (
            <p>
                Terra Boa, Paraná
                <br />
                Brazil
            </p>
        ),
    },
    {
        icon: Smartphone,
        title: 'WhatsApp',
        body: (
            <a href="https://wa.me/5541999860717" target="_blank" rel="noreferrer" className="hover:text-primary">
                +55 (41) 99986-0717
            </a>
        ),
    },
    {
        icon: Mail,
        title: 'Email',
        body: (
            <a href="mailto:gustavo@ushijima.com.br" className="hover:text-primary">
                gustavo@ushijima.com.br
            </a>
        ),
    },
];

export const SectionFooter = () => {
    return (
        <footer id="contact" className="section-footer bg-white">
            <div className="container mx-auto py-20">
                <div className="mb-12 text-center">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Contact</p>
                    <h2 className="text-4xl font-semibold text-slate-800">
                        Let&apos;s <span className="text-primary">talk</span>
                    </h2>
                    <p className="mt-3 text-slate-600">
                        Open to remote product work. Email and WhatsApp are the fastest.
                    </p>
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

                <div className="mt-10 flex justify-center gap-3">
                    <a
                        href="https://linkedin.com/in/gustavoushijima"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:border-primary hover:text-primary">
                        <Linkedin className="h-5 w-5" strokeWidth={1.5} />
                    </a>
                    <a
                        href="https://github.com/lgushijima"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:border-primary hover:text-primary">
                        <Github className="h-5 w-5" strokeWidth={1.5} />
                    </a>
                </div>
            </div>

            <div className="border-t border-slate-200 bg-neutral-50 py-6 text-center">
                <p className="text-sm text-slate-700">© {new Date().getFullYear()} ushijima.com.br</p>
                <p className="mt-1 text-sm text-slate-600">
                    Personal toolkit:{' '}
                    <a
                        href="https://tools.ushijima.com.br/"
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-primary hover:underline">
                        tools.ushijima.com.br
                    </a>
                </p>
                <p className="mt-1 text-xs text-slate-500">React, TypeScript, and Lucide icons</p>
            </div>
        </footer>
    );
};
