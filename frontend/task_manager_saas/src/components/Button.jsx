export const Button = ({label, onClick}) => {
    return <button onClick={onClick} className="bg-blue-500 text-white text-center border border-white rounded-lg p-4 font-bold text-lg">
        {label}
    </button>
}