import React from 'react';
import { JOBS } from './data';

const RESUME_URL: string = require('../../assets/Armando-Locay-Resume-2026.pdf');
const RESUME_FILENAME = 'Armando-Locay-Resume-2026.pdf';

function Work() {
    return (
        <div className="page">
            <h1 className="page__title">Work<span className="page__dot">.</span></h1>
            <div>
                {JOBS.map((job) => (
                    <div className="ledger-row" key={job.company}>
                        <div className="ledger-row__name">
                            {job.company} <span className="ledger-row__sub">· {job.role}</span>
                        </div>
                        <div className="ledger-row__meta">{job.dates}</div>
                        <div className="ledger-row__body">
                            <ul>
                                {job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
            <a className="work__resume" href={RESUME_URL} download={RESUME_FILENAME}>
                Download resume (PDF) <span aria-hidden="true">↓</span>
            </a>
        </div>
    );
}

export default Work;
