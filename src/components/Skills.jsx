import React from 'react';
import { FaPython, FaDatabase, FaCode, FaTools, FaCloud, FaMicrosoft, FaChartBar, FaGitAlt } from 'react-icons/fa';
import { SiApachespark, SiPandas, SiNumpy, SiScikitlearn, SiDatabricks } from 'react-icons/si';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Languages',
            icon: <FaCode />,
            skills: [
                { name: 'Python', icon: <FaPython /> },
                { name: 'SQL', icon: <FaDatabase /> },
                { name: 'C++', icon: <FaCode /> }, // Using FaCode as generic for C++
            ]
        },
        {
            title: 'Frameworks & Libraries',
            icon: <FaTools />,
            skills: [
                { name: 'PySpark', icon: <SiApachespark /> },
                { name: 'Pandas', icon: <SiPandas /> },
                { name: 'NumPy', icon: <SiNumpy /> },
                { name: 'Scikit-Learn', icon: <SiScikitlearn /> },
            ]
        },
        {
            title: 'Cloud & Tools',
            icon: <FaCloud />,
            skills: [
                { name: 'Azure ADF', icon: <FaMicrosoft /> },
                { name: 'Databricks', icon: <SiDatabricks /> },
                { name: 'Power BI', icon: <FaChartBar /> },
                { name: 'MySQL', icon: <FaDatabase /> },
                { name: 'Git/GitHub', icon: <FaGitAlt /> },
            ]
        }
    ];

    return (
        <section id="skills" className="section bg-[var(--surface-color)]">
            <div className="container">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    Technical <span className="text-gradient">Skills</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {skillCategories.map((category, index) => (
                        <div
                            key={index}
                            className="glass-card"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <span className="text-2xl text-[var(--primary-accent)]">{category.icon}</span>
                                <h3 className="text-xl font-bold">{category.title}</h3>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {category.skills.map((skill, i) => (
                                    <div key={i} className="flex items-center gap-2 text-[var(--text-muted)] hover:text-white transition-colors">
                                        <span className="text-lg text-[var(--secondary-accent)]">{skill.icon}</span>
                                        <span className="text-sm">{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
