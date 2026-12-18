# Sorriso Claro · Front-end de clínica odontológica

Front-end em React para uma clínica odontológica fictícia. O paciente vê os serviços, descobre qual combina com o que sente, escolhe dentista, data e horário, e gerencia as consultas marcadas.

Projeto do MVP da disciplina **Desenvolvimento Front-end Avançado**.

> Não existe backend. As "requisições" leem arquivos JSON locais com um atraso simulado, e os agendamentos ficam no `localStorage` do navegador.

## Funcionalidades

- **Início**: apresentação, triagem ("o que você está sentindo?") e serviços em destaque
- **Serviços**: busca, filtro por categoria (guardados na URL), mensagem de "nenhum serviço encontrado"
- **Detalhe do serviço** (`/servicos/:id`)
- **Agendar**: formulário com validação, horários por dentista e data, horários já reservados riscados
- **Meus agendamentos**: lista e cancelamento com modal de confirmação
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

Para ver a tela de erro de carregamento, abra `/servicos?erro=1`.

## Estrutura de pastas

```
src/
├── components/   # componentes reutilizáveis
├── pages/        # uma página por rota
├── services/     # api.js: leitura dos JSON e agendamentos
├── data/         # JSON simulando o servidor
├── styles/       # CSS global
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
| `Modal` | cancelamento em Meus agendamentos |
| `CampoBusca`, `EstadoVazio`, `Header`, `Footer`, `Triagem` | ver código |

## Navegação (React Router)

- `useNavigate`: botões dos cartões, redirecionamento após agendar, botão do 404
- `useParams`: `ServicoDetalhe` lê o `:id`
- `useLocation`: `MeusAgendamentos` lê o `state` enviado após o agendamento, e o 404 mostra a URL inválida
- `useSearchParams`: busca e filtros em `/servicos`, e serviço pré-selecionado em `/agendar?servico=3`
- Rota `*` renderiza a página 404

## Usabilidade

Loaders, alertas de sucesso/erro/aviso, tooltips, mensagens de lista vazia, validação inline no formulário, botão com estado de carregamento, menu que vira hambúrguer no celular e layout responsivo.
