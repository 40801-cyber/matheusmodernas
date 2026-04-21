import imagem from "./assets/imagem.png"
import seta from "./assets/seta.png"

import './App.css'

export default function App() {
  return (
    <>
      <main>
        <header>
          <img src={seta} alt="" className="voltar"/>
          <p>Faça Login a Sua Conta</p>
        </header>


        <section>
            <div className="container">
              <img src={imagem} alt="" className="imagem" />
              <label className="label">
                <p>Digite seu e-mail</p>
                <input type="text" placeholder="exemplo@email.com"/>
              </label>
              <label className="label">
                <p>Senha</p>
                <input type="password" placeholder="senha123"/>
              </label>
              <button className="botao">Logar</button>
            </div>
        </section>
      </main>
    </>
  )
}