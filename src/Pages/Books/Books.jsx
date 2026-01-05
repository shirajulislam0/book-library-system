import Book from "../Book";


const Books = ({data}) => {
    
    // useEffect(()=>{
    //     fetch('BookData.json')
    //     .then(res=>res.json())
    //     .then(data=>{
    //         setBooks(data)
    //     })
    // },[])

    return (
        <div>
            <h2 className="text-2xl justify-center align-middle items-center ">Books</h2>
            <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {
                data.map(book=> <Book key={book} book={book}></Book>)
            }
            </div>
        </div>
    );
};

export default Books;