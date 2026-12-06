
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Member;
import com.fitlife.fitlife.entity.Membership;
import com.fitlife.fitlife.entity.Payment;
import com.fitlife.fitlife.repository.MemberRepository;
import com.fitlife.fitlife.repository.MembershipRepository;
import com.fitlife.fitlife.repository.PaymentRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final MemberRepository memberRepository;
    private final MembershipRepository membershipRepository;

    public PaymentService(
            PaymentRepository paymentRepository,
            MemberRepository memberRepository,
            MembershipRepository membershipRepository) {
        this.paymentRepository = paymentRepository;
        this.memberRepository = memberRepository;
        this.membershipRepository = membershipRepository;
    }

    public Payment addPayment(Payment payment) {

        if (payment.getMember() == null ||
                payment.getMember().getId() == null) {
            throw new RuntimeException("Member is required");
        }

        if (payment.getAmount() <= 0) {
            throw new RuntimeException("Payment amount must be greater than zero");
        }

        Member member = memberRepository.findById(
                payment.getMember().getId())
                .orElseThrow(() -> new RuntimeException("Member not found"));

        payment.setMember(member);

        if (payment.getMembership() != null &&
                payment.getMembership().getId() != null) {

            Membership membership = membershipRepository.findById(
                    payment.getMembership().getId())
                    .orElseThrow(() -> new RuntimeException("Membership not found"));

            if (!membership.getMember().getId().equals(member.getId())) {
                throw new RuntimeException("Membership does not belong to this member");
            }

            payment.setMembership(membership);
        }

        if (payment.getTransactionId() != null &&
                !payment.getTransactionId().isBlank() &&
                paymentRepository.existsByTransactionId(
                        payment.getTransactionId())) {
            throw new RuntimeException("Duplicate transaction ID");
        }

        if (payment.getStatus() == null ||
                payment.getStatus().isBlank()) {
            payment.setStatus("Pending");
        }

        if (payment.getPaymentDate() == null) {
            payment.setPaymentDate(LocalDateTime.now());
        }

        return paymentRepository.save(payment);
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public Payment getPaymentById(Long id) {
        return paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found"));
    }

    public List<Payment> getPaymentsByMember(Long memberId) {
        return paymentRepository.findByMemberId(memberId);
    }

    public List<Payment> getPaymentsByStatus(String status) {
        return paymentRepository.findByStatus(status);
    }

    public List<Payment> getPaymentsByMethod(String method) {
        return paymentRepository.findByPaymentMethod(method);
    }

    public List<Payment> getPaymentsByMembership(Long membershipId) {
        return paymentRepository.findByMembershipId(membershipId);
    }

    public Payment updatePaymentStatus(Long id, String status) {

        Payment payment = getPaymentById(id);

        if (!status.equals("Paid") &&
                !status.equals("Pending") &&
                !status.equals("Failed")) {
            throw new RuntimeException("Invalid payment status");
        }

        payment.setStatus(status);

        return paymentRepository.save(payment);
    }

    public double getTotalRevenue() {

        return paymentRepository.findByStatus("Paid")
                .stream()
                .mapToDouble(Payment::getAmount)
                .sum();
    }

    public void deletePayment(Long id) {
        paymentRepository.delete(getPaymentById(id));
    }
}
