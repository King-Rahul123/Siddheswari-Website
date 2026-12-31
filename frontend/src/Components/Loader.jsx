import "../CSS/Loader.css";

export default function Loader({ message }) {
    return (
        <div
            className="pharma-loader"
            role="status"
            aria-live="polite"
        >
            {/* Background Effects */}
            <div className="pharma-grid"></div>
            <div className="pharma-glow pharma-glow-one"></div>
            <div className="pharma-glow pharma-glow-two"></div>

            <div className="pharma-content">

                {/* Brand Name */}
                <div className="pharma-brand">
                    <i className="fas fa-staff-snake"></i>

                    <h1>SIDDHESWARI</h1>

                    <p>MEDICAL DISTRIBUTORS</p>
                </div>

                {/* Pharmaceutical Animation */}
                <div className="pharma-scene">

                    {/* Molecular Orbits */}
                    <div className="pharma-orbit orbit-one">
                        <span></span>
                    </div>

                    <div className="pharma-orbit orbit-two">
                        <span></span>
                    </div>

                    <div className="pharma-orbit orbit-three">
                        <span></span>
                    </div>

                    {/* Floating Medical Symbols */}
                    <span className="medical-cross cross-one">+</span>
                    <span className="medical-cross cross-two">+</span>
                    <span className="medical-cross cross-three">+</span>
                    <span className="medical-cross cross-four">+</span>

                    {/* Animated Capsule */}
                    <div className="pharma-capsule">

                        <div className="capsule-half capsule-top"></div>

                        <div className="capsule-particles">
                            {Array.from({ length: 20 }).map((_, i) => (
                                <i
                                    key={i}
                                    style={{
                                        "--x": `${Math.cos(i * Math.PI / 10) * (28 + (i % 4) * 9)}px`,
                                        "--y": `${Math.sin(i * Math.PI / 10) * (28 + (i % 4) * 9)}px`,
                                        "--delay": `${(i % 5) * 0.04}s`,
                                    }}
                                />
                            ))}
                        </div>

                        <div className="capsule-half capsule-bottom"></div>

                    </div>
                </div>

                {/* ECG Heartbeat */}
                <div className="pharma-heartbeat">
                    <svg viewBox="0 0 280 60">
                        <path
                            className="heartbeat-track"
                            d="M0 32 H75 L88 20 L100 45 L120 5 L138 54 L153 32 H280"
                        />

                        <path
                            className="heartbeat-line"
                            d="M0 32 H75 L88 20 L100 45 L120 5 L138 54 L153 32 H280"
                        />
                    </svg>
                </div>

                {/* Loading Message */}
                <div className="pharma-message">
                    {message || "Preparing your experience"}

                    <span className="pharma-dots">
                        <i></i>
                        <i></i>
                        <i></i>
                    </span>
                </div>

                {/* Animated Loading Bar */}
                <div className="pharma-progress">
                    <div></div>
                </div>

                {/* Brand Tagline */}
                <p className="pharma-tagline">
                    Quality Medicines
                    <span> • </span>
                    Trusted Distribution
                </p>

            </div>
        </div>
    );
}