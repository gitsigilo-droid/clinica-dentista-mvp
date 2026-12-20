# OdontoVida · Front-end de clínica odontológica

Front-end em React para uma clínica odontológica fictícia. O paciente vê os serviços, descobre qual combina com o que sente, escolhe dentista, data e horário, e gerencia as consultas marcadas.

Projeto do MVP da disciplina **Desenvolvimento Front-end Avançado**.

> Não existe backend. As "requisições" leem arquivos JSON locais com um atraso simulado, e os agendamentos ficam no `localStorage` do navegador.

## Funcionalidades

- **Início**: apresentação, triagem ("o que você está sentindo?") e serviços em destaque
- **Serviços**: busca, filtro por categoria (guardados na URL), mensagem de "nenhum serviço encontrado"
- **Detalhe do serviço** (`/servicos/:id`)
- **Login simulado** (`/login`) para paciente e dentista, e uma página separada para a administração (`/admin/login`, link no rodapé)
- **Agendar** (só paciente logado): formulário com validação, horários por dentista e data, horários já reservados riscados
- **Meus agendamentos** (só paciente logado): cada paciente vê apenas as próprias consultas e pode cancelar, com modal de confirmação
- **Painel do dentista** (`/painel`, só dentista logado): agenda do próprio dentista, resumo do dia, filtros, concluir e cancelar consultas
- **Administração** (`/admin`, só administração), com menu lateral que recolhe e abre ao passar o mouse:
  - **Relatórios:** faturamento, ticket médio, cancelamentos, gráfico dos últimos 6 meses, desempenho por dentista, serviços mais procurados e exportação em CSV
  - **Agendamentos:** todas as consultas, com filtros por mês, dentista, situação e paciente, e ações de concluir e cancelar
  - **Serviços e preços:** criar, editar, ativar/desativar e excluir serviços
- **404** para rotas inexistentes

## Tecnologias

React 18, React Router 6, Vite 5, CSS puro.

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org) 18 ou superior.

```bash
git clone <url-do-repositorio>
cd clinica-dentista-mvp
npm install
npm run dev
```

Abra o endereço mostrado no terminal (normalmente http://localhost:5173).

Outros comandos:

```bash
npm run build     # gera a versão de produção em /dist
npm run preview   # serve a versão de produção localmente
```

### Contas de demonstração

Senha de todas: `123456`.

| Perfil | E-mail |
|---|---|
| Paciente | `ana@email.com`, `bruno@email.com` |
| Administração | `admin@odontovida.com` |
| Dentista | `helena@odontovida.com`, `rafael@odontovida.com`, `camila@odontovida.com` |

> O login é **simulado**: usuários e senhas ficam em JSON no código, e a sessão no `localStorage`. Serve para demonstrar o fluxo, não oferece segurança real. Em um sistema de verdade isso viria de uma API com autenticação.

Os dados de exemplo incluem 6 meses de histórico fictício, gerado em `src/services/historico.js`. Para recomeçar do zero, limpe os dados do site no navegador.

Para ver a tela de erro de carregamento, abra `/servicos?erro=1`.

## Estrutura de pastas

```
src/
├── components/   # componentes reutilizáveis
├── pages/        # uma página por rota
├── services/     # api.js: leitura dos JSON e agendamentos
├── data/         # JSON simulando o servidor
├── styles/       # CSS global
├── context/      # AuthContext: usuário logado
├── relatorios.js # cálculos dos relatórios (funções puras)
├── hooks.js      # useCarregar (carregando / erro / dados)
├── App.jsx       # rotas
└── main.jsx      # ponto de entrada
```

## Componentes reutilizados

| Componente | Onde aparece |
|---|---|
| `Botao` | todas as páginas |
| `Alerta` | Início, Serviços, Detalhe, Agendar, Meus agendamentos |
| `Loader` | Início, Serviços, Detalhe, Agendar, Triagem |
| `CartaoServico` | Início e Serviços |
| `Tooltip` | cartões de serviço e formulário de agendamento |
| `Modal` | cancelamento em Meus agendamentos e no Painel |
| `CartaoResumo` | números do Painel do dentista |
| `RotaProtegida` | Agendar, Meus agendamentos, Painel e Administração |
| `GraficoBarras` | gráfico de faturamento da Administração (CSS puro) |
| `CampoBusca`, `EstadoVazio`, `Header`, `Footer`, `Triagem` | ver código |

## Navegação (React Router)

- `useNavigate`: botões dos cartões, redirecionamento após agendar, botão do 404
- `useParams`: `ServicoDetalhe` lê o `:id`
- `useLocation`: `RotaProtegida` guarda a página pedida e o `Login` volta para ela depois de entrar. `MeusAgendamentos` lê o `state` enviado após o agendamento, e o 404 mostra a URL inválida
- `useSearchParams`: busca e filtros em `/servicos`, e serviço pré-selecionado em `/agendar?servico=3`
- `RotaProtegida` usa `<Navigate>` para mandar quem não está logado para `/login` e quem tem o perfil errado para a página certa
- Rota `*` renderiza a página 404

## Usabilidade

Loaders, alertas de sucesso/erro/aviso, tooltips, mensagens de lista vazia, validação inline no formulário, botão com estado de carregamento, menu que vira hambúrguer no celular e layout responsivo.
