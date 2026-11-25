import "./homepage.css";
import "../background.css";
import turtleImage from "../../assets/turttle.png"
import shadowImage from "../../assets/mirror.png"
import selfieStickImage from "../../assets/selfiestick.png"


export default function HomePage() {
    return (
             <div className="page-background">
                <img src={turtleImage} alt="" aria-hidden="true" className="bg-illustration bg-turtle" />
                <img src={shadowImage} alt="" aria-hidden="true" className="bg-illustration bg-shadow" />
                <img src={selfieStickImage} alt="" aria-hidden="true" className="bg-illustration bg-selfiestick" />
            
                    <div className="signup-container">
                        <div className="title-wrapper">
                            <p>Pregatit sa devii influencer IT?</p>
                        </div>
                    </div>
            </div>
)
}