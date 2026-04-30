import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "../components/FormInput";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Button from "../components/ui/Button";

const schema = z.object({
    nama: z.string().min(1, "Nama harus diisi"),
    email: z.string().email("Format email tidak valid"),
    password: z.string().min(8, "Password minimal 8 karakter"),
    password_confirm: z.string().min(8, "Konfirmasi password harus diisi")
}).refine((data) => data.password === data.password_confirm, {
    message: "Password tidak cocok",
    path: ["password_confirm"],
});

type FormData = z.infer<typeof schema>;

export default function Register(){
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
                text="Email"
                tipe="text"
                name="email"
                register={register}
                error={errors.email?.message}
                />

                <FormInput 
                text="Password"
                tipe="password"
                name="password"
                register={register}
                error={errors.password?.message}
                />

                <FormInput 
                text="Konfirmasi Password"
                tipe="password"
                name="password_confirm"
                register={register}
                error={errors.password_confirm?.message}
                />

                <div>
                    <Button label="Register" variant="primary"/>
                </div>

            </form>

        </div>
    )
}