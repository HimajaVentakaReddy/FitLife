
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.Staff;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StaffRepository extends JpaRepository<Staff, Long> {

    Staff findByEmail(String email);

    List<Staff> findByRole(String role);

    List<Staff> findByStatus(String status);

    boolean existsByEmail(String email);

    long countByStatus(String status);
}
