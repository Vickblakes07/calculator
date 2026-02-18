type ButtonProps = {
  label: string
  onClick: (value: string) => void
  className?: string
}

const Button = ({ label, onClick, className = "" }: ButtonProps) => {
  return (
    <button
      onClick={() => onClick(label)}
      className={`p-4 rounded-xl text-xl font-semibold transition-all duration-150
      bg-gray-800 hover:bg-gray-700 active:scale-90 ${className}`}
    >
      {label}
    </button>
  )
}

export default Button
