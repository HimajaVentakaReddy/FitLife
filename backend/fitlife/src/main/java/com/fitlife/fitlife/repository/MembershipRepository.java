
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.Membership;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface MembershipRepository extends JpaRepository<Membership, Long> {

    List<Membership> findByMemberId(Long memberId);

    List<Membership> findByPlanName(String planName);

    List<Membership> findByStatus(String status);

    List<Membership> findByExpiryDateBefore(LocalDate date);

    List<Membership> findByExpiryDateBetween(
            LocalDate startDate, LocalDate endDate);
            long countByStatus(String status);
}
