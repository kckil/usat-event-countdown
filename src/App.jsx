import { useState, useEffect } from "react";

const events = [
  {
    id: 1,
    name: "Easton Foundations Gator Cup",
    date: "2026-04-16",
    location: "Newberry, FL",
    icon: "🐊",
    infoUrl: "https://www.usarchery.org/events/event-information/48693",
  },
  {
    id: 2,
    name: "Salt Lake Summit",
    subtitle: "Senior / Para / 50+",
    date: "2026-05-22",
    location: "Salt Lake City, UT",
    icon: "⛰️",
    infoUrl: "https://www.usarchery.org/events/national-tournaments/usat-qualifier-series-events",
  },
  {
    id: 3,
    name: "Salt Lake Summit",
    subtitle: "Youth",
    date: "2026-05-29",
    location: "Salt Lake City, UT",
    icon: "🏔️",
    infoUrl: "https://www.usarchery.org/events/event-information/48845",
  },
  {
    id: 4,
    name: "Easton Foundations SoCal Showdown",
    date: "2026-06-19",
    location: "Chula Vista, CA",
    icon: "☀️",
    infoUrl: "https://www.usarchery.org/article/registration-opens-for-2026-easton-foundations-socal-showdown-in-chula-vista",
  },
  {
    id: 5,
    name: "Rebel Gear Buckeye Classic",
    date: "2026-07-17",
    location: "Dublin, OH",
    icon: "🍀",
    infoUrl: "https://www.usarchery.org/events/national-tournaments/usat-qualifier-series-events",
  },
  {
    id: 6,
    name: "WIAWIS USA Archery JOAD Target Nationals",
    date: "2026-07-22",
    location: "Lincoln, NE",
    icon: "🎯",
    infoUrl: "https://www.usarchery.org/events/national-tournaments/joad-target-nationals-and-joad-us-open",
  },
  {
    id: 7,
    name: "USA Archery Target Nationals & U.S. Open",
    date: "2026-08-12",
    location: "Springfield, MO",
    icon: "🏆",
    infoUrl: "https://www.usarchery.org/events/national-tournaments/outdoor-nationals",
  },
];

function getCountdown(dateStr) {
  const now = new Date();
  const target = new Date(dateStr + "T00:00:00");
  const diffMs = target - now;
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  const diffWeeks = diffDays / 7;
  return {
    passed: diffMs < 0,
    days: Math.ceil(diffDays),
    weeks: diffWeeks,
  };
}

function CountdownBadge({ value, label, gold }) {
  return (
    <div
      style={{
        background: gold
          ? "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)"
          : "rgba(0,85,150,0.35)",
        border: gold ? "1px solid #FFD700" : "1px solid rgba(0,85,150,0.6)",
        borderRadius: "10px",
        padding: "10px 16px",
        textAlign: "center",
        minWidth: "90px",
        flex: 1,
      }}
    >
      <div
        style={{
          fontFamily: "'Bebas Neue', 'Impact', sans-serif",
          fontSize: String(value).length > 4 ? "1.45rem" : "2rem",
          lineHeight: 1,
          color: gold ? "#1a1a2e" : "#FFD700",
          letterSpacing: "0.02em",
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily: "'Rajdhani', 'Trebuchet MS', sans-serif",
          fontSize: "0.65rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: gold ? "#1a1a2e" : "rgba(255,215,0,0.7)",
          marginTop: "2px",
          fontWeight: 600,
        }}
      >
        {label}
      </div>
    </div>
  );
}

