import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [carros, setCarros] = useState([]);

  useEffect(() => {
    axios
      .get("https://estoque.altimus.com.br/api/estoquejson?estoque=8e580ad7-8efe-4cf6-8a90-9d4f1d5138fb")
      .then((response) => {
        setCarros(response.data.veiculos);
      })
      .catch((error) => {
        console.error("❌ Erro ao buscar dados:", error);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Estoque de Veículos</h1>
      <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))" }}>
        {carros.map((carro) => (
          <div key={carro.id} style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "10px" }}>
            <h2>{carro.modelo}</h2>
            <p>Ano: {carro.anoModelo}</p>
            <p>KM: {carro.km}</p>
            <p><b>Preço: {carro.valorVenda}</b></p>
            <Link to={`/detalhes/${carro.id}`}>
              <button>Ver detalhes</button>
            </Link>
            <Link to="/negociacao">Ir para Negociação</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
