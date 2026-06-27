import {useState,useEffect} from 'react'
import { Link,useNavigate } from 'react-router-dom'
import type { Item } from '../types/Items';
import supabase from '../supabase/supabase';
import { toast } from 'sonner';
import { errorStyle, successStyle } from '../Toast';
const AddItem = () => {


    const navigate = useNavigate()

    const [items, setItems] = useState<Item[]>([]);
    const [name, setName] = useState<string>("");
    const [category, setCategory] = useState<string>("");
    const [quantity, setQuantity] = useState<number>(0);
    const [unit, setUnit] = useState<string>("");
    const [price, setPrice] = useState<number>(0);
    const [supplier, setSupplier] = useState<string>("");
    const [inStock, setInStock] = useState<boolean>(false);
    const [imageUrl, setImage] = useState<string>("");

    //handle submit
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        //create new item
        const newItem: Item = {
            id: items.length + 1,
            email: localStorage.getItem('email') || '',
            name,
            category,
            quantity,
            unit,
            price,
            supplier,
            inStock,
            image:imageUrl,
        };
        //add item to the list
        setItems([...items, newItem]);

        //add item to the database using supabase
        const { data, error } = await supabase.from("items").insert([{
            id:Math.floor(Math.random() * 10000),
            email: newItem.email,
            name: newItem.name,
            category: newItem.category,
            quantity: newItem.quantity,
            unit: newItem.unit,
            price: newItem.price,
            supplier: newItem.supplier,
            inStock: newItem.inStock,
            imageUrl: newItem.image
        }]);

         if(error){
             toast.error("Something went wrong", {
                    style: errorStyle,
                    duration: 5000,
                  });
                  return; 
         }else{
             toast.success("Item added successfully", {
                style: successStyle,
                duration: 5000,
              });
         }

         //clear form
        setName("");
        setCategory("");
        setQuantity(0);
        setUnit("");
        setPrice(0);
        setSupplier("");
        setInStock(false);
        setImage("");

        navigate('/home')  

    }
  return (
    <div>
      <section>
        <div className="container p-5 w-[60%] m-0 mx-auto">
          <h1 className="text-5xl font-extrabold text-[#3C3D42]  m-5 p-2">
            Add Item
          </h1>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-6 mb-6 md:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="block mb-2 text-md font-medium text-gray-900 "
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(() => e.target.value)}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="Bread"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="quantity"
                  className="block mb-2 text-md font-medium text-gray-900 "
                >
                  Quantity
                </label>
                <input
                  type="text"
                  id="quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(() => Number(e.target.value))}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="10"
                  required
                />
              </div>
            </div>
            <div className="mb-6">
              <label
                htmlFor="description"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                Unit
              </label>
              <input
                type="text"
                id="unit"
                value={unit}
                onChange={(e) => setUnit(() => e.target.value)}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="kg or litres"
                required
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="categories"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                Category
              </label>
              <select
                id="categories"
                value={category}
                onChange={(e) => setCategory(() => e.target.value)}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              >
                <option value="fruits">Fruits</option>
                <option value={"vegetables"}>Vegetables</option>
                <option value={"Eggs"}>Eggs</option>
                <option value={"meat"}>Meats</option>
                <option value={"poultry"}>Poultry</option>
                <option value={"beverage"}>Beverage</option>
                <option value={"dessert"}>Dessert</option>
                <option value={"snacks"}>Snacks</option>
                <option value={"cleaning supply"}>Cleaning Supply</option>
                <option value={"alcoholic"}>Sea food</option>
                <option value={"coffee & tea"}>Coffee & Tea</option>
                <option value={"others"}>Others</option>
              </select>
            </div>

            <div className="mb-6">
              <label
                htmlFor="imageUrl"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                Image url
              </label>
              <input
                type="text"
                id="imageUrl"
                value={imageUrl}
                onChange={(e) => setImage(() => e.target.value)}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="https://picsum.photos/200/300"
                required
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="price"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                Prcice
              </label>
              <input
                type="number"
                id="price"
                value={price}
                onChange={(e) => setPrice(() => Number(e.target.value))}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="Price"
                required
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="supplier"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                Supplier
              </label>
              <input
                type="text"
                id="supplier"
                value={supplier}
                onChange={(e) => setSupplier(() => e.target.value)}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="Supplier"
                required
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="inStock"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />

              <label
                htmlFor="inStock"
                className="text-sm font-medium text-gray-900"
              >
                In Stock
              </label>
            </div>

            <button
              type="submit"
              className="px-4 py-2 rounded-lg border-2 bg-amber-500 font-bold  m-1 shrink-0  text-white hover:scale-110 hover:text-[#ede7e5]  hover:bg-[#3C3D42]"
            >
              Add{" "}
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

export default AddItem