function EventCard({ event, index }) {
  const [countdown, setCountdown] = useState(getCountdown(event.date));

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdown(event.date));
    }, 60000);
    return () => clearInterval(timer);
  }, [event.date]);

  const dateObj = new Date(event.date + "T00:00:00");
  const formattedDate = dateObj.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const isPast = countdown.passed;
  const totalDays = isPast ? 0 : countdown.days;
  const wholeWeeks = isPast ? "—" : Math.floor(totalDays / 7);
  const remainderDays = isPast ? "—" : totalDays % 7;
  const daysDisplay = isPast ? "—" : totalDays;

  return (
    <div
      style={{
        background: isPast
          ? "rgba(30,30,50,0.4)"
          : "linear-gradient(135deg, rgba(0,25,60,0.95) 0%, rgba(0,50,100,0.85) 100%)",
        border: isPast
          ? "1px solid rgba(100,100,130,0.3)"
          : "1px solid rgba(0,85,150,0.7)",
        borderTop: isPast ? "2px solid rgba(100,100,130,0.4)" : "2px solid #FFD700",
        borderRadius: "14px",
        padding: "22px 20px 18px",
        position: "relative",
        opacity: isPast ? 0.55 : 1,
        transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease, border-color 0.25s ease",
        cursor: "default",
        boxShadow: isPast
          ? "none"
          : "0 4px 24px rgba(0,85,150,0.25), inset 0 1px 0 rgba(255,255,255,0.06)",
        animation: `fadeSlideIn 0.4s ease both`,
        animationDelay: `${index * 0.07}s`,
      }}
      onMouseEnter={(e) => {
        if (!isPast) {
          e.currentTarget.style.transform = "translateY(-6px) scale(1.03)";
          e.currentTarget.style.boxShadow =
            "0 16px 48px rgba(0,85,150,0.55), 0 0 20px rgba(255,215,0,0.12), inset 0 1px 0 rgba(255,255,255,0.08)";
          e.currentTarget.style.borderColor = "rgba(255,215,0,0.6)";
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = isPast
          ? "none"
          : "0 4px 24px rgba(0,85,150,0.25), inset 0 1px 0 rgba(255,255,255,0.06)";
        e.currentTarget.style.borderColor = isPast
          ? "rgba(100,100,130,0.3)"
          : "rgba(0,85,150,0.7)";
      }}
    >
      {isPast && (
        <div
          style={{
            position: "absolute",
            top: "12px",
            right: "14px",
            background: "rgba(80,80,100,0.6)",
            color: "rgba(180,180,200,0.8)",
            fontSize: "0.6rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            padding: "3px 8px",
            borderRadius: "4px",
            fontFamily: "'Rajdhani', 'Trebuchet MS', sans-serif",
            fontWeight: 700,
          }}
        >
          Completed
        </div>
      )}

      <div style={{ display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: "14px" }}>
        <div style={{ fontSize: "1.8rem", lineHeight: 1, marginTop: "2px" }}>{event.icon}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3
            style={{
              fontFamily: "'Rajdhani', 'Trebuchet MS', sans-serif",
              fontSize: "1.05rem",
              fontWeight: 700,
              color: isPast ? "rgba(180,190,210,0.7)" : "#e8f0ff",
              margin: 0,
              lineHeight: 1.2,
              letterSpacing: "0.02em",
            }}
          >
            {event.name}
          </h3>
          {event.subtitle && (
            <div
              style={{
                fontFamily: "'Rajdhani', 'Trebuchet MS', sans-serif",
                fontSize: "0.78rem",
                color: isPast ? "rgba(140,150,170,0.7)" : "#FFD700",
                marginTop: "2px",
                letterSpacing: "0.06em",
                fontWeight: 600,
              }}
            >
              {event.subtitle}
            </div>
          )}
          <div
            style={{
              fontFamily: "'Rajdhani', 'Trebuchet MS', sans-serif",
              fontSize: "0.8rem",
              color: isPast ? "rgba(120,130,150,0.7)" : "rgba(180,200,230,0.85)",
              marginTop: "4px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              flexWrap: "wrap",
            }}
          >
            <span>📅 {formattedDate}</span>
            <span style={{ opacity: 0.4 }}>•</span>
            <span>📍 {event.location}</span>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
        <CountdownBadge value={isPast ? "—" : `${wholeWeeks}w ${remainderDays}d`} label="Weeks Away" gold={!isPast} />
        <CountdownBadge value={daysDisplay} label="Days Away" gold={false} />
      </div>

      <a
        href={event.infoUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "5px",
          background: isPast
            ? "rgba(60,60,80,0.4)"
            : "rgba(0,85,150,0.5)",
          border: isPast
            ? "1px solid rgba(80,80,100,0.4)"
            : "1px solid rgba(0,85,150,0.8)",
          color: isPast ? "rgba(140,150,170,0.7)" : "#93c5fd",
          fontSize: "0.75rem",
          fontFamily: "'Rajdhani', 'Trebuchet MS', sans-serif",
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          padding: "6px 14px",
          borderRadius: "6px",
          textDecoration: "none",
          transition: "all 0.15s ease",
        }}
        onMouseEnter={(e) => {
          if (!isPast) {
            e.currentTarget.style.background = "rgba(0,85,150,0.8)";
            e.currentTarget.style.color = "#fff";
          }
        }}
        onMouseLeave={(e) => {
          if (!isPast) {
            e.currentTarget.style.background = "rgba(0,85,150,0.5)";
            e.currentTarget.style.color = "#93c5fd";
          }
        }}
      >
        🔗 Event Info
      </a>
    </div>
  );
}

