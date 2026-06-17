import { useState } from "react";

export default function App() {
    const [value, setValue] = useState("");
    const [data, setData] = useState([]);
    const [checked, setChecked] = useState(false);

    //const checkboxRef = useRef(null)

    console.log("rendering component ");

    function handleForm(event) {

        //prevent default browser behaviour 
        event.preventDefault()

        //this will get the DOM form element and onver the data into js object 
        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData.entries());

        //then we will destructure the data from the data object
        const { input } = data

        //sending form input data into data state with checked : false 
        //so new object get created with { input: "inputvalue", checked: false }
        setData((prevData) => [...prevData, { input, checked }])
        setValue("")
    }

    console.log(data);


    const renderList = () => {
        return (
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border">
                <div className="flex items-center gap-3">
                    <input
                        type="checkbox"
                        id="checked"
                        className="w-5 h-5 accent-black"
                    />
                    <label htmlFor="checked" className="text-gray-700 select-none"> Wash </label>
                </div>

                <div className="flex gap-2">
                    <button type="button" className="px-3 py-1 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">Edit</button>
                    <button type="button" className="px-3 py-1 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition" > Delete </button>
                </div>
            </div>
        )
    }


    return (
        <>
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
                    <h1 className="text-2xl font-bold text-center mb-6 text-gray-800"> To-Do List</h1>

                    {/* Add Todo */}
                    <form onSubmit={handleForm} className="flex gap-2 mb-5">
                        <input type="text" name="input" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Add a new task..." className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black" />
                        <button type="submit" className="px-4 py-2 bg-black text-white rounded-xl hover:bg-gray-800 transition" >Add</button>
                    </form>

                    {/* Todo Item */}
                    {renderList()}
                </div>
            </div>
        </>
    )
}