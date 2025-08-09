
import React from 'react';
import './App.css';

function App() {
  const handleOrderClick = () => {
    document.getElementById('order-section').scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    alert('Your order has been submitted! We will contact you shortly.');
  };

  return (
    <div className="App">
      <header className="header">
        <h1>Rank Plate</h1>
        <p>Custom Nameplates with Soldier Rankings — Built for You</p>
        <button onClick={handleOrderClick}>Order Now</button>
      </header>

      <section className="about">
        <h2>About Our Nameplates</h2>
        <p>
          Precision 3D-printed nameplates customized with your rank, name, and branch.
          Perfect for desks, gifts, or commemorating service.
        </p>
      </section>

      <section id="order-section" className="order">
        <h2>Place Your Order</h2>
        <form onSubmit={handleSubmitOrder}>
          <input type="text" placeholder="Your Name" required />
          <input type="text" placeholder="Rank" required />
          <input type="text" placeholder="Branch" required />
          <button type="submit">Submit Order</button>
        </form>
      </section>

      <footer>
        <p>© 2025 Rank Plate</p>
      </footer>
    </div>
  );
}

export default App;
