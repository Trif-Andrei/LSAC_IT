import "./Sign_Up.css"
import "../background.css"
import InputObraznic from "./input/input.jsx"
import nameImage from "../../assets/name.png"
import phoneImage from "../../assets/phone.png"
import emailImage from "../../assets/email.png"
import passwordImage from "../../assets/password.png"
import turtleImage from "../../assets/turttle.png"
import shadowImage from "../../assets/mirror.png"
import selfieStickImage from "../../assets/selfiestick.png"
import { useState } from "react"

export default function SignUpPage() {
    const [remembername, setRememberName] = useState()
    const [rememberPhon, setRememberPhon] = useState()
    const [rememberEmail, setRememberEmail] = useState()
    const [rememberPassword, setRememberPassword] = useState()

    return (
        <div className="page-background">
            <img src={turtleImage} alt="" aria-hidden="true" className="bg-illustration bg-turtle" />
            <img src={shadowImage} alt="" aria-hidden="true" className="bg-illustration bg-shadow" />
            <img src={selfieStickImage} alt="" aria-hidden="true" className="bg-illustration bg-selfiestick" />

            <div className="signup-container">
                <div className="title-wrapper">
                    <p>Pregatit sa devii influencer IT?</p>
                </div>
                <div className="inputs-wrapper">
                    <InputObraznic text={'full name'} image={nameImage} setThing={setRememberName} />
                    <InputObraznic text={'telephone'} image={phoneImage} setThing={setRememberPhon} />
                    <InputObraznic text={'email'} image={emailImage} setThing={setRememberEmail} />
                    <InputObraznic text={'password'} image={passwordImage} setThing={setRememberPassword} />
                    <InputObraznic text={'confirm password'} image={passwordImage} setThing={setRememberPassword} />
                </div>
                <div className="button-wrapper">
                    <button
                        onClick={() => {
                            console.log(remembername, ">>>>", rememberPhon)
                        }}
                    >
                        Sign Up
                    </button>
                </div>
            </div>
        </div>
    )
}