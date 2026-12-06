
package com.fitlife.fitlife.controller;

import com.fitlife.fitlife.entity.Membership;
import com.fitlife.fitlife.service.MembershipService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/memberships")
@CrossOrigin(origins = "*")
public class MembershipController {

    private final MembershipService membershipService;

    public MembershipController(MembershipService membershipService) {
        this.membershipService = membershipService;
    }

    // Get all memberships
    @GetMapping
    public List<Membership> getAllMemberships() {
        return membershipService.getAllMemberships();
    }

    // Get membership by ID
    @GetMapping("/{id}")
    public Membership getMembershipById(@PathVariable Long id) {
        return membershipService.getMembershipById(id);
    }

    // Add membership
    @PostMapping
    public Membership addMembership(
            @RequestParam Long memberId,
            @RequestParam String planName) {
        return membershipService.addMembership(memberId, planName);
    }

    // Get memberships by member
    @GetMapping("/member/{memberId}")
    public List<Membership> getMembershipsByMember(
            @PathVariable Long memberId) {
        return membershipService.getMembershipsByMember(memberId);
    }

    // Get memberships by plan
    @GetMapping("/plan/{planName}")
    public List<Membership> getMembershipsByPlan(
            @PathVariable String planName) {
        return membershipService.getMembershipsByPlan(planName);
    }

    // Get memberships by status
    @GetMapping("/status/{status}")
    public List<Membership> getMembershipsByStatus(
            @PathVariable String status) {
        return membershipService.getMembershipsByStatus(status);
    }

    // Renew membership
    @PutMapping("/{id}/renew")
    public Membership renewMembership(@PathVariable Long id) {
        return membershipService.renewMembership(id);
    }

    // Delete membership
    @DeleteMapping("/{id}")
    public String deleteMembership(@PathVariable Long id) {
        membershipService.deleteMembership(id);
        return "Membership deleted successfully!";
    }
}
