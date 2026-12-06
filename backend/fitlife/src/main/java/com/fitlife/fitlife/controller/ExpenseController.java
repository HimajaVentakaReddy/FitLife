
package com.fitlife.fitlife.controller;

import com.fitlife.fitlife.entity.Expense;
import com.fitlife.fitlife.service.ExpenseService;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin(origins = "*")
public class ExpenseController {

    private final ExpenseService expenseService;

    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    @PostMapping
    public Expense addExpense(@RequestBody Expense expense) {
        return expenseService.addExpense(expense);
    }

    @GetMapping
    public List<Expense> getAllExpenses() {
        return expenseService.getAllExpenses();
    }

    @GetMapping("/{id}")
    public Expense getExpenseById(@PathVariable Long id) {
        return expenseService.getExpenseById(id);
    }

    @GetMapping("/category/{category}")
    public List<Expense> getExpensesByCategory(
            @PathVariable String category) {
        return expenseService.getExpensesByCategory(category);
    }

    @GetMapping("/status/{status}")
    public List<Expense> getExpensesByStatus(
            @PathVariable String status) {
        return expenseService.getExpensesByStatus(status);
    }

    @GetMapping("/method/{method}")
    public List<Expense> getExpensesByPaymentMethod(
            @PathVariable String method) {
        return expenseService.getExpensesByPaymentMethod(method);
    }

    @GetMapping("/date/{date}")
    public List<Expense> getExpensesByDate(@PathVariable LocalDate date) {
        return expenseService.getExpensesByDate(date);
    }

    @GetMapping("/between")
    public List<Expense> getExpensesBetweenDates(
            @RequestParam LocalDate start,
            @RequestParam LocalDate end) {
        return expenseService.getExpensesBetweenDates(start, end);
    }

    @PutMapping("/{id}/status")
    public Expense updateExpenseStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        return expenseService.updateExpenseStatus(id, status);
    }

    @GetMapping("/total")
    public double getTotalExpenses() {
        return expenseService.getTotalExpenses();
    }

    @DeleteMapping("/{id}")
    public String deleteExpense(@PathVariable Long id) {
        expenseService.deleteExpense(id);
        return "Expense deleted successfully!";
    }
}
