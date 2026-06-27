
import NavBar from './Navbar/NavBar'
//import toast
import { toast } from 'sonner'
//import selector and dispatch
import { useSelector,useDispatch } from 'react-redux'
//import type
import type {RootRoot} from '../../app/store'

const Home = () => {

    const dispatch = useDispatch()
    const loggedUser = useSelector((state:RootRoot) => state.auth.user)
  return (
    <div>
      <NavBar />
      <main>
        <h1 className="text-2xl shrink-0 font-extrabold text-[#3C3D42] md:text-5xl text-center  m-2 p-2">
          <span className="text-[#C07858] ">
            Welcome {loggedUser.firstName}
          </span>{" "}
          to your shopping list
        </h1>
        <p className="text-base font-light shrink-0 text-[#3C3D42] md:text-2xl text-center  m-1 p-1">
          Keep your kitchen stocked, organized, and ready to serve.
        </p>

        {/* {items.length === 0 ? (
          <h1 className="text-2xl shrink-0 font-extrabold text-[#3C3D42] md:text-5xl text-center  m-2 p-2">
            No items found
          </h1>
        ) : (
          <h1 className="text-2xl shrink-0 font-extrabold text-[#3C3D42] md:text-5xl text-center  m-2 p-2">
            Avaliable items
          </h1>
        )} */}
        {/* <div className="flex flex-col justify-center items-center  md:flex-row md:justify-evenly md:flex-wrap gap-1 ">
          {searchResults.length > 0 ? DisplaySearchedItem : DisplayItems}
        </div> */}
      </main>
    </div>
  );
}

export default Home