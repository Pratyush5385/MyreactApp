import { useForm } from "react-hook-form";

export default function HandleForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors,isSubmitting },
  } = useForm();


  

  async function onsubmit(data) {
  // Simulating API call
  await new Promise((resolve) => setTimeout(resolve, 5000));
  
  console.log("submitting the form", data);
}

  return (
    <>
      <form onSubmit={handleSubmit(onsubmit)}>
        {/* Username */}
        <label>Username</label>
        <input
          className="inp"
          id={errors.username ? "input-error" : ""}
          {...register("username", {
            required: "Username is required",
            minLength: { value: 4, message: "Min length should be 4" },
            maxLength: { value: 6, message: "Max length should be 6" },
          validate: {
              onlyAlphabets: (value) =>
                /^[A-Za-z]+$/.test(value) ||
                "Username must contain only alphabets",}
            },)}
        />
        {errors.username && (
          <p className="error-message">{errors.username.message}</p>
        )}

        {/* Email */}
        <label>Email</label>
        <input className="inp" {...register("email")} />

        {/* Password */}
        <label>Password</label>
        <input
          type="password"
          className="inp"
          {...register("password", {
            required: "Password is required",
            validate: {
              minLength: (value) =>
                value.length >= 8 || "Password must be at least 8 characters",
              maxLength: (value) =>
                value.length <= 16 || "Password must not exceed 16 characters",
              hasUpper: (value) =>
                /[A-Z]/.test(value) || "Must contain at least one uppercase letter",
              hasNumber: (value) =>
                /\d/.test(value) || "Must contain at least one digit",
              hasSpecial: (value) =>
                /[@$!%*?&]/.test(value) ||
                "Must contain at least one special character",
            },
          })}
        />
        {errors.password && (
          <p className="error-message">{errors.password.message}</p>
        )}

        <button type="submit" disabled={isSubmitting} >Submit</button>
      </form>
    </>
  );
}
