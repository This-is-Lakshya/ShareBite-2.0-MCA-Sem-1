import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import coverImg from '../../assets/landing_page_coverimg.jpg';
import bullet1 from '../../assets/blower.png';
import bullet2 from '../../assets/chat.png';
import bullet3 from '../../assets/vehicle.png';

const LandingPage: FC = () => {
  const navigateTo = useNavigate();

  const handleDonateClick = (): void => {
    navigateTo('/auth');
  };

  return (
    <main className="LandingPage">
      <div className="LandingPage_ContentAre">
        {/* ---------------- Landing Page Main-front -------------- */}
        <div className="top_content">
          <div className="leftSide_content">
            <h1>Share-Some-Grains</h1>
            <p>
              Our platform connects surplus food donors with NGOs, ensuring efficient distribution to
              those in need. We streamline the process, empowering individuals to combat food
              insecurity effectively.
            </p>
            <button onClick={handleDonateClick} className="foodDonate_btn">
              Get Started
            </button>
          </div>

          <div className="rightSide_img">
            <img src={coverImg} alt="Landing Cover" />
          </div>
        </div>
        {/* ------------- Landing Page Main-front ENDs ------------ */}

        <div className="bottom_content">
          {/* ---------- Feature-Card --------- */}
          <div className="features_card">
            <div className="feature_heading">
              <img src={bullet1} alt="Dashboard Icon" />
              <h4>Dashboard</h4>
            </div>
            <p>
              Empowering NGOs with our dashboard, enabling seamless access to donation requests from
              individuals across listed cities.
            </p>
          </div>
          {/* -------- Feature-Card ENDs ------- */}

          {/* ---------- Feature-Card --------- */}
          <div className="features_card">
            <div className="feature_heading">
              <img src={bullet2} alt="Communication Icon" />
              <h4>Communication</h4>
            </div>
            <p>
              Instant notifications empower donors and NGOs to connect seamlessly, facilitating
              impactful two-way communication.
            </p>
          </div>
          {/* -------- Feature-Card ENDs ------- */}

          {/* ---------- Feature-Card --------- */}
          <div className="features_card">
            <div className="feature_heading">
              <img src={bullet3} alt="Transportation Icon" />
              <h4>Transportation</h4>
            </div>
            <p>
              Donate food effortlessly through our platform. NGOs handle pickup directly from your
              doorstep, eliminating transportation worries.
            </p>
          </div>
          {/* -------- Feature-Card ENDs ------- */}
        </div>
      </div>
    </main>
  );
};

export default LandingPage;
