
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.Workout;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WorkoutRepository extends JpaRepository<Workout, Long> {

    List<Workout> findByCategory(String category);

    List<Workout> findByDifficultyLevel(String difficultyLevel);

    List<Workout> findByStatus(String status);

    List<Workout> findByTrainerId(Long trainerId);

    List<Workout> findByNameContainingIgnoreCase(String name);
}
