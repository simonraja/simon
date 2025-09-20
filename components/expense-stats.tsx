"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3 } from "lucide-react"
import type { Expense } from "@/app/page"

interface ExpenseStatsProps {
  expenses: Expense[]
}

export function ExpenseStats({ expenses }: ExpenseStatsProps) {
  // Calculate top category
  const categoryTotals = expenses.reduce(
    (acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount
      return acc
    },
    {} as Record<string, number>,
  )

  const topCategory = Object.entries(categoryTotals).reduce(
    (max, [category, amount]) => (amount > max.amount ? { category, amount } : max),
    { category: "None", amount: 0 },
  )

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Top Category</CardTitle>
        <BarChart3 className="h-4 w-4 text-muted" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">${topCategory.amount.toFixed(2)}</div>
        <p className="text-xs text-muted">{topCategory.category}</p>
      </CardContent>
    </Card>
  )
}
