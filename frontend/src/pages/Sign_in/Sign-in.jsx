import "./Sign-in.css"
import "./../background.css"
import InputObraznic from "../../pages/sign_up/input/input.jsx"
import emailImage from "../../assets/email.png"
import passwordImage from "../../assets/password.png"
import turtleImage from "../../assets/turttle.png"
import shadowImage from "../../assets/mirror.png"
import selfieStickImage from "../../assets/selfiestick.png"
import { useState } from "react"


export default function SignInPage() {

     const [rememberEmail, setRememberEmail] = useState()
    const [rememberPassword, setRememberPassword] = useState()

return (

        <div className="page-background">
            <img src={turtleImage} className="turtle" />
            <img src={shadowImage} className="shadow" />
            <img src={selfieStickImage} className="selfie-stick" />
            <div className="signin-container">
                <div className="title-wrapper">
                   <p>
                        <span>Bine ai revenit</span>
                        <span>influencer IT!</span>
                    </p>
                </div>
                <div className="inputs-wrapper">
                                    <InputObraznic text={'email'} image={emailImage} setThing={setRememberEmail} />
                                    <InputObraznic text={'password'} image={passwordImage} setThing={setRememberPassword} />
                </div>
                    <div className="button-wrapper">
                    <button
                        onClick={() => {
                            console.log(rememberEmail,">>>>>",rememberPassword)
                        }}
                    >
                        Log in
                    </button>
                </div>

            </div>
        </div>
)
}