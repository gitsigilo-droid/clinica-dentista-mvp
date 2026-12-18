export default function Tooltip({ texto, children }) {
  return (
    <span className="tooltip" tabIndex={0}>
      {children}
      <span className="tooltip__balao" role="tooltip">
        {texto}
      </span>
    </span>
  )
}
