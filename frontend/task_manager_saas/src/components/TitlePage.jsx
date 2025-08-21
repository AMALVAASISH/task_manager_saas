export const TitlePage = () => {
    return <>
        <div className="">
            <div className="font-serif text-4xl flex justify-center text-white p-10">WELCOME TO TASK MANAGER</div>
            <h1 className="text-white text-6xl italic flex justify-center">The One <>Step</> Solution to managing your tasks</h1>
            <div className="flex justify-center">
                <button className="bg-gradient-to-r from-purple-500 to-blue-600 text-2xl text-white rounded-lg p-3 border-white-800">Register</button>
                <button className="bg-gradient-to-r from-purple-500 to-blue-600 text-2xl text-white rounded-lg p-3">Signin</button>
            </div>
        </div>
    </>
}