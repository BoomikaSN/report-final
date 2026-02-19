export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-brand">
                <div className="brand-logo">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
                <span className="brand-name">MedExplain<span className="highlight">AI</span></span>
            </div>
            <div className="nav-links">
                <a href="#" className="nav-link">How it Works</a>
                <a href="#" className="nav-link">Privacy & Security</a>
                <button className="nav-btn-primary">Patient Login</button>
            </div>
        </nav>
    );
}
