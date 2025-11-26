import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Links = () => {
    const links = [
        { name: 'GitHub', url: 'https://github.com/SaurabhMall12', icon: <FaGithub /> },
        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/saurabh-mall-652105231/', icon: <FaLinkedin /> },
        { name: 'Resume', url: 'https://drive.google.com/file/d/1FLyOJxFsLcHzvRaXMxrVq88qx9kVrdof/view?usp=sharing', icon: <FaFileAlt /> },
        { name: 'Email', url: 'mailto:prashantvishen5@gmail.com', icon: <FaEnvelope /> },
    ];

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[var(--primary-accent)] rounded-full mix-blend-screen filter blur-[128px] opacity-20"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-[var(--secondary-accent)] rounded-full mix-blend-screen filter blur-[128px] opacity-20"></div>

            <div className="glass-card w-full max-w-md text-center z-10">
                <div className="w-24 h-24 bg-gradient-to-tr from-[var(--primary-accent)] to-[var(--secondary-accent)] rounded-full mx-auto mb-6 flex items-center justify-center text-4xl font-bold text-white">
                    SM
                </div>
                <h1 className="text-2xl font-bold mb-2">Saurabh Mall</h1>
                <p className="text-[var(--text-muted)] mb-8">Data Engineer | AI Developer</p>

                <div className="space-y-4">
                    {links.map((link, index) => (
                        <a
                            key={index}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-3 p-4 rounded-xl bg-[var(--surface-color)] hover:bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:border-[var(--primary-accent)] transition-all transform hover:-translate-y-1"
                        >
                            <span className="text-xl">{link.icon}</span>
                            <span className="font-medium">{link.name}</span>
                        </a>
                    ))}
                </div>

                <div className="mt-8">
                    <Link to="/" className="text-sm text-[var(--text-muted)] hover:text-white transition-colors">
                        Back to Portfolio
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Links;
