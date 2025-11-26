import React, { useRef, useState } from 'react';
import { FaEnvelope, FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';
import emailjs from "@emailjs/browser";

const Contact = () => {
    const formRef = useRef();
    const [status, setStatus] = useState("");

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus("Sending...");

        emailjs
            .sendForm(
                "service_wrihcef",          // your service ID
                "template_80ijg03",         // your template ID
                formRef.current,
                { publicKey: "FFa_YmKFqXBf8a5m_" } // your public key
            )
            .then(
                () => {
                    setStatus("Message sent successfully!");
                    formRef.current.reset();
                },
                (error) => {
                    setStatus("Failed to send message. Try again.");
                    console.error(error);
                }
            );
    };

    return (
        <section id="contact" className="section">
            <div className="container">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    Get In <span className="text-gradient">Touch</span>
                </h2>

                <div className="flex flex-col md:flex-row gap-10 max-w-4xl mx-auto">
                    {/* Contact Info */}
                    <div className="w-full md:w-1/2">
                        <h3 className="text-2xl font-bold mb-4">Let's Connect</h3>
                        <p className="text-[var(--text-muted)] mb-8">
                            I'm currently open to new opportunities in Data Engineering and AI. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                        </p>

                        <div className="space-y-4">
                            <a
                                href="mailto:prashantvishen5@gmail.com"
                                className="flex items-center gap-3 text-[var(--text-muted)] hover:text-[var(--primary-accent)] transition-colors"
                            >
                                <FaEnvelope className="text-xl" />
                                prashantvishen5@gmail.com
                            </a>
                            <a
                                href="https://www.linkedin.com/in/saurabh-mall-652105231/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-[var(--text-muted)] hover:text-[var(--primary-accent)] transition-colors"
                            >
                                <FaLinkedin className="text-xl" />
                                LinkedIn
                            </a>
                            <a
                                href="https://github.com/SaurabhMall12"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-[var(--text-muted)] hover:text-[var(--primary-accent)] transition-colors"
                            >
                                <FaGithub className="text-xl" />
                                GitHub
                            </a>

                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="w-full md:w-1/2">
                        <form
                            ref={formRef}
                            onSubmit={sendEmail}
                            className="glass-card space-y-4"
                        >
                            <div>
                                <label className="block text-sm font-medium mb-1">Name</label>
                                <input
                                    type="text"
                                    name="user_name"
                                    required
                                    className="w-full bg-[var(--bg-color)] border border-[var(--glass-border)] rounded-lg p-3 focus:border-[var(--primary-accent)] outline-none text-white"
                                    placeholder="Your Name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Email</label>
                                <input
                                    type="email"
                                    name="user_email"
                                    required
                                    className="w-full bg-[var(--bg-color)] border border-[var(--glass-border)] rounded-lg p-3 focus:border-[var(--primary-accent)] outline-none text-white"
                                    placeholder="your@email.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Message</label>
                                <textarea
                                    rows="4"
                                    name="message"
                                    required
                                    className="w-full bg-[var(--bg-color)] border border-[var(--glass-border)] rounded-lg p-3 focus:border-[var(--primary-accent)] outline-none text-white"
                                    placeholder="Your Message"
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary w-full">
                                Send Message
                            </button>

                            {status && (
                                <p className="text-sm text-gray-400 mt-2">{status}</p>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
