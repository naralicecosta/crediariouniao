import type { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: 'Crediário União · Móveis e Eletros em Natal/RN',
  description:
    'Loja de móveis e eletros no Pajuçara, Zona Norte de Natal/RN. Crediário próprio, até 10x sem juros no cartão, entrega e montagem grátis.',
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
