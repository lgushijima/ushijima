import {SiteHeader} from './components/SiteHeader';
import {SectionInfo} from './containers/sectionInfo';
import {SectionSkills} from './containers/sectionSkills';
import {SectionExperience} from './containers/sectionExperience';
import {SectionRecommendation} from './containers/sectionRecommendation';
import {SectionPortfolio} from './containers/sectionPortfolio';
import {SectionFooter} from './containers/sectionFooter';

function App() {
    const goTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({behavior: 'smooth'});
        history.replaceState(null, '', `#${id}`);
    };

    return (
        <>
            <SiteHeader />

            <section id="home" className="section-home relative flex min-h-screen bg-main">
                <div className="container mx-auto flex flex-1 flex-col justify-center pb-24 pt-24">
                    <div className="max-w-4xl">
                        <p className="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-primary">
                            Senior Software Engineer
                        </p>
                        <h1 className="text-4xl font-medium leading-tight sm:text-6xl lg:text-7xl">
                            Gustavo <span className="text-primary">Ushijima</span>
                        </h1>
                        <p className="mt-6 max-w-2xl text-lg text-white/80 sm:text-2xl sm:leading-snug">
                            Eighteen years taking operational products to the browser — ERP, insurance,
                            payments, then a fintech wallet used across time zones. I still write the C#
                            and the React.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-2">
                            {['C#', '.NET', 'React', 'TypeScript', 'SQL'].map(item => (
                                <span key={item} className="hero-chip">
                                    {item}
                                </span>
                            ))}
                        </div>
                        <div className="mt-10 flex flex-wrap gap-4">
                            <a
                                href="/GustavoUshijimaResume.pdf"
                                target="_blank"
                                rel="noreferrer"
                                className="hero-btn hero-btn-primary">
                                Download resume
                            </a>
                            <button
                                type="button"
                                className="hero-btn hero-btn-ghost"
                                onClick={() => goTo('contact')}>
                                Get in touch
                            </button>
                        </div>
                    </div>
                </div>

                <button
                    type="button"
                    className="scrolling-icon"
                    aria-label="Scroll to about"
                    onClick={() => goTo('about')}>
                    <span className="go-down"></span>
                </button>
            </section>

            <SectionInfo />
            <SectionSkills />
            <SectionExperience />
            <SectionPortfolio />
            <SectionRecommendation />
            <SectionFooter />
        </>
    );
}

export default App;
