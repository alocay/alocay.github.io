import React from 'react';
import { Link } from 'react-router-dom';
import FlipLabelPool from './FlipLabel/FlipLabelPool';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, NOW_URL, SELECTED_PROJECTS } from './data';
import '../../css/home.css';

const TAGLINE_WORDS = [
    'Artist',
    'Gamer',
    'Woodworker',
    'Brewer',
    'Hiker',
    'Traveler',
    'Reader',
    'Photographer',
    'Pathfinder',
    'Dog Lover',
];

function Home() {
    return (
        <div className="home">
            <section className="home__hero">
                <div className="home__kicker">Senior Software Engineer</div>
                <h1 className="home__name">
                    Armando<br />Locay<span className="page__dot">.</span>
                </h1>
                <div className="home__tagline">
                    <span>Engineer&nbsp;·&nbsp;</span>
                    <span className="home__flip"><FlipLabelPool labels={TAGLINE_WORDS} /></span>
                </div>
            </section>

            <section className="home__cols">
                <div>
                    <div className="section-label">Now</div>
                    <p className="home__now">
                        Building{' '}
                        <a className="home__now-link" href={NOW_URL} target="_blank" rel="noopener noreferrer">
                            GraphOS Agent Services
                        </a>{' '}
                        at Apollo GraphQL: governance and access policy for AI agents.
                    </p>
                    <p className="home__bio">
                        15 years across Microsoft, Northrop Grumman, OfferUp and Apollo GraphQL.
                        Background in high-volume data pipelines and distributed backend services.
                        Off the clock: EVE Online tools, Discord bots, art and woodworking.
                    </p>
                </div>
                <div>
                    <div className="section-label">Selected projects</div>
                    <div className="home__projects">
                        {SELECTED_PROJECTS.map((p) => (
                            <a
                                key={p.name}
                                className="home__project"
                                href={p.url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span className="home__project-name">{p.name}</span>
                                <span className="home__project-blurb">{p.blurb}</span>
                                <span className="home__project-arrow" aria-hidden="true">↗</span>
                            </a>
                        ))}
                    </div>
                    <Link to="/projects" className="home__all">All projects →</Link>
                </div>
            </section>

            <footer className="home__footer">
                <span>Fort Lauderdale, FL</span>
                <span className="home__footer-links">
                    <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    <a href={`mailto:${EMAIL}`}>Email</a>
                </span>
            </footer>
        </div>
    );
}

export default Home;
