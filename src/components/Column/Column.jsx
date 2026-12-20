
function Column({ title, className = "main__column", children }) {
  return (
    <div className={className}>
      <div className="column__title">
        <p>{title}</p>
      </div>
      <div className="cards">
        {children}
      </div>
    </div>
  );
}

export default Column;
