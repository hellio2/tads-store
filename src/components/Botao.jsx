export default function Botao({ onClick, children }) {
  return (
    <button className="botao" onClick={onClick}>
      {children}
    </button>
  );
}