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

            <section className="about-section about-section--history">
                <div className="about-container">
                    <h2>Our History</h2>
                    <div className="about-history-content">
                        <p>
                            From a small village of Ranjitnagar in Ghoghamba Taluka of Panchmahal district, where farmers and local residents struggled with harsh consequences of unchecked industrial pollution, rose a legal fight that ultimately took the shape of a formal organisation. Since 1989, Gujarat Fluorochemicals Ltd. (GFL), which had been manufacturing refrigerator gases HCFC-22, was found releasing excessive fluoride into the air, water, and soil. Fluoride contamination made groundwater unsafe to drink, and air emissions damaged crops and vegetation. All of these threatened the livelihood of the villagers, and the poor and marginalised communities sought justice. They approached the Gujarat High Court with a Public Interest Litigation (PIL), SCA 5280/1995, against GFL.
                        </p>
                        <p>
                            The court directed the petitioners to form an expert committee to assess the environmental damage. With the support of Centre for Social Justice (CSJ), a four-member committee was constituted. The committee confirmed GFL's involvement in the environmental damage. However, lacking the concrete scientific evidence, the court closed the case by directing it to the Gujarat Pollution Control Board for further scientific evaluation and necessary actions. This had lasting impact on the sentiments, rights and lives of the villagers. In light of the deprivation of their right to healthy living, and right to life and liberty, <strong>Paryavaran Mitra was born in 1997</strong>, as an organisation that would provide scientific, legal and organisational support to defend their rights.
                        </p>
                        <p>
                            In 2001, it became an independent entity carrying forward their mission of systematically working towards environmental issues, supporting legal actions, monitoring harmful developmental activities, and raising public awareness about the environmental justice.
                        </p>
                        <p>
                            On 1 May, 2015, the organisation became fully autonomous organisation, classified as a "trust" with its own governance and financial structures, formally registered with the Regd no. E/20934/Ahmedabad.
                        </p>
                        <p>
                            What began as a fight for clean water, clean air, and dignity, has grown into a movement for environmental justice in Gujarat. Paryavaran Mitra, today, stands as an inspiration for driving social change and establishing a welfare-oriented governance.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}
