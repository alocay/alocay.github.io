import React, { useState, useEffect } from 'react';
import '../../css/exp.css';

type Tab = 'professional' | 'projects';

const PROFESSIONAL = [
    {
        company: 'Apollo GraphQL',
        role: 'Senior Software Development Engineer',
        dates: 'Apr 2025 – Present',
        current: true,
        bullets: [
            'Built and shipped the first versions of the open-source Apollo MCP Server (Rust), which exposes GraphQL operations as tools AI agents can call.',
            'Helped design and build GraphOS Agent Services: a governance layer enforcing field-level GraphQL access policies, auditing, and PII protection for AI agents.',
            'Shipped backend and frontend features for GraphOS Studio.',
        ],
    },
    {
        company: 'OfferUp',
        role: 'Senior Software Development Engineer',
        dates: 'Apr 2020 – Dec 2024',
        bullets: [
            'Designed an ingestion system importing ~5 million job listings and 500,000 property rentals daily.',
            'Built backend services and REST APIs for job search, job posting, and property rental search.',
            'Built and maintained the internal Admin web app used by customer service, sales, and engineering.',
            'Led system design efforts and mentored new developers.',
        ],
    },
    {
        company: 'Northrop Grumman',
        role: 'Principal Software Engineer',
        dates: 'Sep 2015 – Mar 2020',
        bullets: [
            'Designed and built systems and microservices for monitoring US Army satellite communications.',
            'Built full-stack features across web frontends, a desktop application, and backend services.',
        ],
    },
    {
        company: 'Microsoft',
        role: 'Software Engineer II',
        dates: 'Jun 2011 – Sep 2015',
        bullets: [
            'Built Windows Phone apps for media management (Windows Phone Companion) and podcasts.',
            'Developed the Microsoft Maps platform in C++ for Windows Phone and Windows 10.',
        ],
    },
];

type ProjectLink = { label: string; url: string };

type Project = {
    name: string;
    dates: string;
    description: string;
    links: ProjectLink[];
};

const EVE_TOOLS: Project[] = [
    {
        name: 'evefleet.club',
        dates: '2026',
        description: 'Shared live EVE Online star map for a fleet: pilots appear on the map as they jump, with their ship. Roster, fleet groups, wormhole trails, and owner/admin moderation, built on eve-starmap.',
        links: [
            { label: 'Live site', url: 'https://evefleet.club' },
        ],
    },
    {
        name: 'Wormhole Broker',
        dates: '2026',
        description: 'Marketplace for buying and selling wormhole systems in EVE Online — browse, list, and manage listings with EVE SSO auth.',
        links: [
            { label: 'Live site', url: 'https://wormhole.sale' },
        ],
    },
    {
        name: 'Wallet Lens',
        dates: '2026',
        description: 'EVE Online wallet ledger analysis tool.',
        links: [
            { label: 'GitHub', url: 'https://github.com/alocay/eve-ledger' },
        ],
    },
];

const PACKAGES: Project[] = [
    {
        name: 'eve-starmap',
        dates: '2026',
        description: 'EVE Online starmap rendering library — core renderer plus a React wrapper, with heatmap, region-label, and route-lookup layers.',
        links: [
            { label: 'npm: eve-starmap', url: 'https://www.npmjs.com/package/eve-starmap' },
            { label: 'npm: eve-starmap-react', url: 'https://www.npmjs.com/package/eve-starmap-react' },
            { label: 'Playground', url: 'https://alocay.github.io/eve-starmap/playground/index.html' },
        ],
    },
];

const BOTS: Project[] = [
    {
        name: 'Announcord',
        dates: '2018 – 2026',
        description: 'Discord bot that announces who joins or leaves a voice channel, out loud, using Amazon Polly. Configured with slash commands: per-server and per-member voices, messages, and name pronunciation.',
        links: [
            { label: 'GitHub', url: 'https://github.com/alocay/announcord' },
        ],
    },
];

