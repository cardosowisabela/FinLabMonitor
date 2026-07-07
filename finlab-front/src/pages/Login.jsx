import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CustomButton } from "../components/Button";
import api from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); // Evita que a página recarregue
    try {
      // Faz a requisição POST para o Back-end
      const response = await api.post("/auth/login", { email, senha });

      // Salva o token de segurança na sessão do navegador
      sessionStorage.setItem("token", response.data.token);
      alert("Login realizado com sucesso!");

      // Redireciona para o Dashboard
      navigate("/dashboard");
    } catch (error) {
      alert(
        "Erro ao fazer login. Verifique se o C# está rodando e se o usuário existe.",
      );
    }
  };

  return (
    <div
      style={{
        padding: "2rem",
        maxWidth: "400px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: "#2b7a78" }}>FinLab Monitor</h1>
      <p>Acesso para Pesquisadores</p>

      <form
        onSubmit={handleLogin}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          marginTop: "2rem",
        }}
      >
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
          style={{
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <CustomButton type="submit" variant="primary">
          ENTRAR
        </CustomButton>
      </form>
    </div>
  );
}

export default Login;
