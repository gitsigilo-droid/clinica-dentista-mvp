import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Servicos from './pages/Servicos'
import ServicoDetalhe from './pages/ServicoDetalhe'
import Agendar from './pages/Agendar'
import MeusAgendamentos from './pages/MeusAgendamentos'
import Login from './pages/Login'
import Painel from './pages/Painel'
import Clinica from './pages/Clinica'
import Privacidade from './pages/Privacidade'
import CookieBanner from './components/CookieBanner'
import LoginAdmin from './pages/LoginAdmin'
import AdminLayout from './pages/admin/AdminLayout'
import Relatorios from './pages/admin/Relatorios'
import AdminServicos from './pages/admin/AdminServicos'
import AdminAgendamentos from './pages/admin/AdminAgendamentos'
import RotaProtegida from './components/RotaProtegida'
import NaoEncontrada from './pages/NaoEncontrada'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/servicos/:id" element={<ServicoDetalhe />} />
          <Route path="/login" element={<Login />} />
          <Route path="/clinica" element={<Clinica />} />
          <Route path="/privacidade" element={<Privacidade />} />
          <Route path="/agendar" element={<RotaProtegida perfil="paciente"><Agendar /></RotaProtegida>} />
          <Route path="/meus-agendamentos" element={<RotaProtegida perfil="paciente"><MeusAgendamentos /></RotaProtegida>} />
          <Route path="/painel" element={<RotaProtegida perfil="dentista"><Painel /></RotaProtegida>} />
          <Route path="/admin/login" element={<LoginAdmin />} />
          <Route path="/admin" element={<RotaProtegida perfil="admin"><AdminLayout /></RotaProtegida>}>
            <Route index element={<Relatorios />} />
            <Route path="agendamentos" element={<AdminAgendamentos />} />
            <Route path="servicos" element={<AdminServicos />} />
          </Route>
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Footer />
      <CookieBanner />
    </>
  )
}