const OLDER_PROJECTS: Project[] = [
    {
        name: 'React Fuzzy / FuzzyJS',
        dates: '2014 – 2018',
        description: 'FuzzyJS is an image filter/processing JavaScript library. React Fuzzy is a React component wrapper around it.',
        links: [
            { label: 'View', url: 'https://alocay.github.io/react-image-fuzzy' },
        ],
    },
    {
        name: 'Potential Fields / Flies',
        dates: '2014',
        description: 'Potential fields visualization and boids flock algorithm visualization, both built with paper.js.',
        links: [],
    },
    {
        name: 'Escape',
        dates: '2014',
        description: 'A mini-game exploring masking and shadows using paper.js.',
        links: [
            { label: 'View', url: 'https://alocay.github.io/escape-minigame/' },
        ],
    },
];

function ProjectEntry({ project }: { project: Project }) {
    return (
        <div className="exp__entry">
            <div className="exp__project-name">
                {project.name}
            </div>
            <div className="exp__dates">{project.dates}</div>
            <p className="exp__description">{project.description}</p>
            {project.links.length > 0 && (
                <div className="exp__project-links">
                    {project.links.map((link) => (
                        <a
                            key={link.url}
                            className="exp__project-link"
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {link.label}<span className="exp__project-link-hint">↗</span>
                        </a>
                    ))}
                </div>
            )}
        </div>
    );
}

function getInitialTab(): Tab {
    return window.location.hash === '#projects' ? 'projects' : 'professional';
}

function Exp() {
    const [activeTab, setActiveTab] = useState<Tab>(getInitialTab);

    useEffect(() => {
        const onHashChange = () => {
            setActiveTab(window.location.hash === '#projects' ? 'projects' : 'professional');
        };
        window.addEventListener('hashchange', onHashChange);
        return () => window.removeEventListener('hashchange', onHashChange);
    }, []);

    function switchTab(tab: Tab) {
        setActiveTab(tab);
        if (tab === 'projects') {
            history.replaceState(null, '', window.location.pathname + '#projects');
        } else {
            history.replaceState(null, '', window.location.pathname);
        }
    }

    return (
        <div className="exp">
            <div className="exp__tabs">
                <button
                    className={`exp__tab${activeTab === 'professional' ? ' exp__tab--active' : ''}`}
                    onClick={() => switchTab('professional')}
                >
                    Professional
                </button>
                <button
                    className={`exp__tab${activeTab === 'projects' ? ' exp__tab--active' : ''}`}
                    onClick={() => switchTab('projects')}
                >
                    Projects
                </button>
            </div>

            {activeTab === 'professional' && (
                <div>
                    {PROFESSIONAL.map((entry) => (
                        <div className="exp__entry" key={entry.company}>
                            <div className="exp__entry-header">
                                <span className="exp__company">{entry.company}</span>
                                {entry.current && <span className="exp__current-badge">Current</span>}
                            </div>
                            <div className="exp__role">{entry.role}</div>
                            <div className="exp__dates">{entry.dates}</div>
                            <ul className="exp__bullets">
                                {entry.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            )}

            {activeTab === 'projects' && (
                <div>
                    <div className="exp__subsection">
                        <h3 className="exp__subsection-heading">Discord Bots</h3>
                        {BOTS.map((project) => <ProjectEntry project={project} key={project.name} />)}
                    </div>

                    <div className="exp__subsection">
                        <h3 className="exp__subsection-heading">Packages &amp; Libraries</h3>
                        {PACKAGES.map((project) => <ProjectEntry project={project} key={project.name} />)}
                    </div>

                    <div className="exp__subsection">
                        <h3 className="exp__subsection-heading">EVE Online Tools</h3>
                        {EVE_TOOLS.map((project) => <ProjectEntry project={project} key={project.name} />)}
                    </div>

                    <div className="exp__subsection">
                        <h3 className="exp__subsection-heading">Older</h3>
                        {OLDER_PROJECTS.map((project) => <ProjectEntry project={project} key={project.name} />)}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Exp;
