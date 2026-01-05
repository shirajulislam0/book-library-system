
import { CiStar } from "react-icons/ci";
import { Link } from "react-router";
const Book = ({ book }) => {
  const { bookId,bookName, author, image,category,rating } = book;
  return (
    <Link to={`/BookDetails/${bookId}`}>
    <div className="card bg-base-100 w-96 shadow-sm border-2">
      <figure className="bg-amber-100">
        <img className="h-[166px] "
          src={image}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
         <div className="card-actions justify-start">
          <div className="badge badge-outline mr-4">Young Adult</div>
          <div className="badge badge-outline">Identity</div>
        </div>
        <h2 className="card-title">
         {bookName}
        </h2>
        <p>
          {author}
        </p>
       <div className="card-actions justify-between">
          <div className="badge  mr-4">{category}</div>
          <div className="badge ">{rating}{<CiStar />} </div>
        </div>
      </div>
    </div>
    </Link>
  );
};

export default Book;
