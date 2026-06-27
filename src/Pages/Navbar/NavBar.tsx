
import { Link,useNavigate } from 'react-router-dom'
import { useSelector,useDispatch } from 'react-redux'
import { logoutUser } from '../../app/feature/AuthSlice'
import type{RootRoot}  from '../../app/store'
const NavBar = () => {
//Hooks
const dispatch = useDispatch()
const navigate = useNavigate()


//loggout
const logout = () =>{
  
  dispatch(logoutUser())
  navigate('/')
}


  return (
    <div>
      <div>
        <section>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-5">
            <h1 className="text-3xl font-bold text-[#3C3D42] transition-transform duration-300 hover:scale-105 cursor-pointer">
              Shopping List
            </h1>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div>Space for search bar</div>
              <Link to="/profile">
                {" "}
                <button className="px-4 py-2 rounded-lg border-1 border-[#C07858] font-bold m-1 shrink-0 text-[#C07858] hover:scale-110 hover:text-[#ede7e5]  hover:bg-[#3C3D42]">
                  Profile
                </button>{" "}
              </Link>
              <Link to="/add-item">
                {" "}
                <button className="px-4 py-2 rounded-lg border-1 border-[#C07858] font-bold m-1 shrink-0 text-[#C07858] hover:scale-110 hover:text-[#ede7e5]  hover:bg-[#3C3D42]">
                  Add item
                </button>
              </Link>

              <button onClick={logout} className="bg-amber-500 font bold text-white m-1 px-4 py-2 rounded-lg hover:bg-[#3C3D42] transition-colors duration-300 hover:text-[#EDE7E5] hover:scale-105">
                Logout
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default NavBar