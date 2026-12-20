import FormularioLogin from '../components/FormularioLogin'

export default function LoginAdmin() {
  return (
    <FormularioLogin
      titulo="Acesso administrativo"
      subtitulo="Área restrita à administração da clínica."
      permitidos={['admin']}
    />
  )
}
