
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findByCategory(String category);

    List<Expense> findByStatus(String status);

    List<Expense> findByExpenseDate(LocalDate date);

    List<Expense> findByExpenseDateBetween(
            LocalDate startDate, LocalDate endDate);

    List<Expense> findByPaymentMethod(String paymentMethod);
}
