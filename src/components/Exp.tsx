import React, { useState, useEffect } from 'react';
import '../../css/exp.css';

type Tab = 'professional' | 'projects';

const PROFESSIONAL = [
    {
        company: 'Apollo GraphQL',
        dates: '2025 – Present',
        current: true,
        description: 'Building the Apollo MCP Server as well as API/MCP gateways for the Apollo ecosystem. Working on expanding the developer tooling and platform features for the Apollo Studio ecosystem.',
    },
    {
        company: 'OfferUp',
        dates: 'April 2020 – December 2024',
        description: 'Various backend Spring microservices for importing millions of jobs and property rentals, handling searching, and direct job posts. Internal administration web application for use by customer service, sales, and other engineers.',
    },
    {
        company: 'Northrop Grumman',
        dates: 'Sep 2015 – March 2020',
        description: 'Wideband Remote Monitoring Sensor (WRMS) application — a desktop and web application for monitoring satellite data and alerting on anomalies.',
    },
    {
        company: 'Microsoft',
        dates: 'June 2011 – Sep 2015',
        description: 'Windows Phone Companion Application for Windows 8. Windows Phone Podcast Application. Microsoft Maps platform components for Windows 10 and Windows Phone.',
    },
];

type ProjectLink = { label: string; url: string };

type Project = {
    name: string;
    dates: string;
    description: string;
    links: ProjectLink[];
    aiAssisted?: boolean;
};

const EVE_TOOLS: Project[] = [
    {
        name: 'Loss Ledger',
        dates: '2026',
        description: 'ISK loss/kill aggregator for EVE alliances, characters, and sov systems — top victims, ships, and system breakdowns.',
        aiAssisted: true,
        links: [
            { label: 'Live site', url: 'https://eve-loss.netlify.app' },
        ],
    },
    {
        name: 'Wormhole Broker',
        dates: '2026',
        description: 'Marketplace for buying and selling wormhole systems in EVE Online — browse, list, and manage listings with EVE SSO auth.',
        aiAssisted: true,
        links: [
            { label: 'Live site', url: 'https://wormhole.sale' },
        ],
    },
    {
        name: 'Wallet Lens',
        dates: '2026',
        description: 'EVE Online wallet ledger analysis tool.',
        aiAssisted: true,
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
        aiAssisted: true,
        links: [
            { label: 'npm: eve-starmap', url: 'https://www.npmjs.com/package/eve-starmap' },
            { label: 'npm: eve-starmap-react', url: 'https://www.npmjs.com/package/eve-starmap-react' },
            { label: 'Playground', url: 'https://alocay.github.io/eve-starmap/playground/index.html' },
        ],
    },
];

const OLDER_PROJECTS: Project[] = [
    {
        name: 'Announcord',
        dates: '2018 – 2023',
        description: 'Discord bot that announces users entering and exiting voice channels using Amazon Polly TTS with customizable greetings and voice options.',
        links: [
            { label: 'GitHub', url: 'https://github.com/alocay/announcord' },
        ],
    },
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
                {project.aiAssisted && <span className="exp__ai-badge">AI Assisted</span>}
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
                            <div className="exp__dates">{entry.dates}</div>
                            <p className="exp__description">{entry.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {activeTab === 'projects' && (
                <div>
                    <div className="exp__subsection">
                        <h3 className="exp__subsection-heading">EVE Online Tools</h3>
                        {EVE_TOOLS.map((project) => <ProjectEntry project={project} key={project.name} />)}
                    </div>

                    <div className="exp__subsection">
                        <h3 className="exp__subsection-heading">Packages &amp; Libraries</h3>
                        {PACKAGES.map((project) => <ProjectEntry project={project} key={project.name} />)}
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
