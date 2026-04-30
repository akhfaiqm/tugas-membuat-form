import InputText from "./ui/InputText";
import LabelInput from "./ui/LabelInput";

interface FormInputProps {
    text: string;
    tipe: string;
    name: string;
    register?: any;
    error?: string;
    
}

const FormInput: React.FC<FormInputProps> = ({text, tipe, name, register, error}) =>{
    return (
        <div className="flex flex-col gap-2 mb-3">
            <LabelInput text={text} title={name} />
            <InputText tipe={tipe} name={name} {...register(name)}/>

            {error && <p>{error}</p>}
        </div>
    );
};

export default FormInput;