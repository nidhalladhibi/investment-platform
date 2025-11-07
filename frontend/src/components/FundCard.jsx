import React from 'react'

export default function FundCard({ title, description, profit }) {
  return (
    <div className="card shadow-sm my-3">
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{description}</p>
        <p><strong>Rendement :</strong> {profit}%</p>
        <button className="btn btn-primary">Investir</button>
      </div>
    </div>
  )
}
