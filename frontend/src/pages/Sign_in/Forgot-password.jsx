import "./Forgot.css"
import "./../background.css"
import InputObraznic from "../../pages/sign_up/input/input.jsx"
import emailImage from "../../assets/email.png"
import turtleImage from "../../assets/turttle.png"
import shadowImage from "../../assets/mirror.png"
import selfieStickImage from "../../assets/selfiestick.png"
import { useState } from "react"


export default function SignIpPage() {

    const [rememberEmail, setRememberEmail] = useState()
   
return (

        <div className="page-background">
            <img src={turtleImage} className="turtle" />
            <img src={shadowImage} className="shadow" />
            <img src={selfieStickImage} className="selfie-stick" />
            <div className="forgot-container">
                <div className="title-wrapper">
                   <p>
                    Forgot password
                    </p>
                </div>
                <div className="inputs-wrapper">
                                    <InputObraznic text={'email'} image={emailImage} setThing={setRememberEmail} />
                </div>
                    <div className="button-wrapper">
                    <button
                        onClick={() => {
                            console.log(rememberEmail)
                        }}
                    >
                        Send
                    </button>
                </div>

            </div>
        </div>
)
}