
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.Member;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MemberRepository extends JpaRepository<Member, Long> {

    Member findByEmail(String email);

    List<Member> findByStatus(String status);

    List<Member> findByPlan(String plan);

    boolean existsByEmail(String email);

    long countByStatus(String status);
}
