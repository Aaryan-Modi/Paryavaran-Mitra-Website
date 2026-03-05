import "./About.css";

export default function About() {
    return (
        <main className="about-page">
            <section className="about-hero">
                <div className="about-container">
                    <h1 className="about-title">About Paryavaran Mitra</h1>
                    <p className="about-subtitle">Working on socio-economic and environmental issues since 1997.</p>
                </div>
            </section>

            <section className="about-section">
                <div className="about-container">
                    <h2>Introduction</h2>
                    <p>
                        Paryavaran Mitra is a Gujarat-based non-profit organization (Regd No.: E/20934/Ahmedabad) working on socio-economic and environmental issues. Founded in 1997 as an enviro-legal initiative, it became an autonomous institution in 2015.
                    </p>
                    <p>
                        The organization advances environmental governance in Gujarat by promoting public participation, sustainable development, and environmental awareness. It has supported key Public Interest Litigations for over two decades.
                    </p>
                    <p>
                        Internationally, Paryavaran Mitra serves as an observer organization to the UNEP (United Nations Environment Programme) and UNFCCC (United Nations Framework Convention on Climate Change), and participates in global climate negotiations. In 2018, it received Special Consultative Status from ECOSOC (Economic and Social Council), strengthening its role in international environmental action.
                    </p>
                </div>
            </section>

            <section className="about-section about-section--alt">
                <div className="about-container">
                    <div className="about-grid">
                        <div className="about-card">
                            <h3>Our Vision</h3>
                            <p>To create a sustainable and climate resilient society.</p>
                        </div>
                        <div className="about-card">
                            <h3>Our Mission</h3>
                            <p>Striving for sustained and inclusive economic growth, social development, and environmental protection.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-section">
                <div className="about-container">
                    <h2>Our Objectives</h2>
                    <ul className="about-list">
                        <li>To promote environment education and awareness among youth, women and civil society to sensitise them on environmental issues and take collective action.</li>
                        <li>To promote inclusive participation in environmental governance where individuals, voluntary organizations, academic institutions, experts and other stakeholders contribute together in environmental decision-making.</li>
                        <li>To empower communities and strengthen the local networks by jointly and effectively working towards the redressal of local environmental issues.</li>
                        <li>To support access to environmental justice by assisting communities in coping and adapting with environmental issues, and in raising their concerns legally.</li>
                        <li>To support effective enforcement of environmental protection laws and encourage the adoption of social audit systems.</li>
                    </ul>
                </div>
            </section>
        </main>
    );
}
