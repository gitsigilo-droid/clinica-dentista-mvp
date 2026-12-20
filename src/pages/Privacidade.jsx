import { Link } from 'react-router-dom'

const ARMAZENAMENTO = [
  ['odontovida:sessao', 'Mantém você logado.', 'Essencial'],
  ['odontovida:agendamentos:v2', 'Guarda as consultas marcadas.', 'Essencial'],
  ['odontovida:servicos', 'Guarda a lista de serviços e preços.', 'Essencial'],
  ['odontovida:cookies', 'Lembra a sua resposta ao aviso de cookies.', 'Essencial'],
]

export default function Privacidade() {
  return (
    <div className="container texto-longo">
      <h1>Política de Privacidade</h1>
      <p className="dica">Última atualização: 20 de dezembro de 2026</p>

      <p>
        A OdontoVida respeita a sua privacidade. Aqui você vê quais dados usamos, para que usamos e como
        pode controlá-los, de acordo com a Lei Geral de Proteção de Dados (Lei 13.709/2018, a LGPD).
      </p>
      <p>
        <strong>Aviso:</strong> este site é um projeto acadêmico. Os dados que você digita ficam apenas no
        seu navegador e não são enviados a nenhum servidor.
      </p>

      <h2>1. Quais dados usamos</h2>
      <ul>
        <li><strong>Para entrar:</strong> nome e e-mail.</li>
        <li><strong>Para agendar:</strong> nome, telefone, serviço, dentista, data e horário da consulta.</li>
        <li><strong>Do aviso de cookies:</strong> a escolha que você fez.</li>
      </ul>
      <p>As respostas da triagem da página inicial não são guardadas.</p>

      <h2>2. Para que usamos</h2>
      <ul>
        <li>Marcar, mostrar e cancelar as suas consultas.</li>
        <li>Permitir que o dentista veja a agenda dele e entre em contato, se precisar.</li>
        <li>Gerar relatórios internos da clínica, como faturamento e número de consultas.</li>
      </ul>

      <h2>3. Base legal</h2>
      <p>
        Tratamos os dados para executar o agendamento que você pediu (art. 7º, V, da LGPD). Para qualquer
        uso que dependa da sua escolha, pedimos o seu consentimento (art. 7º, I).
      </p>

      <h2>4. Onde ficam os dados</h2>
      <p>
        No armazenamento local do seu navegador. Não existe banco de dados externo e não compartilhamos
        dados com terceiros. Se você limpar os dados do site no navegador, tudo é apagado.
      </p>

      <h2>5. Cookies e armazenamento local</h2>
      <p>
        Não usamos cookies de publicidade, de análise ou de terceiros. Usamos só o armazenamento local do
        navegador, necessário para o site funcionar:
      </p>
      <table className="tabela">
        <thead>
          <tr><th>Nome</th><th>Para que serve</th><th>Tipo</th></tr>
        </thead>
        <tbody>
          {ARMAZENAMENTO.map(([nome, uso, tipo]) => (
            <tr key={nome}><td><code>{nome}</code></td><td>{uso}</td><td>{tipo}</td></tr>
          ))}
        </tbody>
      </table>
      <p>
        Como todos são essenciais, recusar os cookies não impede o uso do site. Você pode mudar a sua
        escolha a qualquer momento pelo link "Preferências de cookies", no rodapé.
      </p>

      <h2>6. Seus direitos</h2>
      <p>A LGPD garante a você, entre outros direitos:</p>
      <ul>
        <li>saber se tratamos dados seus e acessá-los;</li>
        <li>corrigir dados incompletos ou errados;</li>
        <li>pedir a eliminação dos dados;</li>
        <li>pedir a portabilidade dos dados;</li>
        <li>retirar o consentimento quando quiser.</li>
      </ul>
      <p>
        Na prática: você pode cancelar consultas em <Link to="/meus-agendamentos">Meus agendamentos</Link> e
        apagar todos os dados limpando o armazenamento do site no navegador.
      </p>

      <h2>7. Segurança</h2>
      <p>
        O login deste projeto é simulado, apenas para demonstração. Num sistema em produção, as senhas
        seriam guardadas de forma criptografada em um servidor seguro.
      </p>

      <h2>8. Crianças e adolescentes</h2>
      <p>
        Consultas de menores de 18 anos devem ser marcadas por um responsável legal, que assume o
        tratamento dos dados da criança.
      </p>

      <h2>9. Contato</h2>
      <p>
        Dúvidas sobre privacidade: <code>privacidade@odontovida.com</code> (endereço de exemplo).
      </p>

      <h2>10. Mudanças nesta política</h2>
      <p>Se algo mudar, atualizamos esta página e a data no topo.</p>
    </div>
  )
}
