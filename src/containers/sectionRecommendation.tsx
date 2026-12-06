import {useRef} from 'react';
import Autoplay from 'embla-carousel-autoplay';
import {Quote} from 'lucide-react';
import {Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious} from '@/components/ui/carousel';

const recommendation = [
    {
        name: 'Abdelkader Kiari',
        role: 'Smart Contract Developer — Blockcerts',
        desc: `Gustavo has consistently demonstrated exceptional productivity and efficiency. He approaches every task with a serious and dedicated mindset, ensuring that everything is completed to the highest standard.\n\nOne of Gustavo's standout qualities is his proactive approach to problem-solving. He is always striving to understand the finer details of a project to plan better and identify potential issues before they arise. This foresight has been invaluable to our team, often preventing problems and ensuring smooth project execution.`,
    },
    {
        name: 'Zekarias Negash Demma',
        role: 'Senior Software Engineer — Blockcerts',
        desc: `Gustavo's technical abilities are matched by his collaborative spirit and problem-solving mindset. He was always willing to share his knowledge and assist team members, making him an outstanding colleague and a true asset to any team. I highly recommend Gustavo for any role that requires a skilled and innovative full-stack engineer.`,
    },
    {
        name: 'Willipan Patrick dos Santos',
        role: 'Project Manager — Racco',
        desc: 'Gustavo is an excellent professional with strong skills in web development and programming logic. He works well in a team. I consider him an important person in my professional career.',
    },
    {
        name: 'Rafael Amarantes',
        role: 'Full-Stack Developer — Racco',
        desc: 'A professional with excellent technical knowledge — creative and innovative, always looking for technological solutions that make products faster and more efficient.',
    },
    {
        name: 'Weverton Raimundo',
        role: 'Co-founder / Manager — WFR Sistemas',
        desc: 'Excellent professional, very agile and competent. He enjoys learning and strives to master new technologies. I strongly recommend his work.',
    },
];

export const SectionRecommendation = () => {
    const autoplay = useRef(Autoplay({delay: 7000, stopOnInteraction: true}));

    return (
        <section id="testimonials" className="section-recomendation bg-zinc-950">
            <div className="container mx-auto py-20">
                <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    Testimonials
                </p>
                <h2 className="mb-10 text-center text-4xl font-semibold text-white">
                    What colleagues <span className="text-primary">say</span>
                </h2>

                <Carousel
                    className="px-12"
                    opts={{loop: true}}
                    plugins={[autoplay.current]}>
                    <CarouselContent>
                        {recommendation.map(item => (
                            <CarouselItem key={item.name}>
                                <figure className="mx-auto flex min-h-[22rem] max-w-3xl flex-col justify-center rounded-2xl border border-white/10 bg-zinc-900 px-8 py-10 text-center sm:px-12">
                                    <Quote className="mx-auto mb-6 size-8 text-primary" strokeWidth={1.25} />
                                    <blockquote className="whitespace-pre-line text-lg leading-relaxed text-white/90">
                                        {item.desc}
                                    </blockquote>
                                    <figcaption className="mt-8">
                                        <p className="text-xl text-white">{item.name}</p>
                                        <p className="mt-1 text-sm text-white/50">{item.role}</p>
                                    </figcaption>
                                </figure>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-0 border-white/15 bg-zinc-900 text-white hover:bg-zinc-800 hover:text-white" />
                    <CarouselNext className="right-0 border-white/15 bg-zinc-900 text-white hover:bg-zinc-800 hover:text-white" />
                </Carousel>
            </div>
        </section>
    );
};
