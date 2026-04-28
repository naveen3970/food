const CategoryFliter=()=>{
    return(
        <>
       

         <div className="relative w-full sm:w-44">
              <select
                className="appearance-none w-full px-3 pr-10 py-2 border rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-400 outline-none"
              >
                <option value="all">All Category</option>
                <option value="active">Pizza</option>
                <option value="inactive">Burger</option>
                <option value="inactive">Desert</option>
                <option value="inactive">Drinks</option>
              </select>
             
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://w3.org" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
        
        </>
    )
}
export default CategoryFliter