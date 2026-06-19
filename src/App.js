import logo from './logo.svg';
import './App.css';
import { useState } from "react"

function App() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [tipomensagem, setTipoMensagem] = useState("");


  const handleLogin = async () => {
    try {
      const resposta = await
        fetch("http://localhost3001/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email,
            senha: senha
          })

        });

      const dados = await resposta.json();

      if (dados.sucesso) {
        setMensagem("Login realizado com sucesso")
        setTipoMensagem("Sucesso")
      } else {
        setMensagem("Usuario ou senha inválidos!")
        setTipoMensagem("Erro")
      }
    } catch (erro) {
      console.error(erro)
      setMensagem("Erro ao ao conectar")
      setTipoMensagem("Erro")
    }
  };

  return (
    <div className="container">
      <div className="box">
        <h2>LOGIN</h2>

        <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)}></input>
        <br></br>

        <input type="password" placeholder="Senha" onChange={(e) => setSenha(e.target.value)}></input>
        <br></br>

        <button onClick={handleLogin}>Entrar</button>

        <p className={tipomensagem}>{mensagem}</p>
      </div>
    </div>
  )
}
export default App;