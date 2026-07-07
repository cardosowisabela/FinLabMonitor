import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { CustomButton } from "../components/Button";

function Projetos() {
  const navigate = useNavigate();
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [tipo, setTipo] = useState("Realizado");

  const handleSalvar = async (e) => {
    e.preventDefault();

    // Estrutura no padrão camelCase que o .NET espera
    const payload = {
      projetoId: 1,
      tipo: tipo, // "Orcado" ou "Realizado"
      categoria: "Geral",
      descricao: descricao,
      valorUnitario: parseFloat(valor),
      quantidade: 1,
      valorTotal: parseFloat(valor),
      dataRegistro: new Date().toISOString(),
    };

    try {
      console.log("Enviando payload:", payload); // Verifique isso no F12 > Console
      await api.post("/itensorcamento", payload);

      alert("Item cadastrado com sucesso!");
      navigate("/dashboard");
    } catch (error) {
      console.error("Erro ao salvar:", error.response?.data);
      alert("Erro ao salvar. Verifique o console do navegador (F12).");
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ color: "#2b7a78" }}>Lançar Nova Despesa</h1>
        <CustomButton
          onClick={() => navigate("/dashboard")}
          variant="secondary"
        >
          Voltar
        </CustomButton>
      </div>

      <form
        onSubmit={handleSalvar}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          marginTop: "2rem",
          background: "#222",
          padding: "2rem",
          borderRadius: "8px",
        }}
      >
        <label style={{ color: "#fff" }}>Descrição do Item:</label>
        <input
          type="text"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "4px" }}
        />

        <label style={{ color: "#fff" }}>Valor (R$):</label>
        <input
          type="number"
          step="0.01"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "4px" }}
        />

        <label style={{ color: "#fff" }}>Tipo (Orçado ou Realizado):</label>
        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          style={{ padding: "10px", borderRadius: "4px" }}
        >
          <option value="Orcado">Orçado</option>
          <option value="Realizado">Realizado</option>
        </select>

        <CustomButton
          type="submit"
          variant="primary"
          style={{ marginTop: "1rem" }}
        >
          Salvar Lançamento
        </CustomButton>
      </form>
    </div>
  );
}

export default Projetos;
