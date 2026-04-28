import { useState,useEffect } from "react";

const Pagination=()=>{
     const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 6;
  const Last = currentPage * usersPerPage;
  const First = Last - usersPerPage;

  const currentUsers = sortedUsers.slice(First, Last);

  const totalPages = Math.ceil(sortedUsers.length / usersPerPage);
    return(<>
      {totalPages > 1 && (
        <div className="mt-6 flex justify-center flex-wrap gap-2">

          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            className="px-3 py-1.5 border rounded-lg text-sm hover:bg-gray-50"
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1.5 rounded-lg border text-sm ${currentPage === i + 1
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-white hover:bg-gray-50"
                }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            className="px-3 py-1.5 border rounded-lg text-sm hover:bg-gray-50"
          >
            Next
          </button>

        </div>
      )}
    </>)
}
export default Pagination