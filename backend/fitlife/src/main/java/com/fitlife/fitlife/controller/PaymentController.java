
package com.fitlife.fitlife.controller;

import com.fitlife.fitlife.entity.Payment;
import com.fitlife.fitlife.service.PaymentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "*")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping
    public Payment addPayment(@RequestBody Payment payment) {
        return paymentService.addPayment(payment);
    }

    @GetMapping
    public List<Payment> getAllPayments() {
        return paymentService.getAllPayments();
    }

    @GetMapping("/{id}")
    public Payment getPaymentById(@PathVariable Long id) {
        return paymentService.getPaymentById(id);
    }

    @GetMapping("/member/{memberId}")
    public List<Payment> getPaymentsByMember(@PathVariable Long memberId) {
        return paymentService.getPaymentsByMember(memberId);
    }

    @GetMapping("/status/{status}")
    public List<Payment> getPaymentsByStatus(@PathVariable String status) {
        return paymentService.getPaymentsByStatus(status);
    }

    @GetMapping("/method/{method}")
    public List<Payment> getPaymentsByMethod(@PathVariable String method) {
        return paymentService.getPaymentsByMethod(method);
    }

    @GetMapping("/membership/{membershipId}")
    public List<Payment> getPaymentsByMembership(@PathVariable Long membershipId) {
        return paymentService.getPaymentsByMembership(membershipId);
    }

    @PutMapping("/{id}/status")
    public Payment updatePaymentStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        return paymentService.updatePaymentStatus(id, status);
    }

    @GetMapping("/revenue")
    public double getTotalRevenue() {
        return paymentService.getTotalRevenue();
    }

    @DeleteMapping("/{id}")
    public String deletePayment(@PathVariable Long id) {
        paymentService.deletePayment(id);
        return "Payment deleted successfully!";
    }
}
