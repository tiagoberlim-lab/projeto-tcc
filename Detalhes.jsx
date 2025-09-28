import { useNegociacao } from "../../context/NegociacaoContext";
import { useNavigate } from "react-router-dom";

function Detalhes({ carro }) {
  const { adicionarVeiculo } = useNegociacao();
  const navigate = useNavigate();

  function handleAdicionar(carro) {
    adicionarVeiculo(carro);
    navigate("/negociacao");
  }

  return (
    <div>
      {/* seus detalhes */}
      <button onClick={() => handleAdicionar(carro)}>Adicionar à Negociação</button>
    </div>
  );
}
export default Detalhes