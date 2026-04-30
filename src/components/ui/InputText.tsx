interface InputTextProps {
    tipe: string;
    name: string;
    error?: string;
    [key: string]: any;
}

const InputText: React.FC<InputTextProps> = ({ tipe, name, error, ...props }) => {
    return (
        <input
            type={tipe}
            id={name}
            name={name}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                error ? "border-red-500 focus:ring-red-300" : "border-gray-300 focus:ring-blue-300"
            }`}
            {...props}
        />
    );
};

export default InputText;