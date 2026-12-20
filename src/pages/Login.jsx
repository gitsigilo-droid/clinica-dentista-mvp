import FormularioLogin from '../components/FormularioLogin'

export default function Login() {
  return (
    <FormularioLogin
      titulo="Entrar"
      subtitulo="Pacientes e dentistas."
      permitidos={['paciente', 'dentista']}
    />
  )
}
