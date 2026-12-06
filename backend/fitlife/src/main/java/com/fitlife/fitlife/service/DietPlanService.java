
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.DietPlan;
import com.fitlife.fitlife.entity.Member;
import com.fitlife.fitlife.repository.DietPlanRepository;
import com.fitlife.fitlife.repository.MemberRepository;
import org.springframework.stereotype.Service;
import org.springframework.scheduling.annotation.Scheduled;
import java.time.LocalDate;
import java.util.List;

@Service
public class DietPlanService {

    private final DietPlanRepository dietPlanRepository;
    private final MemberRepository memberRepository;

    public DietPlanService(
            DietPlanRepository dietPlanRepository,
            MemberRepository memberRepository) {
        this.dietPlanRepository = dietPlanRepository;
        this.memberRepository = memberRepository;
    }

    public DietPlan addDietPlan(Long memberId, DietPlan dietPlan) {

        Member member = memberRepository.findById(memberId)
                .orElseThrow(() -> new RuntimeException("Member not found"));

        if (dietPlan.getPlanName() == null
                || dietPlan.getPlanName().isBlank())
            throw new RuntimeException("Diet plan name is required");

        if (dietPlan.getDailyCalories() <= 0)
            throw new RuntimeException("Invalid calorie target");

        if (dietPlan.getStartDate() == null)
            dietPlan.setStartDate(LocalDate.now());

        if (dietPlan.getEndDate() != null
                && dietPlan.getEndDate().isBefore(dietPlan.getStartDate()))
            throw new RuntimeException("Invalid diet plan dates");

        dietPlan.setMember(member);

        if (dietPlan.getStatus() == null
                || dietPlan.getStatus().isBlank())
            dietPlan.setStatus("Active");

        return dietPlanRepository.save(dietPlan);
    }

    public List<DietPlan> getAllDietPlans() {
        return dietPlanRepository.findAll();
    }

    public DietPlan getDietPlanById(Long id) {
        return dietPlanRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Diet plan not found"));
    }

    public List<DietPlan> getPlansByMember(Long memberId) {
        return dietPlanRepository.findByMemberId(memberId);
    }

    public List<DietPlan> getPlansByGoal(String goal) {
        return dietPlanRepository.findByGoal(goal);
    }

    public List<DietPlan> getPlansByStatus(String status) {
        return dietPlanRepository.findByStatus(status);
    }

    public DietPlan updateDietPlan(Long id, DietPlan updatedPlan) {

        DietPlan dietPlan = getDietPlanById(id);

        dietPlan.setPlanName(updatedPlan.getPlanName());
        dietPlan.setGoal(updatedPlan.getGoal());
        dietPlan.setDailyCalories(updatedPlan.getDailyCalories());
        dietPlan.setStartDate(updatedPlan.getStartDate());
        dietPlan.setEndDate(updatedPlan.getEndDate());
        dietPlan.setNotes(updatedPlan.getNotes());

        return dietPlanRepository.save(dietPlan);
    }

    @Scheduled(cron = "0 0 0 * * *")
    public void expireDietPlans() {

        List<DietPlan> expiredPlans =
                dietPlanRepository.findByEndDateBefore(LocalDate.now());

        for (DietPlan plan : expiredPlans) {
            plan.setStatus("Expired");
            dietPlanRepository.save(plan);
        }
    }

    public long getActiveDietPlanCount() {
        return dietPlanRepository.countByStatus("Active");
    }

    public void deleteDietPlan(Long id) {
        dietPlanRepository.delete(getDietPlanById(id));
    }
}
