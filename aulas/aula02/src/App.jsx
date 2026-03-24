import './App.css';
import logo from './assets/learn-svgrepo-com.svg';

// ALT + SHIFT + F = Formata o código

function App() {
  ///JSX = JS + XML
  return (
    <main>
      {/* chaves no JSX aceita código JS */}
      <img src={logo} alt="logo-aluno-online" />
      <h1>Aluno Online</h1>
      <label htmlDor="matricula">Matricula</label>
      <input type="number" id="matricula" name="matricula" />
      <label htmlFor="senha">Senha</label>
      <input type="password" id="senha" name="senha" />
      <button type="submit">Entrar</button>
    </main>
  );

}

export default App;