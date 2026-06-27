
import { useState,useEffect } from 'react'
import { Link, useNavigate } from "react-router-dom";
import type {User} from '../../types/User'
import { toast } from 'sonner'
import supabase  from "../../supabase/supabase";
import bcryptjs from 'bcryptjs'
import { errorStyle } from '../../Toast';
//import fireStore


const Registration = () => {
    // const navigate = useNavigate()
    const navigate = useNavigate()
    //form state 
    const [user, setUser] = useState<User>({
      id:Math.floor(Math.random() * 10000),
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        cellNumber: 0,
    })

    const [checkBox,setCheckBox] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    //Checkif the check box is clicked yet using sonner as toast
    if (!checkBox) {
      toast.warning("You must accept the terms and conditions", {
        duration: 5000,

        action: {
          label: "Accept",
          onClick: () => setCheckBox(true),
        },
      });
      return;
    } //end if

    //Check if email is valid using regular expression
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user.email)) {
      toast.error("Invalid email address", {
        style: errorStyle,
        duration: 5000,
      });
      return;
    }

    //Check if phone number is valid using regular expression
    if (user.cellNumber.toString().length + 1 < 10) {
      toast.error("Invalid phone number", {
        style: errorStyle,
        duration: 5000,
      });
      return;
    }

    if (user.firstName.length < 3 || user.lastName.length < 3) {
      toast.error("Name must have atleast 2 characters", {
        style: errorStyle,
        duration: 5000,
      });
      return;
    }

    //hash the password
    // Generate hash asynchronously to keep UI responsive
    const hashedPassword = await bcryptjs.hash(user.password, 10);

    //check if user already exits
    try {
      //get information from supabase use maybe to avoid error if it returns a arrayor list
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("email", user.email)
        .maybeSingle();
      //Show error if there is anything wrong
      if (error) {
        toast.error("Error checking user", {
          style: errorStyle,
          duration: 5000,
        });
        return;
      }
      //Show error if user already exits
      if (data) {
        toast.error("User already exits", {
          style: errorStyle,
          duration: 5000,
        });
        return;
      }

      //register user
      const { error: insertError } = await supabase.from("users").insert([
        {
          email: user.email,
          id: Math.floor(Math.random() * 1000),
          firstName: user.firstName,
          lastName: user.lastName,
          password: hashedPassword,
          phoneNumber: user.cellNumber,
        },
      ]);

      //Show error if there is anything goes wrong while creating user
      if (insertError) {
        toast.error("Error creating user", {
          duration: 5000,
          style: errorStyle,
        });
        return;
      } else {
        toast.success(`${user.lastName} registered successfully`, {
          duration: 5000,
        });
        //Nivigate to login then
        navigate("/login");
        return;
      }
    } catch (error) {}
  };//end handleSubmit
  return (
    <div>
      <section className="container p-5 w-[60%] m-0 mx-auto">
        <h1 className="text-5xl font-extrabold text-[#3C3D42] text-left m-2 p-2">
          Create account
        </h1>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 mb-6 md:grid-cols-2 ">
            <div>
              <label
                htmlFor="first_name"
                className="block mb-2 text-md font-medium text-gray-900 dark:text-white"
              >
                First name
              </label>
              <input
                type="text"
                id="first_name"
                value={user.firstName}
                onChange={(e) =>
                  setUser({ ...user, firstName: e.target.value })
                }
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="John"
                required
              />
            </div>
            <div>
              <label
                htmlFor="last_name"
                className="block mb-2 text-md font-medium text-gray-900 dark:text-white"
              >
                Last name
              </label>
              <input
                type="text"
                id="last_name"
                value={user.lastName}
                onChange={(e) => setUser({ ...user, lastName: e.target.value })}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="Doe"
                required
              />
            </div>
          </div>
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

          <div className="mb-6">
            <label
              htmlFor="cellphone"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Cell number
            </label>
            <input
              type="number"
              id="cellphone"
              value={user.cellNumber}
              onChange={(e) =>
                setUser({ ...user, cellNumber: Number(e.target.value) })
              }
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="+2769 635 0962"
              required
            />
          </div>
          <div className="flex items-start mb-6">
            <div className="flex items-center h-5">
              <input
                id="remember"
                type="checkbox"
                checked={checkBox}
                onChange={(e) => setCheckBox(e.target.checked)}
                className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800"
              />
            </div>
            <label
              htmlFor="remember"
              className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
            >
              I agree with the{" "}
              <a className="text-blue-600 hover:underline dark:text-blue-500">
                terms and conditions
              </a>
              .
            </label>
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg border-2 bg-amber-500 font-bold  m-1 shrink-0  text-white hover:scale-110 hover:text-[#ede7e5]  hover:bg-[#3C3D42]"
          >
            Sign in
          </button>
          <label
            htmlFor="remember"
            className="ms-2 text-sm font-medium text-dark-900 dark:text-gray-300"
          >
            Already have account{" "}
            <Link
              to="/login"
              className="text-blue-600 hover:underline m-1 dark:text-blue-700"
            >
              Login
            </Link>
          </label>
        </form>
      </section>
    </div>
  );
}

export default Registration