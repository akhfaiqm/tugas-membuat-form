import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "../components/FormInput";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Button from "../components/ui/Button";

const schema = z.object({
    nama: z.string().min(1, "Nama harus diisi"),
    alamat: z.string().min(1, "Alamat harus diisi"),
    email: z.string().email("Email tidak valid"),
    bio: z.string().min(1, "Bio harus diisi"),
});

type FormData = z.infer<typeof schema>;

export default function RegisterEvent(){
    const {
        register, 
        handleSubmit, 
        formState:{errors},
    } = useForm<FormData>({ resolver: zodResolver(schema)});

    const onSubmit = (data: FormData) => {
        console.log(data);
    }   

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <FormInput
                text="Nama"
                tipe="text"
                name="nama"
                register={register}
                error={errors.nama?.message}
                />      
                <FormInput
                text="Alamat"
                tipe="text"
                name="alamat"
                register={register}
                error={errors.alamat?.message}
                />

                <FormInput
                text="Email"
                tipe="text"
                name="email"
                register={register}
                error={errors.email?.message}
                />  

                <FormInput
                text="Bio"
                tipe="text"
                name="bio"
                register={register}
                error={errors.bio?.message}
                />
                <Button label="Daftar" variant="primary"/>
            </form>
        </div>
    )
}
