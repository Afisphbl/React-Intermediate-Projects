import { useCardDate } from "../context/ThemeSwithcher";
import Card from "./Card";
function MainLayout({ children }) {
  const cards = useCardDate();
  return (
    <main className="main">
      <div className="section-heading">
        <h2>Layout reacts to the active theme</h2>
        <p>Currently in light mode</p>
      </div>

      <div className="card-grid">
        {cards.map((card) => {
          return <Card key={card.id} card={card} />;
        })}
      </div>
    </main>
  );
}

export default MainLayout;
