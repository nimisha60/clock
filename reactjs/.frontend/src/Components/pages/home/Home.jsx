import React from 'react'
import './home.css'
import logo from "../../assets/logo.png";
import logo from "../../assets/logo.png";
import logo from "../../assets/logo.png";
import logo from "../../assets/logo.png";
import logo from "../../assets/logo.png";
import logo from "../../assets/logo.png";


const Home = () => {
    return (
        <>



            <div className='HOME'>
                <h1>Deploy Painlessly,</h1>
                <h1>Scale Infinitely</h1>
            </div>
            <div >
                <p>Say goodbye to deployment hassles. With Zeabur,</p>
                <p>bring your coding genius to life swiftly and smoothly.</p>
            </div>
            <div className='btn'>
                <button>Get started</button>
            </div>
            <div>
                <p>Building to help talented teams build</p>

            </div>
            <div className="companies">


                <div className="company">
                    <img src={logo} alt="logo" />
                    <p>AFFINE</p>
                </div>


                <div className="company">
                    <img src={logo} alt="logo" />
                    <p>Bytebase</p>
                </div>

                <div className="company">
                    <img src={logo} alt="logo" />
                    <p>FealBit</p>
                </div>

                <div className="company">
                    <img src={logo} alt="logo" />
                    <p>Kanaries</p>
                </div>

                <div className="company">
                    <img src={logo} alt="logo" />
                    <p>MiraclePlus</p>
                </div>

                <div className="company">
                    <img src={logo} alt="logo" />
                    <p>Polish</p>
                </div>

                <div className="company">
                    <img src={logo} alt="logo" />
                    <p>Podwise</p>
                </div>

                <div className="company">
                    <img src={logo} alt="logo" />
                    <p>Loro</p>
                </div>

                <div className="company">
                    <img src={logo} alt="logo" />
                    <p>Limit</p>
                </div>

            </div>
        </>
    )
}

export default Home




















import React from "react";
import "./Home.css";

const Home = () => {
    const companies = [
        "AFFINE",
        "Bytebase",
        "FeatBit",
        "Kanaries Data",
        "MIRACLEPLUS",
        "Polish Design",
        "Podwise",
        "Loro",
        "LIMIT",
    ];

    return (
        <div className="home">
            {/* Navbar */}
            <nav className="navbar">
                <div className="logo">zeabur</div>

                <ul className="nav-links">
                    <li>Pricing</li>
                    <li>Docs</li>
                    <li>Templates</li>
                    <li>Dashboard</li>
                </ul>

                <button className="login-btn">Login</button>
            </nav>

            {/* Hero Section */}
            <section className="hero">
                <div className="badge">
                    <span>New</span>
                    Configure Budget for Each Project →
                </div>

                <h1>
                    Deploy Painlessly,
                    <br />
                    Scale Infinitely
                </h1>

                <p>
                    Say goodbye to deployment hassles. With Zeabur,
                    <br />
                    bring your coding genius to life swiftly and smoothly.
                </p>

                <button className="cta-btn">Get Started</button>

                {/* Companies */}
                <div className="companies">
                    <p>Building to help talented teams build</p>

                    <div className="company-grid">
                        {companies.map((company, index) => (
                            <div key={index} className="company">
                                {company}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Feature Section */}
            <section className="feature-section">
                <div className="feature-left">
                    <h4>Deploy Instantly</h4>

                    <h2>No Dockerfile needed.</h2>

                    <p>
                        Zeabur can automatically analyze the code to determine what
                        language and framework your project uses.
                    </p>

                    <button className="deploy-btn">Deploy Now</button>
                </div>

                <div className="feature-right">
                    <div className="terminal-line">
                        <span>🐙</span> git push origin main
                    </div>

                    <div className="terminal-line">
                        <span>🟪</span> Framework detected: Next.js
                    </div>

                    <div className="terminal-line">
                        <span>🌐</span> Website is online!
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;

mport React from "react";
import "./Home.css";

const Home = () => {
    const companies = [
        "AFFINE",
        "Bytebase",
        "FeatBit",
        "Kanaries Data",
        "MIRACLEPLUS",
        "Polish Design",
        "Podwise",
        "Loro",
        "LIMIT",
    ];

    return (
        <div className="home">
            {/* Navbar */}
            <nav className="navbar">
                <div className="logo">zeabur</div>

                <ul className="nav-links">
                    <li>Pricing</li>
                    <li>Docs</li>
                    <li>Templates</li>
                    <li>Dashboard</li>
                </ul>

                <button className="login-btn">Login</button>
            </nav>

            {/* Hero Section */}
            <section className="hero">
                <div className="badge">
                    <span>New</span>
                    Configure Budget for Each Project →
                </div>

                <h1>
                    Deploy Painlessly,
                    <br />
                    Scale Infinitely
                </h1>

                <p>
                    Say goodbye to deployment hassles. With Zeabur,
                    <br />
                    bring your coding genius to life swiftly and smoothly.
                </p>

                <button className="cta-btn">Get Started</button>

                {/* Companies */}
                <div className="companies">
                    <p>Building to help talented teams build</p>

                    <div className="company-grid">
                        {companies.map((company, index) => (
                            <div key={index} className="company">
                                {company}
                            </div>
                        ))}
                    </div>
                </div>
            </section>


        </div>
    );
};

export default Home


