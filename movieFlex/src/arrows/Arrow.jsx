const Arrow = ({ direction, onClick }) => {
  return (
    <div
      className={`custom-arrow ${direction}`}
      onClick={onClick}
    >
      {direction === "left" ? "❮" : "❯"}
    </div>
  )
}
export default Arrow