import React from 'react'

export default function Day1JSX() {
  // 1. Dynamic Variables
  const name = "Shubham"
  const age = 22
  const isDeveloper = true
  const user = {
    role: "Frontend Developer",
    city: "Ajmer"
  }

  return (
    <div className="p-6 max-w-md mx-auto bg-slate-800 text-white rounded-xl shadow-md space-y-4 my-8">
      {/* Dynamic Header */}
      <h1 className="text-2xl font-bold text-sky-400">
        Welcome, {name}!
      </h1>

      {/* Expressions inside JSX */}
      <p className="text-gray-300">
        Age next year: <span className="font-semibold text-amber-300">{age + 1}</span>
      </p>

      {/* Accessing Object Properties */}
      <div className="bg-slate-700 p-3 rounded-lg">
        <p>Role: {user.role}</p>
        <p>Location: {user.city}</p>
      </div>

      {/* Ternary Condition Inside JSX */}
      <p className="text-sm">
        Status: {isDeveloper ? "🚀 Active Developer" : "😴 Learner"}
      </p>
    </div>
  )
}