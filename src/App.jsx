import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_ITEMS, PERSONAL } from './data/portfolioData';
import Loader from './components/ui/Loader';
import CustomCursor from './components/ui/CustomCursor';
import ScrollProgress from './components/ui/ScrollProgress';
import AmbientBackground from './components/ui/AmbientBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import GitHubShowcase from './components/GitHubShowcase';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [githubState, setGithubState] = useState({
    status: 'loading',
    profile: null,
    repos: [],
  });

  const lenisRef = useRef(null);

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track active navigation section while scrolling
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Fetch public GitHub profile & repositories (no access tokens ever exposed)
  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHub() {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PERSONAL.githubUsername}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(
            `https://api.github.com/users/${PERSONAL.githubUsername}/repos?sort=updated&per_page=12`,
            {
              signal: controller.signal,
              headers: { Accept: 'application/vnd.github+json' },
            }
          ),
        ]);

        if (!profileRes.ok) {
          setGithubState({ status: 'fallback', profile: null, repos: [] });
          return;
        }

        const profile = await profileRes.json();
        const repos = reposRes.ok ? await reposRes.json() : [];
        const publicRepos = Array.isArray(repos)
          ? repos.filter((repo) => !repo.fork)
          : [];

        setGithubState({
          status: 'success',
          profile,
          repos: publicRepos.length ? publicRepos : Array.isArray(repos) ? repos : [],
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          setGithubState({ status: 'fallback', profile: null, repos: [] });
        }
      }
    }

    fetchGitHub();
    return () => controller.abort();
  }, []);

  const handleNavigate = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;

    setActiveSection(id);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'home' ? 0 : -24 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#08090D] text-[#F5F5F5]">
      <Loader onComplete={() => setLoaderDone(true)} />
      <CustomCursor />
      <ScrollProgress />
      <AmbientBackground />

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="relative z-10">
        <Hero ready={loaderDone} onNavigate={handleNavigate} />
        <About />
        <Skills />
        <Projects repos={githubState.repos} onNavigate={handleNavigate} />
        <Journey />
        <GitHubShowcase
          profile={githubState.profile}
          repos={githubState.repos}
          status={githubState.status}
        />
        <Education />
        <Contact />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
