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
import Admin from './pages/Admin'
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
          <Route path="/agendar" element={<RotaProtegida perfil="paciente"><Agendar /></RotaProtegida>} />
          <Route path="/meus-agendamentos" element={<RotaProtegida perfil="paciente"><MeusAgendamentos /></RotaProtegida>} />
          <Route path="/painel" element={<RotaProtegida perfil="dentista"><Painel /></RotaProtegida>} />
          <Route path="/admin" element={<RotaProtegida perfil="admin"><Admin /></RotaProtegida>} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
