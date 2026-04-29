import React, { useState } from "react";
import { Link } from "react-router";
import PageHeader from "../Components/PageHeader";

function About() {
  const [expandedValue, setExpandedValue] = useState(null);
  const [expandedTeamMember, setExpandedTeamMember] = useState(null);
  const [showFullStory, setShowFullStory] = useState(false);

  const companyStats = [
    { label: "Happy Customers", value: "7,000+" },
    { label: "Products Listed", value: "500+" },
    { label: "Years in Business", value: "4+" },
    { label: "Team Members", value: "25+" },
  ];

  const values = [
    {
      id: 1,
      num: "01",
      title: "Quality First",
      shortDesc: "Every product is hand-reviewed before listing.",
      fullDesc:
        "We maintain the highest standards by personally reviewing every product. We only sell what we'd buy ourselves. This commitment ensures our customers receive only the best quality items.",
    },
    {
      id: 2,
      num: "02",
      title: "Fair Prices",
      shortDesc:
        "We negotiate directly with suppliers to pass savings on to you.",
      fullDesc:
        "Our direct supplier relationships eliminate middlemen and allow us to offer competitive prices without compromising on quality. We believe fair pricing benefits everyone.",
    },
    {
      id: 3,
      num: "03",
      title: "Fast Delivery",
      shortDesc: "Orders ship within 24 hours and arrive in 2–3 business days.",
      fullDesc:
        "Speed matters. We've optimized our fulfillment process to ensure your orders ship quickly and arrive when you need them, with tracking updates every step of the way.",
    },
    {
      id: 4,
      num: "04",
      title: "Easy Returns",
      shortDesc:
        "Changed your mind? Return any item within 30 days, no questions asked.",
      fullDesc:
        "Our hassle-free return policy means you can shop with confidence. If you're not satisfied, returning items is simple and straightforward. Your satisfaction is our priority.",
    },
  ];

  const teamMembers = [
    {
      id: 1,
      name: "Cyprian Ogari",
      role: "Founder & CEO",
      bio: "Visionary entrepreneur with 10+ years of retail experience. Passionate about making online shopping accessible and enjoyable.",
      email: "cyprian@shopeasy.com",
      image:
        "",
    },
    {
      id: 2,
      name: "Clinton Kenywa",
      role: "Head of Design",
      bio: "Creative designer with expertise in UX/UI. Ensures every pixel reflects our commitment to user experience.",
      email: "clinton@shopeasy.com",
      image:
        "",
    },
    {
      id: 3,
      name: "Okelo",
      role: "Lead Developer",
      bio: "Full-stack developer driving our technical innovation. Builds the platform that powers ShopEasy.",
      email: "okelo@shopeasy.com",
      image:
        "",
    },
    {
      id: 4,
      name: "Glen",
      role: "Customer Success",
      bio: "Customer advocate ensuring every shopper has an amazing experience. Your satisfaction is her mission.",
      email: "glen@shopeasy.com",
      image:
        "",
    },
  ];

  const toggleValue = (id) => {
    setExpandedValue(expandedValue === id ? null : id);
  };

  const toggleTeamMember = (id) => {
    setExpandedTeamMember(expandedTeamMember === id ? null : id);
  };

  return (
    <main className="page">
      <PageHeader title="About Us" subtitle="Learn the story behind ShopEasy" />
      <div className="container">
        {/* ===== 1. OUR STORY ===== */}
        <section className="about-section">
          <div className="story-layout">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                ShopEasy was founded in 2020 by a small team with one simple
                goal: make online shopping genuinely easy and enjoyable for
                everyone.
              </p>
              <p>
                We started as a team of just 5 people, and we've grown to serve
                over 7,000 happy customers across the country — all while
                staying true to our values of quality, fairness, and service.
              </p>
              {showFullStory && (
                <p
                  style={{
                    marginTop: "1rem",
                    color: "#666",
                    lineHeight: "1.6",
                  }}
                >
                  Today, ShopEasy operates with over 25 dedicated team members
                  across multiple departments. We've expanded our product
                  catalog to over 500 carefully curated items, all sourced from
                  trusted suppliers who share our commitment to quality. Our
                  state-of-the-art fulfillment center allows us to process and
                  ship orders faster than ever before.
                </p>
              )}
              <div
                style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}
              >
                <Link to="/products" className="btn btn-primary">
                  Browse Products
                </Link>
                <button
                  onClick={() => setShowFullStory(!showFullStory)}
                  style={{
                    padding: "0.75rem 1.5rem",
                    backgroundColor: "transparent",
                    border: "1px solid #8b6905",
                    color: "#7a5e0a",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontWeight: "500",
                  }}
                >
                  {showFullStory ? "Show Less" : "Read More"}
                </button>
              </div>
            </div>
            <div className="story-image">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80"
                alt="Our store team"
              />
            </div>
          </div>
        </section>

        {/* ===== STATS SECTION ===== */}
        <section className="about-section">
          <h2 className="section-title">By The Numbers</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "2rem",
              marginTop: "2rem",
            }}
          >
            {companyStats.map((stat, index) => (
              <div
                key={index}
                style={{
                  textAlign: "center",
                  padding: "2rem",
                  backgroundColor: "#d5cfcf",
                  borderRadius: "8px",
                }}
              >
                <div
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                    color: "#061c7e",
                    marginBottom: "0.5rem",
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ color: "#080808", fontWeight: "500" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== 2. OUR VALUES ===== */}
        <section className="about-section">
          <h2 className="section-title">Our Values</h2>
          <div className="values-grid">
            {values.map((value) => (
              <div
                key={value.id}
                className="value-card"
                onClick={() => toggleValue(value.id)}
                style={{
                  cursor: "pointer",
                  padding: "1.5rem",
                  border: "1px solid #eee",
                  borderRadius: "8px",
                  transition: "all 0.3s ease",
                  backgroundColor:
                    expandedValue === value.id ? "#f5f5fa" : "white",
                }}
              >
                <span className="value-num">{value.num}</span>
                <h3>{value.title}</h3>
                <p>
                  {expandedValue === value.id
                    ? value.fullDesc
                    : value.shortDesc}
                </p>
                <button
                  style={{
                    marginTop: "1rem",
                    padding: "0.5rem 1rem",
                    backgroundColor: "#667eea",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                  }}
                >
                  {expandedValue === value.id ? "- Less" : "+ More"}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ===== 3. MEET THE TEAM ===== */}
        <section className="about-section">
          <h2 className="section-title">Meet the Team</h2>
          <div
            className="team-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "2rem",
              marginTop: "2rem",
            }}
          >
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="team-card"
                onClick={() => toggleTeamMember(member.id)}
                style={{
                  cursor: "pointer",
                  padding: "1.5rem",
                  backgroundColor:
                    expandedTeamMember === member.id ? "#f0f0ff" : "#f9f9f9",
                  borderRadius: "8px",
                  transition: "all 0.3s ease",
                  border:
                    expandedTeamMember === member.id
                      ? "2px solid #667eea"
                      : "1px solid #eee",
                }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginBottom: "1rem",
                  }}
                />
                <h4 style={{ margin: "0.5rem 0" }}>{member.name}</h4>
                <p
                  style={{
                    margin: "0.25rem 0",
                    color: "#667eea",
                    fontWeight: "500",
                  }}
                >
                  {member.role}
                </p>

                {expandedTeamMember === member.id && (
                  <div
                    style={{
                      marginTop: "1rem",
                      paddingTop: "1rem",
                      borderTop: "1px solid #eee",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.9rem",
                        color: "#666",
                        marginBottom: "1rem",
                      }}
                    >
                      {member.bio}
                    </p>
                    <a
                      href={`mailto:${member.email}`}
                      style={{
                        display: "inline-block",
                        padding: "0.5rem 1rem",
                        backgroundColor: "#667eea",
                        color: "white",
                        textDecoration: "none",
                        borderRadius: "4px",
                        fontSize: "0.85rem",
                      }}
                    >
                      Contact {member.name.split(" ")[0]}
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default About;
