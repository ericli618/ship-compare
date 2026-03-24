"use client";

export default function Home() {
  return (
    <main
      className="relative min-h-screen overflow-hidden grid-overlay"
      style={{ background: "#0b0d10" }}
    >
      {/* Ambient gradient orb */}
      <div
        className="pointer-events-none absolute"
        style={{
          top: "10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "700px",
          height: "400px",
          background:
            "radial-gradient(ellipse at center, rgba(228,161,53,0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Top nav bar */}
      <nav
        className="animate-fade-in relative z-10 flex items-center justify-between px-8 py-6"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="flex items-center gap-3">
          {/* Container icon */}
          <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
            <rect
              x="1"
              y="3"
              width="26"
              height="14"
              rx="1.5"
              stroke="#e4a135"
              strokeWidth="1.5"
            />
            <line
              x1="9"
              y1="3"
              x2="9"
              y2="17"
              stroke="#e4a135"
              strokeWidth="1"
              strokeOpacity="0.5"
            />
            <line
              x1="19"
              y1="3"
              x2="19"
              y2="17"
              stroke="#e4a135"
              strokeWidth="1"
              strokeOpacity="0.5"
            />
            <line
              x1="1"
              y1="10"
              x2="27"
              y2="10"
              stroke="#e4a135"
              strokeWidth="1"
              strokeOpacity="0.3"
            />
            <circle cx="4" cy="17" r="2" fill="#e4a135" fillOpacity="0.7" />
            <circle cx="24" cy="17" r="2" fill="#e4a135" fillOpacity="0.7" />
          </svg>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.25rem",
              fontWeight: 700,
              letterSpacing: "0.02em",
              color: "#f0ede8",
            }}
          >
            ship<span style={{ color: "#e4a135" }}>.</span>compare
          </span>
        </div>

        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "#6b7280",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          Private Beta · 2025
        </div>
      </nav>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 pt-16 pb-24 text-center">
        {/* Status badge */}
        <div
          className="animate-fade-up animate-pulse-amber mb-10 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
          style={{
            background: "rgba(228, 161, 53, 0.08)",
            border: "1px solid rgba(228, 161, 53, 0.25)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            letterSpacing: "0.14em",
            color: "#e4a135",
            textTransform: "uppercase",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "#e4a135",
              display: "inline-block",
            }}
          />
          Coming Soon
        </div>

        {/* Main headline */}
        <h1
          className="animate-fade-up delay-100"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "clamp(3.5rem, 10vw, 8rem)",
            lineHeight: 0.92,
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
            color: "#f0ede8",
            maxWidth: "900px",
          }}
        >
          Find Your
          <br />
          <span style={{ color: "#e4a135" }}>Best Rate.</span>
          <br />
          Ship with
          <br />
          Confidence.
        </h1>

        {/* Tagline */}
        <p
          className="animate-fade-up delay-200 mt-8"
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 300,
            fontSize: "1.15rem",
            lineHeight: 1.6,
            color: "#9ca3af",
            maxWidth: "480px",
            letterSpacing: "0.01em",
          }}
        >
          Compare international freight rates.
          <br />
          Find the best shipping partner.
        </p>

        {/* Shipping route SVG */}
        <div
          className="animate-fade-in delay-300 my-14 w-full"
          style={{ maxWidth: "600px" }}
        >
          <svg
            viewBox="0 0 600 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: "100%", overflow: "visible" }}
          >
            {/* Route path */}
            <path
              className="route-line"
              d="M 60 60 C 150 20, 250 100, 300 60 C 350 20, 450 100, 540 60"
              stroke="#e4a135"
              strokeWidth="1.5"
              strokeOpacity="0.6"
              fill="none"
            />
            {/* Secondary route */}
            <path
              className="route-line"
              d="M 60 60 C 160 90, 260 30, 300 60 C 340 90, 440 30, 540 60"
              stroke="#e4a135"
              strokeWidth="1"
              strokeOpacity="0.2"
              fill="none"
              style={{ animationDelay: "0.8s" }}
            />

            {/* Origin port */}
            <circle cx="60" cy="60" r="5" fill="#e4a135" fillOpacity="0.9" />
            <circle
              cx="60"
              cy="60"
              r="12"
              stroke="#e4a135"
              strokeWidth="1"
              strokeOpacity="0.3"
              fill="none"
            />

            {/* Midpoint */}
            <circle cx="300" cy="60" r="3" fill="#e4a135" fillOpacity="0.5" />
            <circle
              className="route-dot"
              cx="300"
              cy="60"
              r="8"
              stroke="#e4a135"
              strokeWidth="1"
              strokeOpacity="0.4"
              fill="none"
              style={{ animationDelay: "1.5s" }}
            />

            {/* Destination port */}
            <circle cx="540" cy="60" r="5" fill="#e4a135" fillOpacity="0.9" />
            <circle
              cx="540"
              cy="60"
              r="12"
              stroke="#e4a135"
              strokeWidth="1"
              strokeOpacity="0.3"
              fill="none"
            />

            {/* Port labels */}
            <text
              x="60"
              y="88"
              textAnchor="middle"
              fill="#6b7280"
              fontSize="9"
              fontFamily="var(--font-mono)"
              letterSpacing="1.5"
            >
              SHANGHAI
            </text>
            <text
              x="540"
              y="88"
              textAnchor="middle"
              fill="#6b7280"
              fontSize="9"
              fontFamily="var(--font-mono)"
              letterSpacing="1.5"
            >
              LOS ANGELES
            </text>

            {/* Rate bubble */}
            <rect
              x="255"
              y="22"
              width="90"
              height="24"
              rx="4"
              fill="rgba(228,161,53,0.1)"
              stroke="rgba(228,161,53,0.3)"
              strokeWidth="1"
            />
            <text
              x="300"
              y="38"
              textAnchor="middle"
              fill="#e4a135"
              fontSize="10"
              fontFamily="var(--font-mono)"
              fontWeight="500"
            >
              $2,840 / TEU
            </text>
          </svg>
        </div>

        {/* Stats row */}
        <div
          className="animate-fade-up delay-400 mb-12 grid grid-cols-3 gap-px"
          style={{
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "8px",
            overflow: "hidden",
            maxWidth: "520px",
            width: "100%",
          }}
        >
          {[
            { value: "40+", label: "Carriers" },
            { value: "180+", label: "Trade Lanes" },
            { value: "Real-time", label: "Rate Updates" },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center py-5 px-4"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "1.6rem",
                  color: "#f0ede8",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  color: "#6b7280",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginTop: "6px",
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Email signup */}
        <form
          className="animate-fade-up delay-500 flex w-full max-w-md flex-col gap-3 sm:flex-row"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="your@company.com"
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "6px",
              padding: "12px 16px",
              color: "#f0ede8",
              fontFamily: "var(--font-body)",
              fontSize: "0.9rem",
              outline: "none",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "rgba(228,161,53,0.5)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
            }}
          />
          <button
            type="submit"
            style={{
              background: "#e4a135",
              color: "#0b0d10",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "0.95rem",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              padding: "12px 24px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "opacity 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = "0.85";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = "1";
            }}
          >
            Get Early Access
          </button>
        </form>

        <p
          className="animate-fade-up delay-600 mt-4"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            color: "#4b5563",
            letterSpacing: "0.08em",
          }}
        >
          No spam. Early access to beta. Cancel anytime.
        </p>
      </div>

      {/* Bottom bar */}
      <div
        className="animate-fade-in delay-700 absolute bottom-0 left-0 right-0 flex items-center justify-between px-8 py-4"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            color: "#4b5563",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          © 2025 ship.compare
        </span>
        <div className="flex items-center gap-6">
          {["Shanghai", "Rotterdam", "Los Angeles", "Singapore"].map(
            (port) => (
              <span
                key={port}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6rem",
                  color: "#374151",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {port}
              </span>
            )
          )}
        </div>
      </div>
    </main>
  );
}
