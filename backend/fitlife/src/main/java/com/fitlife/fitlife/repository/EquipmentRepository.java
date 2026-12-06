
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.Equipment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EquipmentRepository extends JpaRepository<Equipment, Long> {

    List<Equipment> findByCategory(String category);

    List<Equipment> findByStatus(String status);

    List<Equipment> findByConditionStatus(String conditionStatus);

    List<Equipment> findByNameContainingIgnoreCase(String name);

    long countByStatus(String status);
}
