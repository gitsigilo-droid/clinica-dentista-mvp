# OdontoVida

Front-end de uma clínica odontológica feito em React. O paciente vê os serviços, escolhe dentista, data e horário e acompanha as consultas. O dentista tem uma agenda própria e a administração cuida de serviços, preços, agendamentos e relatórios.

Trabalho do MVP de Desenvolvimento Front-end Avançado.

Não há backend. Os dados vêm de arquivos JSON locais, com um atraso simulado, e o que o usuário cria fica no `localStorage` do navegador.

## Como rodar

Precisa do [Node.js](https://nodejs.org) 18 ou mais novo.

```bash
git clone https://github.com/gitsigilo-droid/clinica-dentista-mvp.git
cd clinica-dentista-mvp
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Contas para testar

Senha de todas: `123456`.

| Perfil | E-mail | Onde entra |
|---|---|---|
| Paciente | `ana@email.com` ou `bruno@email.com` | `/login` |
| Dentista | `helena@odontovida.com`, `rafael@odontovida.com` ou `camila@odontovida.com` | `/login` |
| Administração | `admin@odontovida.com` | `/admin/login` (link no rodapé) |

O login é simulado: usuários e senhas ficam num JSON. Serve para mostrar o fluxo, não protege nada de verdade.

## Telas

- **Início:** apresentação, triagem rápida e serviços em destaque.
- **Serviços:** busca e filtro por categoria. Os filtros ficam na URL.
- **Detalhe do serviço:** `/servicos/:id`.
- **Agendar** e **Meus agendamentos:** só para paciente logado. Cada paciente vê as próprias consultas.
- **Painel do dentista:** agenda do dentista, resumo do dia, concluir e cancelar consultas.
- **Administração:** menu lateral que abre ao passar o mouse, com relatórios, agendamentos e gestão de serviços e preços.
- **A clínica:** galeria de fotos, e um carrossel na página inicial. As fotos ficam em `public/img` e são listadas em `src/data/fotos.json`.
- **Política de Privacidade** e aviso de cookies.
- **404** para endereços que não existem.

## Rotas e hooks

- `useNavigate`: botões dos cartões, redirecionamento depois do login e do agendamento, botão da 404.
- `useParams`: o detalhe do serviço lê o `:id`.
- `useLocation`: a rota protegida guarda a página pedida e o login volta para ela. A 404 mostra o endereço digitado.
- `useSearchParams`: busca e filtros dos serviços.
- `RotaProtegida` redireciona quem não está logado ou não tem o perfil certo.

## Componentes reutilizados

`Botao`, `Carrossel`, `Alerta`, `Loader`, `Modal`, `Tooltip`, `CartaoServico`, `CartaoResumo`, `CampoBusca`, `EstadoVazio`, `FormularioLogin` e `Icone` aparecem em várias páginas. Os `.jsx` ficam em `src/components`.

## Estrutura

```
src/
  components/   componentes reutilizáveis
  pages/        uma página por rota (admin/ tem as abas da administração)
  context/      usuário logado
  services/     leitura dos JSON e armazenamento dos agendamentos
  data/         JSON que simula o servidor
  styles/       CSS global
  relatorios.js cálculos dos relatórios
  App.jsx       rotas
```

Os dados de exemplo incluem seis meses de histórico fictício (`src/services/historico.js`). Para voltar ao início, limpe os dados do site no navegador.

Para ver a tela de erro de carregamento, abra `/servicos?erro=1`.

## Tecnologias

React 18, React Router 6, Vite 5 e CSS puro.
