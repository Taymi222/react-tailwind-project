function Button({ children, variant = "primary" }) {
  const base = "px-6 py-2 rounded-md font-medium transition"

  const styles = {
    primary: "bg-green-600 text-white hover:bg-green-700",
    outline: "text-green-600 hover:underline",
  }

  return (
    <button className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  )
}

export default Button