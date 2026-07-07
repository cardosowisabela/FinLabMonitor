import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { CustomButton } from "../components/Button";

function Dashboard() {
  const [metricas, setMetricas] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Busca os dados do projeto número 1
    api
      .get("/itensorcamento/dashboard/1")
      .then((response) => {
        setMetricas(response.data);
      })
      .catch((error) => {
        console.log("Nenhuma métrica encontrada:", error);
      });
  }, []);

  return (
    <div
      style={{
        padding: "2rem",
        maxWidth: "800px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h1>Dashboard Financeiro</h1>
      <p>Acompanhamento de orçamento de pesquisa.</p>

      <div style={{ marginTop: "1.5rem", marginBottom: "2rem" }}>
        <CustomButton onClick={() => navigate("/projetos")} variant="primary">
          + Novo Lançamento
        </CustomButton>
      </div>

      {metricas && (metricas.totalOrcado > 0 || metricas.totalRealizado > 0) ? (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "2rem",
            background: "#222",
            padding: "2rem",
            borderRadius: "8px",
          }}
        >
          <div>
            <h3 style={{ color: "#2b7a78" }}>RECEITA (Orçado)</h3>
            <h2 style={{ color: "#fff" }}>
              R$ {metricas.totalOrcado.toFixed(2)}
            </h2>
          </div>
          <div>
            <h3 style={{ color: "#d9534f" }}>DESPESA (Realizado)</h3>
            <h2 style={{ color: "#fff" }}>
              R$ {metricas.totalRealizado.toFixed(2)}
            </h2>
          </div>
          <div>
            <h3 style={{ color: "#0275d8" }}>SALDO FINAL</h3>
            <h2 style={{ color: "#fff" }}>
              R$ {metricas.saldoFinal.toFixed(2)}
            </h2>
          </div>
        </div>
      ) : (
        <div
          style={{
            marginTop: "2rem",
            padding: "2rem",
            border: "1px dashed #ccc",
            textAlign: "center",
          }}
        >
          <p>
            Nenhuma métrica encontrada. Registre um item de orçamento primeiro!
          </p>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
