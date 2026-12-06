
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Equipment;
import com.fitlife.fitlife.repository.EquipmentRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class EquipmentService {

    private final EquipmentRepository equipmentRepository;

    public EquipmentService(EquipmentRepository equipmentRepository) {
        this.equipmentRepository = equipmentRepository;
    }

    public Equipment addEquipment(Equipment equipment) {

        if (equipment.getName() == null || equipment.getName().isBlank())
            throw new RuntimeException("Equipment name is required");

        if (equipment.getQuantity() <= 0)
            throw new RuntimeException("Quantity must be greater than zero");

        if (equipment.getPurchaseCost() < 0)
            throw new RuntimeException("Invalid purchase cost");

        if (equipment.getPurchaseDate() == null)
            equipment.setPurchaseDate(LocalDate.now());

        if (equipment.getPurchaseDate().isAfter(LocalDate.now()))
            throw new RuntimeException("Purchase date cannot be in the future");

        if (equipment.getConditionStatus() == null)
            equipment.setConditionStatus("Good");

        if (equipment.getStatus() == null)
            equipment.setStatus("Available");

        return equipmentRepository.save(equipment);
    }

    public List<Equipment> getAllEquipment() {
        return equipmentRepository.findAll();
    }

    public Equipment getEquipmentById(Long id) {
        return equipmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Equipment not found"));
    }

    public List<Equipment> getByCategory(String category) {
        return equipmentRepository.findByCategory(category);
    }

    public List<Equipment> getByStatus(String status) {
        return equipmentRepository.findByStatus(status);
    }

    public List<Equipment> getByCondition(String condition) {
        return equipmentRepository.findByConditionStatus(condition);
    }

    public List<Equipment> searchEquipment(String name) {
        return equipmentRepository.findByNameContainingIgnoreCase(name);
    }

    public Equipment updateEquipment(Long id, Equipment updatedEquipment) {

        Equipment equipment = getEquipmentById(id);

        equipment.setName(updatedEquipment.getName());
        equipment.setCategory(updatedEquipment.getCategory());
        equipment.setQuantity(updatedEquipment.getQuantity());
        equipment.setPurchaseCost(updatedEquipment.getPurchaseCost());
        equipment.setConditionStatus(updatedEquipment.getConditionStatus());
        equipment.setStatus(updatedEquipment.getStatus());

        return equipmentRepository.save(equipment);
    }

    public Equipment updateMaintenance(Long id) {

        Equipment equipment = getEquipmentById(id);

        equipment.setLastMaintenanceDate(LocalDate.now());
        equipment.setConditionStatus("Good");

        return equipmentRepository.save(equipment);
    }

    public long getAvailableEquipmentCount() {
        return equipmentRepository.countByStatus("Available");
    }

    public void deleteEquipment(Long id) {
        equipmentRepository.delete(getEquipmentById(id));
    }
}
