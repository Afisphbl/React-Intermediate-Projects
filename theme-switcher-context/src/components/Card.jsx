function Card({ card }) {
  return (
    <article className="card">
      <div className="card-top">
        <span className="tag">{card.tag}</span>
        {card.action}
      </div>
      <h3 className="card-title">{card.title}</h3>
      <p className="card-body">{card.description}</p>
    </article>
  );
}

export default Card;
