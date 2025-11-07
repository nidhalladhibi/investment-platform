import React from 'react'
import FundCard from '../components/FundCard'

export default function Home() {
  const funds = [
    { title: 'Crypto Growth Fund', description: 'Investissez dans un portefeuille crypto équilibré.', profit: 12.4 },
    { title: 'Tech Startup Fund', description: 'Participez à la croissance des startups technologiques.', profit: 9.8 },
  ]

  return (
    <div>
      <h1 className="text-center mb-4">Bienvenue sur InvestBox</h1>
      {funds.map((fund, i) => (
        <FundCard key={i} {...fund} />
      ))}
    </div>
  )
}
