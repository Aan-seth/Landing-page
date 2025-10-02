import heroImg from "../assets/images/placeholder.png";
import LinesImg from "../assets/images/lines.png";
import InstuctorImg from "../assets/images/Insturctor.png";
import onlineImg from "../assets/images/online resume.png";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>
            Your Resume{" "}
            <span className="highlight-wrapper">
              <span className="highlight">Deserves A Yes</span>
              <img src={LinesImg} alt="" className="highlight-lines" />
            </span>
            <br />
            Let’s Make It Happen
          </h1>

          <p>
            If your resume isn’t getting responses, it’s time for an upgrade.
            Get an ATS-optimized resume crafted by HR experts to help you land
            more interviews.
          </p>

          <div className="hero-buttons">
            <a href="#" className="pill">Resume Packages</a>
            <a href="#" className="pill contactcolor">Contact Us</a>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img src={heroImg} alt="Resume design preview" className="main-hero-img" />
          <img src={onlineImg} alt="Online Resume" className="hero-img-online" />
          <img src={InstuctorImg} alt="Instructor" className="hero-img-instructor" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
