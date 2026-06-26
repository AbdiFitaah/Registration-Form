import "./App.css";
import { useForm } from "react-hook-form";
import toast, { Toaster } from "react-hot-toast"; 
function App() {
  const { register, handleSubmit, watch, formState: { errors },reset } = useForm();

  function onSubmitFunc(data) {
    toast.success("Form Submitted Successfully!", {
      duration: 4000, 
      position: "top-center",
      style: {
        background: "#333",
        color: "#fff",
        borderRadius: "10px",
      },
    });

    reset();
  }

  const password = watch("password");

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-2xl shadow-xl border border-gray-100 font-sans">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Register an Account</h2>
      <Toaster />
      <form onSubmit={handleSubmit(onSubmitFunc)} className="space-y-5">
        
        {/* Username */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-700">Username</label>
          <input  
            {...register("username", { required: "Enter Username" })}  
            type="text" 
            placeholder="username"
            className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-all duration-200 outline-none
              ${errors.username 
                ? "border-red-500 bg-red-50/30 focus:ring-2 focus:ring-red-200" 
                : "border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"}`} 
          />
          {errors.username && <p className="text-xs font-medium text-red-500 mt-1">⚠️ {errors.username.message}</p>}
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-700">Email Address</label>
          <input 
            {...register("email", { required: "Enter your Email" })}  
            type="email" 
            placeholder="tusaale@gmail.com"
            className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-all duration-200 outline-none
              ${errors.email 
                ? "border-red-500 bg-red-50/30 focus:ring-2 focus:ring-red-200" 
                : "border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"}`} 
          />
          {errors.email && <p className="text-xs font-medium text-red-500 mt-1">⚠️ {errors.email.message}</p>}
        </div>


        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-700">Password</label>
          <input 
            {...register("password", { required: "Enter Password", minLength: { value: 6, message: "Minimum 6 characters" }})}  
            type="password" 
            placeholder="•••••••••••••••"
            className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-all duration-200 outline-none
              ${errors.password 
                ? "border-red-500 bg-red-50/30 focus:ring-2 focus:ring-red-200" 
                : "border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"}`} 
          />
          {errors.password && <p className="text-xs font-medium text-red-500 mt-1">⚠️ {errors.password.message}</p>}
        </div>


        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-700">Confirm Password</label>
          <input 
            {...register("confirmPassword", { required: "Confirm Password", validate: (value) => value === password || "Must Match Password" })}  
            type="password" 
            placeholder="••••••••••••••••"
            className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-all duration-200 outline-none
              ${errors.confirmPassword 
                ? "border-red-500 bg-red-50/30 focus:ring-2 focus:ring-red-200" 
                : "border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"}`} 
          />
          {errors.confirmPassword && <p className="text-xs font-medium text-red-500 mt-1">⚠️ {errors.confirmPassword.message}</p>}
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-700">Choose Your Country</label>
          <select 
            {...register("country", { required: "Choose Country" })}   
            className={`w-full p-4 rounded-lg border text-sm bg-white transition-all duration-200 outline-none cursor-pointer
              ${errors.country 
                ? "border-red-500 bg-red-50/30 focus:ring-2 focus:ring-red-200" 
                : "border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"}`}
          >
            <option value="">Select Your Country</option>
            <option value="somalia">Somalia</option>
            <option value="qatar">Qatar</option>
            <option value="saudiArabia">Saudi Arabia</option>
          </select>
          {errors.country && <p className="text-xs font-medium text-red-500 mt-1">⚠️ {errors.country.message}</p>}
        </div>

        <div className="pt-2">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input 
              {...register("contract", { required: "You must sign the contract" })}  
              type="checkbox" 
              className="w-5 h-5 accent-blue-600 rounded border-gray-300 cursor-pointer mt-0.5" 
            />
            <span className="text-sm text-gray-600 font-medium">I agree to sign the contract and terms.</span>
          </label>
          {errors.contract && <p className="text-xs font-medium text-red-500 mt-1.5 ml-8">⚠️ {errors.contract.message}</p>}
        </div>


        <button 
          type="submit" 
          className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-[0.98]"
        >
          Submit Form
        </button>
      </form>
    </div>
  );
}

export default App;