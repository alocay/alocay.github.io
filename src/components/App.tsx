import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import TopNav from './TopNav';
import Home from './Home';
import Work from './Work';
import Projects from './Projects';
import OffHours from './OffHours';
import Contact from './Contact';
import '../../css/App.css';
import '../../css/page.css';
import '../../css/transitions.css';

// Old /exp page held Projects as a tab at /exp#projects.
function ExpRedirect() {
    const { hash } = useLocation();
    return <Navigate to={hash === '#projects' ? '/projects' : '/work'} replace />;
}

function App() {
    const location = useLocation();

    return (
        <div className="root-container">
            <TopNav />
            <main key={location.pathname} className="page-enter">
                <Routes location={location}>
                    <Route path="/" element={<Home />} />
                    <Route path="/work" element={<Work />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/off-hours" element={<OffHours />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/exp" element={<ExpRedirect />} />
                    <Route path="/maker" element={<Navigate to="/off-hours" replace />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
