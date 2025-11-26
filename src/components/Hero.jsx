import React from 'react';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Background Glow */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--primary-accent)] rounded-full mix-blend-screen filter blur-[128px] opacity-20 animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--secondary-accent)] rounded-full mix-blend-screen filter blur-[128px] opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>

            <div className="container w-full text-center z-10">
                <div>
                    <h2 className="text-xl md:text-2xl text-[var(--primary-accent)] mb-4 font-medium">Hello, I'm</h2>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                    <span className="text-gradient">Saurabh Mall</span>
                </h1>

                <h3 className="text-2xl md:text-4xl text-[var(--text-muted)] mb-8">
                    Aspiring Data Engineer / AI Developer
                </h3>

                <p className="text-lg md:text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-10">
                    Building intelligent systems and scalable tech solutions.
                </p>

                <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <a
                        href="https://drive.google.com/file/d/1FLyOJxFsLcHzvRaXMxrVq88qx9kVrdof/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                    >
                        View Resume
                    </a>
                    <a
                        href="#contact"
                        className="btn btn-outline"
                    >
                        Contact Me
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
