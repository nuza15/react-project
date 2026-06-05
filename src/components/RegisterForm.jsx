import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  name: yup.string().required("სახელი აუცილებელია"),
  email: yup.string().email("არასწორი email").required("email აუცილებელია"),
  password: yup
    .string()
    .min(6, "მინიმუმ 6 სიმბოლო")
    .required("პაროლი აუცილებელია"),
});

function RegisterForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-3 border p-4 bg-white"
    >
      <input
        placeholder="Name"
        {...register("name")}
        className="border p-2 w-full"
      />
      <p className="text-red-500">{errors.name?.message}</p>

      <input
        placeholder="Email"
        {...register("email")}
        className="border p-2 w-full"
      />
      <p className="text-red-500">{errors.email?.message}</p>

      <input
        type="password"
        placeholder="Password"
        {...register("password")}
        className="border p-2 w-full"
      />
      <p className="text-red-500">{errors.password?.message}</p>

      <button className="px-4 py-2 bg-black text-white">Register</button>
    </form>
  );
}

export default RegisterForm;
