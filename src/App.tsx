import {SiteHeader} from './components/SiteHeader';
import {SectionServices} from './containers/sectionSkills';
import {SectionMethod} from './containers/sectionExperience';
import {SectionStudio} from './containers/sectionInfo';
import {SectionEngagement} from './containers/sectionRecommendation';
import {SectionPortfolio} from './containers/sectionPortfolio';
import {SectionFooter} from './containers/sectionFooter';

const ticker = [
    'Indústria',
    'Seguros',
    'Pagamentos',
    'Fintech',
    'Integrações',
    'Gestão',
    'Freelance',
    'Sistemas',
];

function App() {
    const goTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({behavior: 'smooth'});
        history.replaceState(null, '', `#${id}`);
    };

    return (
        <>
            <SiteHeader />

            <section id="home" className="section-home relative flex min-h-screen flex-col bg-main">
                <div className="container mx-auto flex flex-1 flex-col justify-center pb-28 pt-24">
                    <div className="max-w-4xl">
                        <p className="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-primary">
                            Ushijima Tech
                        </p>
                        <h1 className="text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
                            Desenvolvimento de <span className="text-primary">software</span> e sistemas.
                        </h1>
                        <p className="mt-6 max-w-2xl text-lg text-white/80 sm:text-xl sm:leading-relaxed">
                            Atendemos projetos de diferentes portes — do trabalho pontual às integrações
                            e às plataformas completas — com uma equipe dedicada e experiência em
                            indústria, seguros, pagamentos e fintech.
                        </p>
                        <div className="mt-10 flex flex-wrap gap-4">
                            <a href="mailto:contato@ushijima.com.br" className="hero-btn hero-btn-primary">
                                Solicitar proposta
                            </a>
                            <button
                                type="button"
                                className="hero-btn hero-btn-ghost"
                                onClick={() => goTo('work')}>
                                Ver trabalho
                            </button>
                        </div>
                    </div>
                </div>

                <div className="ticker" aria-hidden="true">
                    <div className="ticker-track">
                        {[...ticker, ...ticker].map((item, index) => (
                            <span key={`${item}-${index}`}>{item}</span>
                        ))}
                    </div>
                </div>

                <button
                    type="button"
                    className="scrolling-icon"
                    aria-label="Ir para serviços"
                    onClick={() => goTo('services')}>
                    <span className="go-down"></span>
                </button>
            </section>

            <SectionServices />
            <SectionMethod />
            <SectionPortfolio />
            <SectionEngagement />
            <SectionStudio />
            <SectionFooter />
        </>
    );
}

export default App;
