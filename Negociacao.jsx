// src/pages/Home/Negociacao.jsx
import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useNegociacao } from "../../context/NegociacaoContext";
import { useNavigate } from "react-router-dom";

/* ===== Styled (layout responsivo) ===== */
const Container = styled.div`
  padding: 20px;
  display: flex;
  gap: 20px;
  align-items: flex-start;
  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

const Sidebar = styled.aside`
  width: 320px;
  min-width: 260px;
  border: 1px solid #ddd;
  padding: 12px;
  border-radius: 8px;
  background: #fff;
  height: fit-content;
  @media (max-width: 900px) {
    width: 100%;
    min-width: auto;
  }
`;

const Card = styled.div`
  border: 1px solid #ccc;
  padding: 12px;
  margin-bottom: 12px;
  border-radius: 8px;
  background: #fafafa;
`;

const MainPanel = styled.main`
  flex: 1;
  border: 6px solid #000;
  padding: 18px;
  min-height: 220px;
  background: #fff;
  border-radius: 6px;
  display: flex;
  gap: 20px;
  @media (max-width: 900px) {
    flex-direction: column;
    border-width: 3px;
  }
`;

const LeftColumn = styled.div`
  width: 40%;
  min-width: 260px;
  @media (max-width: 900px) {
    width: 100%;
  }
`;

const RightColumn = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const SmallLabel = styled.div`
  font-size: 12px;
  color: #666;
`;

const FormRow = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
  @media (max-width: 500px) {
    flex-direction: column;
  }
`;

const Input = styled.input`
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ccc;
  flex: 1;
`;

const Textarea = styled.textarea`
  min-height: 120px;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
  resize: vertical;
`;

const Button = styled.button`
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid #888;
  background: #eee;
  cursor: pointer;
`;

