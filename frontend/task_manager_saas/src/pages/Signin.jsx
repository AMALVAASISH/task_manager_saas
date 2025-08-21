import { Button } from "../components/Button"
import { InputBox } from "../components/InputBox"
import { Heading } from "../components/Heading"
import { SubHeading } from "../components/SubHeading"

export const Signin = () => {
    return <div className="flex justify-center">
        <div className="flex flex-col justify-center">
        <Heading label={"Signin"}/>
        <SubHeading label ={"Email"}/>
        <InputBox/>
        <SubHeading label ={"Password"}/>
        <InputBox/>
        <br></br>
        <Button label = {"Signin"}/>
        </div>
    </div>
}