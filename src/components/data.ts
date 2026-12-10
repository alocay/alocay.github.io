export type Job = {
    company: string;
    role: string;
    dates: string;
    current?: boolean;
    bullets: string[];
};

export type ProjectLink = { label: string; url: string };

export type Project = {
    name: string;
    dates: string;
    description: string;
    links: ProjectLink[];
};

export type ProjectGroup = { title: string; projects: Project[] };

export const JOBS: Job[] = [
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

export const PROJECT_GROUPS: ProjectGroup[] = [
    {
        title: 'Discord bots',
        projects: [
            {
                name: 'Announcord',
                dates: '2018 – 2026',
                description: 'Discord bot that announces who joins or leaves a voice channel, out loud, using Amazon Polly. Configured with slash commands: per-server and per-member voices, messages, and name pronunciation.',
                links: [{ label: 'GitHub', url: 'https://github.com/alocay/announcord' }],
            },
        ],
    },
    {
        title: 'Packages & libraries',
        projects: [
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
        ],
    },
    {
        title: 'EVE Online tools',
        projects: [
            {
                name: 'evefleet.club',
                dates: '2026',
                description: 'Shared live EVE Online star map for a fleet: pilots appear on the map as they jump, with their ship. Roster, fleet groups, wormhole trails, and owner/admin moderation, built on eve-starmap.',
                links: [{ label: 'Live site', url: 'https://evefleet.club' }],
            },
            {
                name: 'Wormhole Broker',
                dates: '2026',
                description: 'Marketplace for buying and selling wormhole systems in EVE Online — browse, list, and manage listings with EVE SSO auth.',
                links: [{ label: 'Live site', url: 'https://wormhole.sale' }],
            },
            {
                name: 'Wallet Lens',
                dates: '2026',
                description: 'EVE Online wallet ledger analysis tool.',
                links: [{ label: 'GitHub', url: 'https://github.com/alocay/eve-ledger' }],
            },
        ],
    },
    {
        title: 'Older',
        projects: [
            {
                name: 'React Fuzzy / FuzzyJS',
                dates: '2014 – 2018',
                description: 'FuzzyJS is an image filter/processing JavaScript library. React Fuzzy is a React component wrapper around it.',
                links: [{ label: 'View', url: 'https://alocay.github.io/react-image-fuzzy' }],
            },
        ],
    },
];

export const SELECTED_PROJECTS = [
    { name: 'Announcord', blurb: 'Discord voice-announcer bot', url: 'https://github.com/alocay/announcord' },
    { name: 'eve-starmap', blurb: 'EVE Online star map library', url: 'https://www.npmjs.com/package/eve-starmap' },
    { name: 'evefleet.club', blurb: 'Live fleet star map', url: 'https://evefleet.club' },
];

export const EMAIL = 'alocay@gmail.com';
export const GITHUB_URL = 'https://github.com/alocay';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/armandolocay';

export const CONTACT_LINKS = [
    { label: 'Email', href: `mailto:${EMAIL}`, external: false },
    { label: 'LinkedIn', href: LINKEDIN_URL, external: true },
    { label: 'GitHub', href: GITHUB_URL, external: true },
];

export const NOW_URL = 'https://www.apollographql.com/graphos-agent-services';
