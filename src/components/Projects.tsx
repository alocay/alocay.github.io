import React from 'react';
import { PROJECT_GROUPS } from './data';

function Projects() {
    return (
        <div className="page">
            <h1 className="page__title">Projects<span className="page__dot">.</span></h1>
            {PROJECT_GROUPS.map((group, i) => (
                <section className="page__group" key={group.title}>
                    <h2 className="section-label">
                        <span className="section-label__num">{String(i + 1).padStart(2, '0')}</span>
                        {group.title}
                    </h2>
                    {group.projects.map((project) => (
                        <div className="ledger-row" key={project.name}>
                            <div className="ledger-row__name">{project.name}</div>
                            <div className="ledger-row__meta">{project.dates}</div>
                            <div className="ledger-row__body"><p>{project.description}</p></div>
                            {project.links.length > 0 && (
                                <div className="ledger-row__links">
                                    {project.links.map((link) => (
                                        <a
                                            key={link.url}
                                            className="ext-link"
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {link.label} ↗
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </section>
            ))}
        </div>
    );
}

export default Projects;
