"use client"

import { useState, useEffect } from "react"
import { ExpenseForm } from "@/components/expense-form"
import { ExpenseList } from "@/components/expense-list"
import { ExpenseStats } from "@/components/expense-stats"
import { ExpenseFilters } from "@/components/expense-filters"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wallet, TrendingUp, Calendar, PieChart } from "lucide-react"

export interface Expense {
  id: string
  title: string
  amount: number
  category: string
  date: string
  createdAt: string
}

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([])
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)

  // Load expenses from localStorage on component mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem("expenses")
    if (savedExpenses) {
      const parsedExpenses = JSON.parse(savedExpenses)
      setExpenses(parsedExpenses)
      setFilteredExpenses(parsedExpenses)
    }
  }, [])

  // Save expenses to localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses))
  }, [expenses])

  const addExpense = (expenseData: Omit<Expense, "id" | "createdAt">) => {
    const newExpense: Expense = {
      ...expenseData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }

    const updatedExpenses = [newExpense, ...expenses]
    setExpenses(updatedExpenses)
    setFilteredExpenses(updatedExpenses)
  }

  const updateExpense = (expenseData: Omit<Expense, "id" | "createdAt">) => {
    if (!editingExpense) return

    const updatedExpenses = expenses.map((expense) =>
      expense.id === editingExpense.id ? { ...expense, ...expenseData } : expense,
    )

    setExpenses(updatedExpenses)
    setFilteredExpenses(updatedExpenses)
    setEditingExpense(null)
  }

  const deleteExpense = (id: string) => {
    const updatedExpenses = expenses.filter((expense) => expense.id !== id)
    setExpenses(updatedExpenses)
    setFilteredExpenses(updatedExpenses)
  }

  const handleFilter = (category: string, dateRange: string) => {
    let filtered = [...expenses]

    // Filter by category
    if (category && category !== "all") {
      filtered = filtered.filter((expense) => expense.category === category)
    }

    // Filter by date range
    if (dateRange && dateRange !== "all") {
      const now = new Date()
      const startDate = new Date()

      switch (dateRange) {
        case "today":
          startDate.setHours(0, 0, 0, 0)
          break
        case "week":
          startDate.setDate(now.getDate() - 7)
          break
        case "month":
          startDate.setMonth(now.getMonth() - 1)
          break
        case "year":
          startDate.setFullYear(now.getFullYear() - 1)
          break
      }

      if (dateRange !== "all") {
        filtered = filtered.filter((expense) => new Date(expense.date) >= startDate)
      }
    }

    setFilteredExpenses(filtered)
  }

  const totalExpenses = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary rounded-lg">
              <Wallet className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Expense Tracker</h1>
          </div>
          <p className="text-muted text-balance">Track your daily expenses and manage your budget effectively</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">${totalExpenses.toFixed(2)}</div>
              <p className="text-xs text-muted">{filteredExpenses.length} transactions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <Calendar className="h-4 w-4 text-muted" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                $
                {expenses
                  .filter((expense) => {
                    const expenseDate = new Date(expense.date)
                    const now = new Date()
                    return expenseDate.getMonth() === now.getMonth() && expenseDate.getFullYear() === now.getFullYear()
                  })
                  .reduce((sum, expense) => sum + expense.amount, 0)
                  .toFixed(2)}
              </div>
              <p className="text-xs text-muted">Current month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average</CardTitle>
              <PieChart className="h-4 w-4 text-muted" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                ${filteredExpenses.length > 0 ? (totalExpenses / filteredExpenses.length).toFixed(2) : "0.00"}
              </div>
              <p className="text-xs text-muted">Per transaction</p>
            </CardContent>
          </Card>

          <ExpenseStats expenses={filteredExpenses} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add/Edit Expense Form */}
          <div className="lg:col-span-1">
            <ExpenseForm
              onSubmit={editingExpense ? updateExpense : addExpense}
              editingExpense={editingExpense}
              onCancelEdit={() => setEditingExpense(null)}
            />
          </div>

          {/* Expense List */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Recent Expenses</span>
                  <span className="text-sm font-normal text-muted">
                    {filteredExpenses.length} of {expenses.length} expenses
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ExpenseFilters onFilter={handleFilter} expenses={expenses} />
                <ExpenseList expenses={filteredExpenses} onEdit={setEditingExpense} onDelete={deleteExpense} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
