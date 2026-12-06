
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.DietPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface DietPlanRepository extends JpaRepository<DietPlan, Long> {

    List<DietPlan> findByMemberId(Long memberId);

    List<DietPlan> findByGoal(String goal);

    List<DietPlan> findByStatus(String status);

    List<DietPlan> findByStartDateBetween(
            LocalDate startDate, LocalDate endDate);

    List<DietPlan> findByEndDateBefore(LocalDate date);

    long countByStatus(String status);
}
