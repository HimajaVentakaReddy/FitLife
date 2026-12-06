
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Expense;
import com.fitlife.fitlife.repository.ExpenseRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;

    public ExpenseService(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    public Expense addExpense(Expense expense) {

        if (expense.getTitle() == null || expense.getTitle().isBlank())
            throw new RuntimeException("Expense title is required");

        if (expense.getCategory() == null || expense.getCategory().isBlank())
            throw new RuntimeException("Expense category is required");

        if (expense.getAmount() <= 0)
            throw new RuntimeException("Amount must be greater than zero");

        if (expense.getExpenseDate() == null)
            expense.setExpenseDate(LocalDate.now());

        if (expense.getExpenseDate().isAfter(LocalDate.now()))
            throw new RuntimeException("Future date is not allowed");

        if (expense.getStatus() == null || expense.getStatus().isBlank())
            expense.setStatus("Pending");

        return expenseRepository.save(expense);
    }

    public List<Expense> getAllExpenses() {
        return expenseRepository.findAll();
    }

    public Expense getExpenseById(Long id) {
        return expenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found"));
    }

    public List<Expense> getExpensesByCategory(String category) {
        return expenseRepository.findByCategory(category);
    }

    public List<Expense> getExpensesByStatus(String status) {
        return expenseRepository.findByStatus(status);
    }

    public List<Expense> getExpensesByPaymentMethod(String method) {
        return expenseRepository.findByPaymentMethod(method);
    }

    public List<Expense> getExpensesByDate(LocalDate date) {
        return expenseRepository.findByExpenseDate(date);
    }

    public List<Expense> getExpensesBetweenDates(
            LocalDate start, LocalDate end) {
        return expenseRepository.findByExpenseDateBetween(start, end);
    }

    public Expense updateExpenseStatus(Long id, String status) {

        if (!status.equalsIgnoreCase("Paid")
                && !status.equalsIgnoreCase("Pending")) {
            throw new RuntimeException("Invalid expense status");
        }

        Expense expense = getExpenseById(id);
        expense.setStatus(status);
        return expenseRepository.save(expense);
    }

    public double getTotalExpenses() {
        return expenseRepository.findByStatus("Paid")
                .stream()
                .mapToDouble(Expense::getAmount)
                .sum();
    }

    public void deleteExpense(Long id) {
        expenseRepository.delete(getExpenseById(id));
    }
}
