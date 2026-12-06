
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

    List<Feedback> findByMemberId(Long memberId);

    List<Feedback> findByRating(int rating);

    List<Feedback> findByStatus(String status);

    List<Feedback> findBySubject(String subject);

    long countByRating(int rating);
}
