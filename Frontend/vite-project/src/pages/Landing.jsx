import "../App.css";
import { Link, useNavigate } from "react-router-dom";
export default function Landing() {

  const router = useNavigate();
  return (
    <div className="LandingPageContainer">
      <nav>
        <div className="navHeader">
          <h2>MeetX</h2>
        </div>
        <div className="navList">
          <p onClick={() => {
            router("/aldfhy")
          }}>Join as Guest</p>
          <p onClick={() => {
            router("/auth")
          }}>Register</p>
          <div onClick={() => {
            router("/auth")
          }} role="button">
            <p>Login</p>
          </div>
        </div>
      </nav>

      <div className="LandingMainContainer">
        <div>
          <h1 style={{color: "white"}}><span style={{color: "#f5a207"}}>Connect</span> with your loved Ones</h1>

          <p>Cover a distance by MeetX</p>
          <div role="button">
            <Link to={"/auth"}>Get Started</Link>
          </div>
        </div>
        <div>

          
        </div>
      </div>
    </div>
  )
}