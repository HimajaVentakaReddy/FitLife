
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Member;
import com.fitlife.fitlife.repository.MemberRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MemberService {

    private final MemberRepository memberRepository;

    public MemberService(MemberRepository memberRepository) {
        this.memberRepository = memberRepository;
    }

    // Register a new member
    public Member addMember(Member member) {

        if (member.getName() == null || member.getName().isBlank()) {
            throw new IllegalArgumentException("Member name is required");
        }

        if (member.getEmail() == null || member.getEmail().isBlank()) {
            throw new IllegalArgumentException("Email is required");
        }

        if (memberRepository.existsByEmail(member.getEmail())) {
            throw new IllegalArgumentException("Email already registered");
        }

        if (member.getStatus() == null || member.getStatus().isBlank()) {
            member.setStatus("Active");
        }

        return memberRepository.save(member);
    }

    // Get all members
    public List<Member> getAllMembers() {
        return memberRepository.findAll();
    }

    // Get member by ID
    public Member getMemberById(Long id) {
        return memberRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Member not found"));
    }

    // Update member details
    public Member updateMember(Long id, Member updatedMember) {

        Member member = getMemberById(id);

        if (updatedMember.getEmail() != null &&
                !updatedMember.getEmail().equals(member.getEmail()) &&
                memberRepository.existsByEmail(updatedMember.getEmail())) {
            throw new IllegalArgumentException("Email already registered");
        }

        member.setName(updatedMember.getName());
        member.setEmail(updatedMember.getEmail());
        member.setPhone(updatedMember.getPhone());
        member.setPlan(updatedMember.getPlan());
        member.setJoinDate(updatedMember.getJoinDate());
        member.setExpiryDate(updatedMember.getExpiryDate());
        member.setStatus(updatedMember.getStatus());

        return memberRepository.save(member);
    }

    // Delete member
    public void deleteMember(Long id) {
        Member member = getMemberById(id);
        memberRepository.delete(member);
    }

    // Search members by status
    public List<Member> getMembersByStatus(String status) {
        return memberRepository.findByStatus(status);
    }

    // Search members by membership plan
    public List<Member> getMembersByPlan(String plan) {
        return memberRepository.findByPlan(plan);
    }
}
