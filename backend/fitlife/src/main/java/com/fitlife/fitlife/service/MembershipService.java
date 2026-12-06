package com.fitlife.fitlife.service;

import org.springframework.scheduling.annotation.Scheduled;

import com.fitlife.fitlife.entity.Member;
import com.fitlife.fitlife.entity.Membership;
import com.fitlife.fitlife.repository.MemberRepository;
import com.fitlife.fitlife.repository.MembershipRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class MembershipService {

    private final MembershipRepository membershipRepository;
    private final MemberRepository memberRepository;

    public MembershipService(
            MembershipRepository membershipRepository,
            MemberRepository memberRepository) {
        this.membershipRepository = membershipRepository;
        this.memberRepository = memberRepository;
    }

    public Membership addMembership(Long memberId, String planName) {

        Member member = memberRepository.findById(memberId)
                .orElseThrow(() -> new RuntimeException("Member not found"));

        int duration;
        double price;

        switch (planName.toLowerCase()) {
            case "monthly":
                duration = 1;
                price = 1000;
                break;

            case "quarterly":
                duration = 3;
                price = 2700;
                break;

            case "half-yearly":
                duration = 6;
                price = 5000;
                break;

            case "yearly":
                duration = 12;
                price = 9000;
                break;

            default:
                throw new RuntimeException("Invalid membership plan");
        }

        LocalDate startDate = LocalDate.now();

        Membership membership = new Membership();
        membership.setMember(member);
        membership.setPlanName(planName);
        membership.setPrice(price);
        membership.setDurationMonths(duration);
        membership.setStartDate(startDate);
        membership.setExpiryDate(startDate.plusMonths(duration));
        membership.setStatus("Active");

        return membershipRepository.save(membership);
    }

    public List<Membership> getAllMemberships() {
        return membershipRepository.findAll();
    }

    public Membership getMembershipById(Long id) {
        return membershipRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Membership not found"));
    }

    public List<Membership> getMembershipsByMember(Long memberId) {
        return membershipRepository.findByMemberId(memberId);
    }

    public List<Membership> getMembershipsByPlan(String planName) {
        return membershipRepository.findByPlanName(planName);
    }

    public List<Membership> getMembershipsByStatus(String status) {
        return membershipRepository.findByStatus(status);
    }

    public Membership renewMembership(Long id) {

        Membership membership = getMembershipById(id);

        LocalDate startDate = membership.getExpiryDate().isBefore(LocalDate.now())
                ? LocalDate.now()
                : membership.getExpiryDate();

        membership.setStartDate(startDate);
        membership.setExpiryDate(
                startDate.plusMonths(membership.getDurationMonths()));
        membership.setStatus("Active");

        return membershipRepository.save(membership);
    }

   
@Scheduled(cron = "0 0 0 * * *")
public void updateExpiredMemberships() {

    List<Membership> memberships =
            membershipRepository.findByExpiryDateBefore(LocalDate.now());

    for (Membership membership : memberships) {
        membership.setStatus("Expired");
        membershipRepository.save(membership);
    }
}


    public void deleteMembership(Long id) {
        membershipRepository.delete(getMembershipById(id));
    }
}