export default function ArcheryTracker() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const upcomingCount = events.filter((e) => !getCountdown(e.date).passed).length;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #060d1a;
          min-height: 100vh;
        }

        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes pulse-gold {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }

        .archer-app {
          min-height: 100vh;
          background:
            radial-gradient(ellipse at 20% 20%, rgba(0,85,150,0.18) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 80%, rgba(255,215,0,0.06) 0%, transparent 50%),
            linear-gradient(180deg, #050c1a 0%, #080f20 50%, #060d18 100%);
          padding: 0 0 60px;
          font-family: 'Rajdhani', 'Trebuchet MS', sans-serif;
        }

        .target-rings {
          position: fixed;
          top: -120px;
          right: -120px;
          width: 400px;
          height: 400px;
          opacity: 0.04;
          pointer-events: none;
        }
      `}</style>

      <div className="archer-app">
        {/* Decorative target rings */}
        <svg className="target-rings" viewBox="0 0 400 400">
          {[180, 150, 120, 90, 60, 30].map((r, i) => (
            <circle key={i} cx="200" cy="200" r={r} fill="none" stroke="#FFD700" strokeWidth="2" />
          ))}
          <line x1="200" y1="20" x2="200" y2="380" stroke="#FFD700" strokeWidth="1" />
          <line x1="20" y1="200" x2="380" y2="200" stroke="#FFD700" strokeWidth="1" />
        </svg>

        {/* Header */}
        <header
          style={{
            background: "linear-gradient(180deg, rgba(0,0,0,0.8) 0%, rgba(0,10,30,0.6) 100%)",
            borderBottom: "1px solid rgba(255,215,0,0.2)",
            padding: "32px 20px 28px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "2px",
              background: "linear-gradient(90deg, transparent, #FFD700, #005596, #FFD700, transparent)",
            }}
          />
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              background: "rgba(255,215,0,0.1)",
              border: "1px solid rgba(255,215,0,0.3)",
              borderRadius: "20px",
              padding: "4px 14px",
              marginBottom: "14px",
            }}
          >
            <span style={{ fontSize: "0.7rem", letterSpacing: "0.2em", color: "#FFD700", fontWeight: 700, textTransform: "uppercase" }}>
              🎯 USA Archery National Circuit
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Bebas Neue', 'Impact', sans-serif",
              fontSize: "clamp(2.2rem, 6vw, 3.8rem)",
              color: "#fff",
              letterSpacing: "0.04em",
              lineHeight: 1,
              marginBottom: "6px",
            }}
          >
            2026 <span style={{ color: "#FFD700" }}>National</span> Events
          </h1>
          <p
            style={{
              color: "rgba(180,200,230,0.7)",
              fontSize: "0.9rem",
              letterSpacing: "0.08em",
              marginBottom: "16px",
            }}
          >
            Live Countdown Tracker
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                  fontSize: "2rem",
                  color: "#FFD700",
                  lineHeight: 1,
                }}
              >
                {events.length}
              </div>
              <div style={{ fontSize: "0.65rem", letterSpacing: "0.14em", color: "rgba(180,200,230,0.6)", textTransform: "uppercase" }}>
                Total Events
              </div>
            </div>
            <div style={{ width: "1px", background: "rgba(255,215,0,0.2)", margin: "0 4px" }} />
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                  fontSize: "2rem",
                  color: "#FFD700",
                  lineHeight: 1,
                  animation: upcomingCount > 0 ? "pulse-gold 3s ease-in-out infinite" : "none",
                }}
              >
                {upcomingCount}
              </div>
              <div style={{ fontSize: "0.65rem", letterSpacing: "0.14em", color: "rgba(180,200,230,0.6)", textTransform: "uppercase" }}>
                Upcoming
              </div>
            </div>
            <div style={{ width: "1px", background: "rgba(255,215,0,0.2)", margin: "0 4px" }} />
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                  fontSize: "2rem",
                  color: "rgba(140,150,170,0.8)",
                  lineHeight: 1,
                }}
              >
                {events.length - upcomingCount}
              </div>
              <div style={{ fontSize: "0.65rem", letterSpacing: "0.14em", color: "rgba(180,200,230,0.6)", textTransform: "uppercase" }}>
                Completed
              </div>
            </div>
          </div>
        </header>

        {/* Grid */}
        <main
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "32px 16px 0",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
              gap: "16px",
            }}
          >
            {events.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </div>

          {/* Last updated */}
          <p
            style={{
              textAlign: "center",
              marginTop: "28px",
              fontSize: "0.72rem",
              color: "rgba(120,140,170,0.55)",
              letterSpacing: "0.08em",
            }}
          >
            Last updated: {currentTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
            {" · "}
            Countdowns update every minute
          </p>
        </main>

        {/* Footer */}
        <footer
          style={{
            maxWidth: "1100px",
            margin: "40px auto 0",
            padding: "24px 16px 0",
            borderTop: "1px solid rgba(0,85,150,0.3)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <a
            href="https://www.google.com/search?q=https://www.usarchery.org/events/calendar"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "linear-gradient(135deg, rgba(0,85,150,0.4) 0%, rgba(0,60,120,0.4) 100%)",
              border: "1px solid rgba(0,85,150,0.6)",
              color: "#93c5fd",
              fontSize: "0.85rem",
              fontFamily: "'Rajdhani', 'Trebuchet MS', sans-serif",
              fontWeight: 600,
              letterSpacing: "0.06em",
              padding: "10px 20px",
              borderRadius: "8px",
              textDecoration: "none",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, rgba(0,85,150,0.7) 0%, rgba(0,60,120,0.7) 100%)";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, rgba(0,85,150,0.4) 0%, rgba(0,60,120,0.4) 100%)";
              e.currentTarget.style.color = "#93c5fd";
            }}
          >
            🔗 View Official USA Archery Events Calendar
          </a>

          <a
            href="https://skyvalleyarcheryacademy.wordpress.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "rgba(255,215,0,0.75)",
              fontSize: "0.82rem",
              fontFamily: "'Rajdhani', 'Trebuchet MS', sans-serif",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textDecoration: "none",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#FFD700"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,215,0,0.75)"; }}
          >
            🏹 Created by Sky Valley Archery Academy
          </a>

          <p style={{ fontSize: "0.65rem", color: "rgba(100,110,130,0.5)", letterSpacing: "0.1em", marginTop: "4px" }}>
            © 2026 · All event dates subject to change · Verify with official USA Archery calendar
          </p>
        </footer>
      </div>
    </>
  );
}