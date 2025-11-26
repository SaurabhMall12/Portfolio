import React from 'react';

const About = () => {
    return (
        <section id="about" className="section bg-[var(--surface-color)]">
            <div className="container">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    About <span className="text-gradient">Me</span>
                </h2>

                <div className="flex flex-col md:flex-row items-center gap-10">
                    {/* Image Placeholder */}
                    <div className="w-full md:w-1/3">
                        <div className="aspect-square rounded-2xl overflow-hidden bg-[var(--glass-bg)] border border-[var(--glass-border)] flex items-center justify-center relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--primary-accent)] to-[var(--secondary-accent)] opacity-10"></div>
                            <img
                                src="/MY_IMAGE_PRO.png"
                                alt="Profile Image"
                                className="w-full h-full object-cover"
                            />
                        </div>

                    </div>

                    {/* Content */}
                    <div className="w-full md:w-2/3">
                        <p className="text-lg text-[var(--text-muted)] mb-6">
                            I am a Computer Science graduate with a passion for data and intelligence. My journey involves building predictive systems, engineering robust data pipelines, and creating full-stack applications that solve real-world problems.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { title: "Machine Learning", desc: "Experience building predictive systems for healthcare and customer analytics." },
                                { title: "Data Engineering", desc: "Proficient in Azure pipelines (ADF, Databricks) and end-to-end data flows." },
                                { title: "Full Stack", desc: "MERN stack developer with a knack for clean, responsive UIs." },
                                { title: "Achievements", desc: "Hackathon finalist and active contributor to open-source projects." }
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className="glass-card p-4"
                                >
                                    <h3 className="text-xl font-bold text-[var(--primary-accent)] mb-2">{item.title}</h3>
                                    <p className="text-sm text-[var(--text-muted)]">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
