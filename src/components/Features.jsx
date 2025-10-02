import feature1 from "../assets/icons/1.png";
import feature2 from "../assets/icons/2.png";
import feature3 from "../assets/icons/3.png";
import feature4 from "../assets/icons/4.png";

function Features() {
  const featuresData = [
    {
      title: "A Resume That Passes ATS Filters",
      desc: "Get a professionally written, keyword-optimized resume that lands in recruiter inboxes.",
      icon: feature1,
    },
    {
      title: "A Cover Letter That Gets Read",
      desc: "Stand out with a cover letter that speaks directly to the role and reflects your strengths.",
      icon: feature2,
    },
    {
      title: "A LinkedIn Profile That Works",
      desc: "Attract the right eyes, start conversations, and show up in recruiter searches.",
      icon: feature3,
    },
    {
      title: "Interview Confidence",
      desc: "Preparation with real HR professionals so you speak clearly, confidently, and convincingly.",
      icon: feature4,
    },
  ];

  return (
    <section className="features container">
      <h2 className="title-text">What You Get</h2>
      <p className="subtitle">
        You’re Not Just Another Applicant And Your Resume Shouldn’t Look Like One
      </p>

      <div className="features-grid">
        {featuresData.map((feature, index) => (
          <div className="feature-card" key={index}>
            <img src={feature.icon} alt={feature.title} className="feature-icon"/>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
