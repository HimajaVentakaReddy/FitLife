
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Staff;
import com.fitlife.fitlife.repository.StaffRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class StaffService {

    private final StaffRepository staffRepository;

    public StaffService(StaffRepository staffRepository) {
        this.staffRepository = staffRepository;
    }

    public Staff addStaff(Staff staff) {

        if (staff.getName() == null || staff.getName().isBlank())
            throw new RuntimeException("Staff name is required");

        if (staff.getEmail() == null || staff.getEmail().isBlank())
            throw new RuntimeException("Email is required");

        if (staffRepository.existsByEmail(staff.getEmail()))
            throw new RuntimeException("Email already exists");

        if (staff.getSalary() < 0)
            throw new RuntimeException("Invalid salary");

        if (staff.getJoiningDate() == null)
            staff.setJoiningDate(LocalDate.now());

        if (staff.getJoiningDate().isAfter(LocalDate.now()))
            throw new RuntimeException("Joining date cannot be in the future");

        if (staff.getStatus() == null || staff.getStatus().isBlank())
            staff.setStatus("Active");

        return staffRepository.save(staff);
    }

    public List<Staff> getAllStaff() {
        return staffRepository.findAll();
    }

    public Staff getStaffById(Long id) {
        return staffRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Staff not found"));
    }

    public List<Staff> getStaffByRole(String role) {
        return staffRepository.findByRole(role);
    }

    public List<Staff> getStaffByStatus(String status) {
        return staffRepository.findByStatus(status);
    }

    public Staff updateStaff(Long id, Staff updatedStaff) {

        Staff staff = getStaffById(id);

        staff.setName(updatedStaff.getName());
        staff.setPhone(updatedStaff.getPhone());
        staff.setRole(updatedStaff.getRole());
        staff.setSalary(updatedStaff.getSalary());
        staff.setStatus(updatedStaff.getStatus());

        return staffRepository.save(staff);
    }

    public long getActiveStaffCount() {
        return staffRepository.countByStatus("Active");
    }

    public void deleteStaff(Long id) {
        staffRepository.delete(getStaffById(id));
    }
}
