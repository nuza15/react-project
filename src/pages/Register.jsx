import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  name: yup.string().required("Required"),
  email: yup.string().email("Invalid email").required("Required"),
  password: yup.string().min(6, "Min 6 chars").required("Required"),
});

export default function Register() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = (data) => {
    console.log(data);
    reset();
  };

  return (
    <div className="max-w-md mx-auto space-y-4">
      <h1 className="text-2xl font-bold text-center">Register</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white border rounded-xl p-6 space-y-3"
      >
        <input
          {...register("name")}
          placeholder="Name"
          className="w-full border p-2 rounded-md"
        />
        <p className="text-red-500 text-sm">{errors.name?.message}</p>

        <input
          {...register("email")}
          placeholder="Email"
          className="w-full border p-2 rounded-md"
        />
        <p className="text-red-500 text-sm">{errors.email?.message}</p>

        <input
          type="password"
          {...register("password")}
          placeholder="Password"
          className="w-full border p-2 rounded-md"
        />
        <p className="text-red-500 text-sm">{errors.password?.message}</p>

        <button className="w-full bg-black text-white py-2 rounded-md">
          Create
        </button>
      </form>
    </div>
  );
}
