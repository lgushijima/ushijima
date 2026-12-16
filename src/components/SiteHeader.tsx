import {useEffect, useState, type MouseEvent} from 'react';
import {Menu, X} from 'lucide-react';
import {cn} from '@/lib/utils';

export const NAV_ITEMS = [
    {id: 'services', label: 'Serviços'},
    {id: 'method', label: 'Método'},
    {id: 'work', label: 'Trabalho'},
    {id: 'about', label: 'Empresa'},
    {id: 'contact', label: 'Contato'},
] as const;

export function SiteHeader() {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('home');
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, {passive: true});
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const ids = ['home', ...NAV_ITEMS.map(item => item.id)];
        const observer = new IntersectionObserver(
            entries => {
                const visible = entries
                    .filter(entry => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
                if (visible?.target.id) {
                    setActive(visible.target.id);
                }
            },
            {rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6]},
        );

        ids.forEach(id => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        document.body.classList.toggle('nav-open', open);
        return () => document.body.classList.remove('nav-open');
    }, [open]);

    const goTo = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
        event.preventDefault();
        document.getElementById(id)?.scrollIntoView({behavior: 'smooth'});
        history.replaceState(null, '', `#${id}`);
        setOpen(false);
    };

    return (
        <header
            className={cn(
                'site-header',
                scrolled || open ? 'site-header-solid' : 'site-header-transparent',
            )}>
            <div className="header-bar container mx-auto flex h-16 items-center justify-between gap-4">
                <a
                    href="#home"
                    className="brand"
                    aria-label="Ushijima Tech"
                    onClick={event => goTo(event, 'home')}>
                    <span className="brand-logo-wrap">
                        <img
                            src="/images/ushijima-tech-logo.png"
                            alt="Ushijima Tech"
                            className="brand-logo"
                        />
                    </span>
                </a>

                <nav className="site-nav hidden items-center xl:flex" aria-label="Principal">
                    {NAV_ITEMS.map(item => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            className={cn('site-nav-link', active === item.id && 'is-active')}
                            onClick={event => goTo(event, item.id)}>
                            {item.label}
                        </a>
                    ))}
                    <a href="mailto:contato@ushijima.com.br" className="resume-link">
                        Briefing
                    </a>
                </nav>

                <button
                    type="button"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md xl:hidden"
                    aria-label={open ? 'Fechar menu' : 'Abrir menu'}
                    aria-expanded={open}
                    onClick={() => setOpen(value => !value)}>
                    {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {open && (
                <nav className="border-t border-black/5 bg-white px-6 py-4 xl:hidden" aria-label="Mobile">
                    <div className="flex flex-col">
                        {NAV_ITEMS.map(item => (
                            <a
                                key={item.id}
                                href={`#${item.id}`}
                                className={cn('mobile-nav-link', active === item.id && 'is-active')}
                                onClick={event => goTo(event, item.id)}>
                                {item.label}
                            </a>
                        ))}
                        <a
                            href="mailto:contato@ushijima.com.br"
                            className="mobile-nav-link font-semibold text-primary">
                            Briefing
                        </a>
                    </div>
                </nav>
            )}
        </header>
    );
}
