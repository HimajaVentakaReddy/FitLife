
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

    List<Payment> findByMemberId(Long memberId);

    List<Payment> findByStatus(String status);

    List<Payment> findByPaymentMethod(String paymentMethod);

    List<Payment> findByPaymentDateBetween(
            LocalDateTime startDate, LocalDateTime endDate);

    boolean existsByTransactionId(String transactionId);

    List<Payment> findByMembershipId(Long membershipId);
    long countByStatus(String status);
}