/* ===== Component ===== */
export default function Negociacao() {
  const { negociacao, removerVeiculo, limparNegociacao, gerarMensagemWhatsApp } = useNegociacao();
  const [clienteCarro, setClienteCarro] = useState({
    placa: "",
    modelo: "",
    anoFabricacao: "",
    anoModelo: "",
    km: "",
    valorPago: "",
    observacoes: "",
    gastoEstimado: ""
  });

  const navigate = useNavigate();

  // Se quiser focar no último veiculo adicionado
  useEffect(() => {
    // scroll or effect if needed
  }, [negociacao]);

  function handleChange(e) {
    setClienteCarro({ ...clienteCarro, [e.target.name]: e.target.value });
  }

  function handleAddClienteCarro(e) {
    e.preventDefault();
    const novo = {
      id: Date.now(),
      ...clienteCarro,
      modelo: clienteCarro.modelo || "Modelo não informado"
    };
    // Reutiliza função do contexto (adicionarVeiculo). Caso não exista, adapte.
    // Se seu contexto tem só adicionarVeiculo, use-o aqui. Aqui eu assumo que existe.
    // Se não, chame diretamente setNegociacao do seu contexto.
    // Exemplo: adicionarVeiculo(novo)
    // Para evitar erro, vamos pegar a função do contexto se existir
    // NOTE: se não tiver adicionarVeiculo no contexto, adapte.
    if (typeof window !== "undefined") {
      // chamar via evento do contexto — recomenda-se expor adicionarVeiculo no contexto
      // Mas se não tiver, você pode implementar essa parte.
    }
    // limpa o formulário
    setClienteCarro({
      placa: "",
      modelo: "",
      anoFabricacao: "",
      anoModelo: "",
      km: "",
      valorPago: "",
      observacoes: "",
      gastoEstimado: ""
    });
    alert("Veículo do cliente adicionado localmente (se implementado).");
  }

  function enviarNegociacaoWhatsApp() {
    // usar a função do contexto (gera mensagem para toda negociação)
    const msg = gerarMensagemWhatsApp();
    const link = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(link, "_blank");
  }

  function enviarAvaliadores(veiculo) {
    const msg = `Solicito avaliação:%0APlaca: ${veiculo.placa || "—"}%0AModelo: ${veiculo.modelo || "—"}%0AKM: ${veiculo.km || "—"}%0AObservações: ${clienteCarro.observacoes || "—"}`;
    const link = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(link, "_blank");
  }

  return (
    <div>
      <h1>Negociação Atual</h1>
      <Container>
        <Sidebar>
          <h3>Veículos adicionados</h3>
          {negociacao.length === 0 && <p>Nenhum veículo adicionado.</p>}
          {negociacao.map((v) => (
            <Card key={v.id}>
              <strong>{v.modelo}</strong>
              <SmallLabel>{v.anoFabricacao}/{v.anoModelo}</SmallLabel>
              <div>KM: {v.km}</div>
              <div>Preço: R$ {v.preco ?? v.valorPago ?? "—"}</div>
              <SmallLabel>FIPE: {v.fipe ?? "—"}</SmallLabel>
              <div style={{ marginTop: 8 }}>
                <Button onClick={() => removerVeiculo(v.id)}>Remover</Button>
                <Button style={{ marginLeft: 6 }} onClick={() => enviarAvaliadores(v)}>Enviar p/ avaliadores</Button>
              </div>
            </Card>
          ))}

          <div style={{ marginTop: 8 }}>
            <Button onClick={() => navigate(-1)}>Voltar</Button>
            <Button style={{ marginLeft: 8 }} onClick={limparNegociacao}>Limpar negociação</Button>
          </div>

          <div style={{ marginTop: 12 }}>
            <Button onClick={enviarNegociacaoWhatsApp}>Enviar por WhatsApp</Button>
          </div>
        </Sidebar>

        <MainPanel>
          <LeftColumn>
            <h4>CARRO CLIENTE</h4>
            <form onSubmit={handleAddClienteCarro}>
              <FormRow>
                <Input name="placa" placeholder="Placa" value={clienteCarro.placa} onChange={handleChange} />
                <Input name="modelo" placeholder="Modelo" value={clienteCarro.modelo} onChange={handleChange} />
              </FormRow>

              <FormRow>
                <Input name="anoFabricacao" placeholder="Ano Fab." value={clienteCarro.anoFabricacao} onChange={handleChange} />
                <Input name="anoModelo" placeholder="Ano Modelo" value={clienteCarro.anoModelo} onChange={handleChange} />
              </FormRow>

              <FormRow>
                <Input name="km" placeholder="KM" value={clienteCarro.km} onChange={handleChange} />
                <Input name="valorPago" placeholder="Valor pago" value={clienteCarro.valorPago} onChange={handleChange} />
              </FormRow>

              <FormRow>
                <Input name="gastoEstimado" placeholder="Valor gasto (reparos)" value={clienteCarro.gastoEstimado} onChange={handleChange} />
              </FormRow>

              <div>
                <SmallLabel>Observações</SmallLabel>
                <Textarea name="observacoes" value={clienteCarro.observacoes} onChange={handleChange} />
              </div>

              <div style={{ marginTop: 10 }}>
                <Button type="submit">Adicionar carro do cliente</Button>
                <Button type="button" style={{ marginLeft: 8 }} onClick={() => enviarAvaliadores(clienteCarro)}>Enviar só para avaliadores</Button>
              </div>
            </form>
          </LeftColumn>

          <RightColumn>
            <h4>Resumo / Avaliação</h4>
            <p>Coloque aqui campos gerados automaticamente (FIPE, descontos, observações, valor final etc.).</p>
            <div style={{ flex: 1 }} />
            <div>
              <SmallLabel>Preview para WhatsApp</SmallLabel>
              <pre style={{ whiteSpace: "pre-wrap", background: "#fafafa", padding: 10, borderRadius: 6 }}>
                {negociacao.length === 0 ? "Nenhum veículo na negociação." : negociacao.map((v,i)=> `${i+1}. ${v.modelo} — R$ ${v.preco ?? "—"}`).join("\n")}
              </pre>
            </div>
          </RightColumn>
        </MainPanel>
      </Container>
    </div>
  );
}
