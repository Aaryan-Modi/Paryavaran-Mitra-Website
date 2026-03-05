import "./Contribute.css";

export default function Contribute() {
    return (
        <main className="contribute-page">
            <section className="contribute-hero">
                <div className="contribute-container">
                    <h1 className="contribute-title">Support Our Work</h1>
                    <p className="contribute-subtitle">
                        Contribute to meaningful environmental change by helping Paryavaran Mitra.
                    </p>
                </div>
            </section>

            <section className="contribute-section">
                <div className="contribute-container">
                    <div className="contribute-grid">

                        {/* Support Us */}
                        <div className="contribute-card">
                            <h2>Support Us</h2>
                            <p className="contribute-text">
                                We rely on the generosity of individuals and organizations to continue our mission
                                of environmental education and community empowerment.
                            </p>
                            <ul className="contribute-list">
                                <li><strong>Volunteering:</strong> Join our initiatives and contribute your time and efforts to environmental action.</li>
                                <li><strong>Share Your Expertise:</strong> Offer professional skills, technical knowledge, legal support, research input, or training.</li>
                                <li><strong>Be a Communicator:</strong> Raise awareness on environmental issues within your networks.</li>
                                <li><strong>Contribute Insights:</strong> Share studies and insights to strengthen evidence-based advocacy.</li>
                                <li><strong>Write for Us:</strong> Submit articles for our bi-monthly magazine, "Paryavaran Mitra."</li>
                                <li><strong>Support the Magazine:</strong> Make a voluntary contribution to sustain our publication and outreach efforts.</li>
                            </ul>
                            <div className="contribute-donate-wrap">
                                <p>Click the <strong>Donate</strong> button in the navigation to make a financial contribution.</p>
                            </div>
                        </div>

                        {/* Internship */}
                        <div className="contribute-card contribute-card--alt">
                            <h2>Internship Programme</h2>
                            <p className="contribute-text">
                                Are you passionate about the environment and social change? Paryavaran Mitra welcomes motivated students from across the world to join us as interns and gain hands-on experience in sustainability, climate action, and environmental justice.
                            </p>

                            <div className="internship-details">
                                <h3>Who Can Apply</h3>
                                <p>Students from any discipline with an interest in environmental and social issues are encouraged to apply.</p>

                                <h3>Duration</h3>
                                <p>Internship duration and working hours are flexible and decided mutually, allowing interns to balance academic commitments while gaining practical exposure.</p>

                                <h3>How to Apply</h3>
                                <p>Interested students may email their CV and College permission letter to: <br /><strong><a href="mailto:paryavaranmitra@yahoo.com">paryavaranmitra@yahoo.com</a></strong></p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </main>
    );
}
