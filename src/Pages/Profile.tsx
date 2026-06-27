import { useState,useEffect } from 'react'
import type {User} from '../types/User'
//import toast
import { toast } from 'sonner'
import { errorStyle,successStyle } from '../Toast';
import { Link } from 'react-router-dom'
import { useSelector,useDispatch } from 'react-redux'
import { updateUser } from "../app/feature/AuthSlice";
import bcryptjs from 'bcryptjs';
import supabase from "../supabase/supabase";

const Profile = () => {
    //Hooks
    const dispatch = useDispatch()

    //useSelector
    const loggedUser = useSelector((state:any) => state.auth.user)
    //initialize state with userProp
    const [user,setUser] = useState<User>(loggedUser)

    //update the state with the userProp
    useEffect(() => setUser(loggedUser),[loggedUser])

    //handleSubmit
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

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
        

//update the superbase db
try {
    const { data, error } = await supabase
      .from("users")
      .update({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        password: hashedPassword,
        phoneNumber: user.cellNumber,
      })
      .eq("id", user.id)
      
      

      if (error) {
        toast.error(error.message, {
          style: errorStyle,
          duration: 5000,
        });
        return;
      }

      if (data) {
        toast.success("Profile updated successfully", {
          style: successStyle,
          duration: 5000,
        });
        dispatch(updateUser(data));
      }
} catch (error) {
    
}
      
    }

  return (
    <div>
      <section>
        <div className="container p-5 w-[60%] m-0 mx-auto">
          <h1 className="text-5xl font-extrabold text-[#3C3D42] text-left m-2 p-2">
            Update Profile
          </h1>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-6 mb-6 md:grid-cols-2 ">
              <div>
                <label
                  htmlFor="first_name"
                  className="block mb-2 text-md font-medium text-gray-900 "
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
                  className=" border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-100 dark:border-gray-600 dark:placeholder-gray-400   "
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="last_name"
                  className="block mb-2 text-md font-medium text-slate-900 "
                >
                  Last name
                </label>
                <input
                  type="text"
                  id="last_name"
                  value={user.lastName}
                  onChange={(e) =>
                    setUser({ ...user, lastName: e.target.value })
                  }
                  className=" border bg-white border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-100 dark:border-gray-600 dark:placeholder-gray-400 "
                  required
                />
              </div>
            </div>
            <div className="mb-6">
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Email address
              </label>
              <input
                type="email"
                id="email"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-100 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                required
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="password"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-100 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                required
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="cellphone"
                className="block mb-2 text-sm font-medium text-gray-900"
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
                className=" border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-100 dark:border-gray-600 dark:placeholder-gray-400 "
                required
              />
            </div>

            <button
              type="submit"
              className=" px-4 py-2 rounded-lg border-2 bg-amber-500 font-bold  m-1 shrink-0  text-white hover:scale-110 hover:text-[#ede7e5]  hover:bg-[#3C3D42]"
            >
              Update
            </button>
            <Link to={"/home"}>
              <button className="px-4 py-2 rounded-lg border-2 bg-amber-500 font-bold  m-1 shrink-0  text-white hover:scale-110 hover:text-[#ede7e5]  hover:bg-[#3C3D42]">
                Back
              </button>
            </Link>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Profile