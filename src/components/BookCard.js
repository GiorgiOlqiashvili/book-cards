import React from 'react';
import './BookCard.css';

const BookCard = ({ image, title, description, characters = [], onShow }) => {
  const handleClick = () => {
    if (typeof onShow === 'function') {
      onShow(title, characters);
    } else {
      console.warn('onShow ფუნქცია არ არის გადაცემული ან არ არის ფუნქცია');
    }
  };

  return (
    <div className="book-card">
      <div className="book-image">
        <img src={image} alt={title} />
      </div>

      <div className="book-body">
        <h2 className="book-title">{title}</h2>
        <p className="book-desc">{description}</p>

        <div className="book-characters">
          <h4>პერსონაჟები:</h4>
          <ul>
            {characters.length === 0 && <li>პერსონაჟები არ არის მითითებული</li>}
            {characters.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>

        <button className="book-button" onClick={handleClick}>
          აჩვენე სათაური & პერსონაჟები (console.log)
        </button>
      </div>
    </div>
  );
};

export default BookCard;
