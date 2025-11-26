import React from 'react';

const Footer = () => {
    return (
        <footer className="py-8 border-t border-[var(--glass-border)] bg-[var(--surface-color)] text-center">
            <div className="container">
                <p className="text-[var(--text-muted)]">
                    © {new Date().getFullYear()} Saurabh Mall. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
