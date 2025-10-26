import React from 'react';
import './App.css';
import BookCard from './components/BookCard';

function App() {
  const books = [
    {
      title: 'უთავო მხედარი',
      description: 'ეს არის მოკლე აღწერა წიგნის შესახებ. რომანი მოგვითხრობს თავგადასავალზე და აღმოჩენებზე.',
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=example1',
      characters: ['ლუკა', 'მაია', 'გიორგი']
    },
    {
      title: 'წიქარას ამბავი',
      description: 'ამბავი ძროხაზე',
      image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=example2',
      characters: ['ანა', 'დავით']
    },
    {
      title: 'დავით აღმაშენებელი',
      description: 'XI საუკუნის ისტორიული რომანი დიდებული მეფის ცხოვრებაზე და მისი ეპოქის გამოწვევებზე.',
      image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=example3',
      characters: []
    }
  ];


  const handleShow = (title, characters) => {
    console.log('წიგნის სათაური:', title);
    console.log('პერსონაჟები:', characters);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>წიგნების ქარდები</h1>
        <p>კომპონენტი იღებს მონაცემებს props-ებით და ღილაკის დაჭერისას იბეჭდება console-ში</p>
      </header>

      <main>
        {books.map((b, idx) => (
          <BookCard
            key={idx}
            image={b.image}
            title={b.title}
            description={b.description}
            characters={b.characters}
            onShow={handleShow}
          />
        ))}
      </main>

      <footer className="app-footer">
        © {new Date().getFullYear()} გიორგი ოლქიაშვილი
      </footer>
    </div>
  );
}

export default App;

