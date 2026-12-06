import {Button} from '@/components/ui/button';
import {Mail, Smartphone} from 'lucide-react';

const howIWork = [
    'Translate operations into software — ERP, payments, documents',
    'Ship the API and the UI',
    'Remote, in English, with design and product',
];

export const SectionInfo = () => {
    return (
        <section id="about" className="section-profile">
            <div className="container mx-auto py-24">
                <div className="flex flex-col gap-12 lg:flex-row lg:items-start">
                    <div className="space-y-6 lg:w-8/12">
                        <h2 className="text-4xl font-semibold text-slate-800">
                            About <span className="text-primary">me</span>
                        </h2>
                        <p className="text-xl font-medium text-slate-800">
                            The person you call when a product has to talk to ERP, payments, and the UI
                            — and still look like it was designed on purpose.
                        </p>
                        <p className="text-lg leading-relaxed text-slate-600">
                            I started in Brazilian industry, owning the unglamorous systems that actually
                            run a company: back-offices, payment gateways, document workflows, B2B and
                            B2C. At Blockcerts I went remote: an Electron wallet, live video with Twilio
                            and Jitsi, dashboards, and a team split across India, Canada, the US, and
                            Europe.
                        </p>
                        <p className="text-lg leading-relaxed text-slate-600">
                            I sit with design and product, then ship the API and the UI. Mechatronic
                            Engineering at PUC-PR; .NET since 2006, React when the product needs it.
                        </p>

                        <ul className="space-y-2 border-l-2 border-primary/40 pl-4">
                            {howIWork.map(line => (
                                <li key={line} className="text-slate-700">
                                    {line}
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-col gap-3 sm:flex-row sm:gap-8">
                            <a
                                href="mailto:gustavo@ushijima.com.br"
                                className="inline-flex items-center text-slate-700 hover:text-primary">
                                <Mail className="text-primary" strokeWidth={1.5} />
                                <span className="ml-2">gustavo@ushijima.com.br</span>
                            </a>
                            <a
                                href="https://wa.me/5541999860717"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center text-slate-700 hover:text-primary">
                                <Smartphone className="text-primary" strokeWidth={1.5} />
                                <span className="ml-2">+55 (41) 99986-0717</span>
                            </a>
                        </div>

                        <div>
                            <Button
                                className="px-6 text-base"
                                onClick={() => {
                                    window.open('/GustavoUshijimaResume.pdf', '_blank');
                                }}>
                                Download resume
                            </Button>
                        </div>
                    </div>

                    <div className="mx-auto w-64 max-w-full sm:w-80 lg:w-3/12 lg:pt-12">
                        <div className="rounded-md border-2 border-primary p-1">
                            <img
                                src="/images/my-photo.jpg"
                                alt="Portrait of Gustavo Ushijima"
                                className="w-full rounded-sm"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
