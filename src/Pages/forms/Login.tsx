
import { Link,useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'sonner';
import supabase from '../../supabase/supabase';
//import style
import { errorStyle,successStyle } from '../../Toast';
//import bcrypt to unhash
import bcrypt from 'bcryptjs';
// import dispatch and login reducer
import { useDispatch } from 'react-redux';
// import login reducer so we can use tp send data to the state
import { loginUser } from '../../app/feature/AuthSlice';
type loginType = {
  email: string;
  password: string;
}
const Login = () => {
  //set state navigation 
  const navigate = useNavigate()
 //hooks
  const dispatch = useDispatch()
  //state
const [user,setUser] = useState<loginType>({
  email: '',
  password: '',
})
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    //check if email is valid using regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user.email)) {
      toast.error("Invalid email address", {
        duration: 5000,
      });
      return;
    }

    //get user details from the database
    const { data: existingUser, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", user.email)
      .single();

    if (error) {
      toast.error(error.message, {
        style: errorStyle,
        duration: 5000,
      });
      return;
    }

    //check the length of the password
    // Use asynchronously to keep UI responsive
    const isMatch = await bcrypt.compare(
      user.password,
      existingUser?.password!,
    );
    if (!isMatch) {
      toast.error("Email or Password is incorrect", {
        style: errorStyle,
        duration: 5000,
      });
      return;
    } else {
      toast.success("Login successful", {
        style: successStyle,
        richColors: true,
        duration: 5000,
      });
      //send user details to the store
      dispatch(loginUser(existingUser));

      const token: boolean = true;
      localStorage.setItem("token", JSON.stringify(token));

      navigate("/home");
    }
  };// end
  //
  return (
    <div>
      <section>
        <div className="container p-5  w-[60%] m-0 mx-auto">
          <h1 className="text-5xl font-extrabold text-[#3C3D42] m-2 text-left p-2">
            Login{" "}
          </h1>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-6 mb-6 md:grid-cols-2"></div>
            <div className="mb-6">
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                Email address
              </label>
              <input
                type="email"
                id="email"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="john.doe@company.com"
                required
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="password"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="•••••••••"
                required
              />
            </div>

            <button
              type="submit"
              className="px-4 py-2 rounded-lg border-2 bg-amber-500 font-bold  m-1 shrink-0  text-white hover:scale-110 hover:text-[#ede7e5]  hover:bg-[#3C3D42]"
            >
              Login
            </button>

            <label
              htmlFor="remember"
              className="ms-2 text-sm font-medium text-grey-900 dark:text-gray-300"
            >
              Do not have account{" "}
              <Link
                to="/register"
                className="text-blue-600 hover:underline dark:text-blue-500"
              >
                Register
              </Link>
            </label>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Login