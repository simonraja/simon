"use client"

import { useState } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Filter } from "lucide-react"
import type { Expense } from "@/app/page"

interface ExpenseFiltersProps {
  onFilter: (category: string, dateRange: string) => void
  expenses: Expense[]
}

export function ExpenseFilters({ onFilter, expenses }: ExpenseFiltersProps) {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDateRange, setSelectedDateRange] = useState("all")

  // Get unique categories from expenses
  const categories = Array.from(new Set(expenses.map((expense) => expense.category)))

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    onFilter(category, selectedDateRange)
  }

  const handleDateRangeChange = (dateRange: string) => {
    setSelectedDateRange(dateRange)
    onFilter(selectedCategory, dateRange)
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 bg-muted/50 rounded-lg">
      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Filter className="h-4 w-4" />
        Filter by:
      </div>

      <div className="flex flex-col sm:flex-row gap-4 flex-1">
        <div className="space-y-1 flex-1">
          <Label htmlFor="category-filter" className="text-xs text-muted">
            Category
          </Label>
          <Select value={selectedCategory} onValueChange={handleCategoryChange}>
            <SelectTrigger id="category-filter" className="h-8">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1 flex-1">
          <Label htmlFor="date-filter" className="text-xs text-muted">
            Time Period
          </Label>
          <Select value={selectedDateRange} onValueChange={handleDateRangeChange}>
            <SelectTrigger id="date-filter" className="h-8">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">Last 7 Days</SelectItem>
              <SelectItem value="month">Last 30 Days</SelectItem>
              <SelectItem value="year">Last Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
