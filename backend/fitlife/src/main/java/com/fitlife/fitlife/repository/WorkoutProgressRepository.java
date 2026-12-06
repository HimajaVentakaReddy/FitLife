
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.WorkoutProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface WorkoutProgressRepository
        extends JpaRepository<WorkoutProgress, Long> {

    List<WorkoutProgress> findByMemberId(Long memberId);

    List<WorkoutProgress> findByWorkoutId(Long workoutId);

    List<WorkoutProgress> findByProgressDate(LocalDate date);

    List<WorkoutProgress> findByProgressDateBetween(
            LocalDate startDate, LocalDate endDate);

    List<WorkoutProgress> findByMemberIdAndProgressDateBetween(
            Long memberId, LocalDate startDate, LocalDate endDate);
}
