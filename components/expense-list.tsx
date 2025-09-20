"use client"

import { Button } from "@/components/ui/button"
import { Edit3, Trash2, Calendar, Tag, DollarSign } from "lucide-react"
import type { Expense } from "@/app/page"

interface ExpenseListProps {
  expenses: Expense[]
  onEdit: (expense: Expense) => void
  onDelete: (id: string) => void
}

export function ExpenseList({ expenses, onEdit, onDelete }: ExpenseListProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const handleDelete = (expense: Expense) => {
    if (confirm(`Are you sure you want to delete "${expense.title}"?`)) {
      onDelete(expense.id)
    }
  }

  if (expenses.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
          <DollarSign className="h-12 w-12 text-muted" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">No expenses found</h3>
        <p className="text-muted">Add your first expense to get started tracking your spending.</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="flex items-center justify-between p-4 bg-card rounded-lg border border-border hover:shadow-sm transition-shadow"
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="font-medium text-card-foreground truncate">{expense.title}</h3>
              <span className="text-lg font-bold text-secondary">${expense.amount.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted">
              <div className="flex items-center gap-1">
                <Tag className="h-3 w-3" />
                {expense.category}
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {formatDate(expense.date)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 ml-4">
            <Button variant="outline" size="sm" onClick={() => onEdit(expense)} className="h-8 w-8 p-0">
              <Edit3 className="h-3 w-3" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDelete(expense)}
              className="h-8 w-8 p-0 text-destructive hover:text-destructive-foreground hover:bg-destructive"
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
