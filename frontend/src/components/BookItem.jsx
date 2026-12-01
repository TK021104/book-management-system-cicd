
function BookItem({ book, onEdit, onDelete }) {
  return (
    <tr>
      <td>{book.id}</td>
      <td>{book.title}</td>
      <td>{book.author}</td>
      <td>₹{book.price}</td>

      <td>
        <div className="action-buttons">

          <button
            className="edit-btn"
            onClick={() => onEdit(book)}
          >
            Edit
          </button>

          <button
            className="delete-btn"
            onClick={() => onDelete(book.id)}
          >
            Delete
          </button>

        </div>
      </td>
    </tr>
  );
}

export default BookItem;
