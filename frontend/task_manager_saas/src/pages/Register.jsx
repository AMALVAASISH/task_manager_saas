import { Button } from "../components/Button"
import { Heading } from "../components/Heading"
import { InputBox } from "../components/InputBox"
import { SubHeading } from "../components/SubHeading"

export const Register = () => {
    return <div className="flex justify-center">
        <div className="flex flex-col justify-center">
        <Heading label={"Register"}/>
        <SubHeading label ={"Username"}/>
        <InputBox/>
        <SubHeading label ={"Email"}/>
        <InputBox/>
        <SubHeading label ={"Password"}/>
        <InputBox/>
        <br></br>
        <Button label = {"Register"}/>
        </div>
    </div>
}