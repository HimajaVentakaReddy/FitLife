
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.WorkoutSchedule;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface WorkoutScheduleRepository
        extends JpaRepository<WorkoutSchedule, Long> {

    List<WorkoutSchedule> findByMemberId(Long memberId);

    List<WorkoutSchedule> findByTrainerId(Long trainerId);

    List<WorkoutSchedule> findByWorkoutId(Long workoutId);

    List<WorkoutSchedule> findByScheduleDate(LocalDate date);

    List<WorkoutSchedule> findByStatus(String status);

    List<WorkoutSchedule> findByScheduleDateBetween(
            LocalDate startDate, LocalDate endDate);

    long countByStatus(String status);
}
