import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
    const projects = [
        {
            title: 'Chronic Disease Prediction',
            description: 'A web app predicting diabetes, heart disease, and Parkinson’s using ML models. Features a Streamlit UI and Airtable integration for user feedback.',
            tech: ['Python', 'Streamlit', 'ML Models', 'Airtable'],
            github: 'https://github.com/SaurabhMall12/Disease_pred',
            demo: null, // Add demo link if available
            image: '/chronic.png'
        },
        {
            title: 'Spotify Azure Data Engineering',
            description: 'End-to-end data pipeline using Azure ecosystem. Ingests, transforms, and analyzes Spotify data with Bronze, Silver, and Gold layers.',
            tech: ['Azure SQL', 'ADF', 'Databricks', 'PySpark', 'Delta Live Tables'],
            github: 'https://github.com/SaurabhMall12/Spoyify-azure',
            demo: null,
            image: '/spotify-azure.png'
        },
        {
            title: 'Customer Data Analysis',
            description: 'Exploratory Data Analysis (EDA) on retail customer data to identify segments and improve inventory insights.',
            tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
            github: 'https://github.com/SaurabhMall12/-Retail-Sales-Data-Analysis-Project',
            demo: null,
            image: '/customer.png'
        }
    ];

    return (
        <section id="projects" className="section">
            <div className="container">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    My <span className="text-gradient">Projects</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="glass-card group relative overflow-hidden"
                        >
                            {/* Image Placeholder */}
                            <div className="h-48 mb-4 rounded-lg overflow-hidden bg-gray-900 flex items-center justify-center">
                                {project.image ? (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span className="text-gray-500 text-sm">Project Preview</span>
                                )}
                            </div>


                            <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                            <p className="text-[var(--text-muted)] text-sm mb-4 line-clamp-3">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="text-xs bg-[var(--glass-border)] px-2 py-1 rounded-full text-[var(--primary-accent)]">
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-4">
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-sm hover:text-[var(--primary-accent)] transition-colors"
                                >
                                    <FaGithub /> Github-Repo
                                </a>
                                {project.demo && (
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm hover:text-[var(--primary-accent)] transition-colors"
                                    >
                                        <FaExternalLinkAlt /> Live Demo
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
