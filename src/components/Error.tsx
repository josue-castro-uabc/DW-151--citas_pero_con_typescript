import React from 'react'

// Usar children significa recibir múltiples líneas.
const Error = ({children}: {children: React.ReactNode}) => {
  return (
    <p className="text-red-500 text-sm mt-1">{children}</p>
  )
}

export default Error