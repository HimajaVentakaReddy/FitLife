
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Appointment;
import com.fitlife.fitlife.entity.Member;
import com.fitlife.fitlife.entity.Trainer;

import com.fitlife.fitlife.repository.AppointmentRepository;
import com.fitlife.fitlife.repository.MemberRepository;
import com.fitlife.fitlife.repository.TrainerRepository;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AppointmentServiceTests {

    @Mock
    private AppointmentRepository appointmentRepository;

    @Mock
    private MemberRepository memberRepository;

    @Mock
    private TrainerRepository trainerRepository;

    @InjectMocks
    private AppointmentService appointmentService;

    private Member createMember() {
        Member member = new Member();
        member.setId(1L);
        member.setName("Test Member");
        member.setEmail("test@fitlife.com");
        return member;
    }

    private Trainer createTrainer() {
        Trainer trainer = new Trainer();
        trainer.setId(1L);
        trainer.setName("Vikram Sharma");
        trainer.setEmail("vikram@fitlife.com");
        return trainer;
    }

    private Appointment createAppointment() {
        Appointment appointment = new Appointment();

        appointment.setMember(createMember());
        appointment.setTrainer(createTrainer());
        appointment.setAppointmentDateTime(
                LocalDateTime.now().plusDays(2));
        appointment.setPurpose("Personal Training");
        appointment.setNotes("Fitness session");

        return appointment;
    }

    @Test
    void testAddAppointmentSuccessfully() {

        Appointment appointment = createAppointment();

        when(memberRepository.findById(1L))
                .thenReturn(Optional.of(createMember()));

        when(trainerRepository.findById(1L))
                .thenReturn(Optional.of(createTrainer()));

        when(appointmentRepository
                .existsByTrainerIdAndAppointmentDateTimeAndStatusNot(
                        eq(1L), any(LocalDateTime.class), eq("Cancelled")))
                .thenReturn(false);

        when(appointmentRepository
                .existsByMemberIdAndAppointmentDateTimeAndStatusNot(
                        eq(1L), any(LocalDateTime.class), eq("Cancelled")))
                .thenReturn(false);

        when(appointmentRepository.save(appointment))
                .thenReturn(appointment);

        Appointment result =
                appointmentService.addAppointment(appointment);

        assertNotNull(result);
        assertEquals("Scheduled", result.getStatus());

        verify(appointmentRepository).save(appointment);
    }

    @Test
    void testAddAppointmentWithoutDateTime() {

        Appointment appointment = createAppointment();
        appointment.setAppointmentDateTime(null);

        assertThrows(RuntimeException.class,
                () -> appointmentService.addAppointment(appointment));
    }

    @Test
    void testAddAppointmentWithPastDate() {

        Appointment appointment = createAppointment();

        appointment.setAppointmentDateTime(
                LocalDateTime.now().minusDays(1));

        assertThrows(RuntimeException.class,
                () -> appointmentService.addAppointment(appointment));
    }

    @Test
    void testAddAppointmentWithoutMember() {

        Appointment appointment = createAppointment();
        appointment.setMember(null);

        assertThrows(RuntimeException.class,
                () -> appointmentService.addAppointment(appointment));
    }

    @Test
    void testAddAppointmentWithoutTrainer() {

        Appointment appointment = createAppointment();
        appointment.setTrainer(null);

        assertThrows(RuntimeException.class,
                () -> appointmentService.addAppointment(appointment));
    }

    @Test
    void testAddAppointmentWithInvalidMember() {

        Appointment appointment = createAppointment();

        when(memberRepository.findById(1L))
                .thenReturn(Optional.empty());

        assertThrows(RuntimeException.class,
                () -> appointmentService.addAppointment(appointment));
    }

    @Test
    void testAddAppointmentWithInvalidTrainer() {

        Appointment appointment = createAppointment();

        when(memberRepository.findById(1L))
                .thenReturn(Optional.of(createMember()));

        when(trainerRepository.findById(1L))
                .thenReturn(Optional.empty());

        assertThrows(RuntimeException.class,
                () -> appointmentService.addAppointment(appointment));
    }

    @Test
    void testAddAppointmentWithTrainerDoubleBooking() {

        Appointment appointment = createAppointment();

        when(memberRepository.findById(1L))
                .thenReturn(Optional.of(createMember()));

        when(trainerRepository.findById(1L))
                .thenReturn(Optional.of(createTrainer()));

        when(appointmentRepository
                .existsByTrainerIdAndAppointmentDateTimeAndStatusNot(
                        eq(1L), any(LocalDateTime.class), eq("Cancelled")))
                .thenReturn(true);

        assertThrows(RuntimeException.class,
                () -> appointmentService.addAppointment(appointment));

        verify(appointmentRepository, never()).save(any());
    }

    @Test
    void testAddAppointmentWithMemberDoubleBooking() {

        Appointment appointment = createAppointment();

        when(memberRepository.findById(1L))
                .thenReturn(Optional.of(createMember()));

        when(trainerRepository.findById(1L))
                .thenReturn(Optional.of(createTrainer()));

        when(appointmentRepository
                .existsByTrainerIdAndAppointmentDateTimeAndStatusNot(
                        eq(1L), any(LocalDateTime.class), eq("Cancelled")))
                .thenReturn(false);

        when(appointmentRepository
                .existsByMemberIdAndAppointmentDateTimeAndStatusNot(
                        eq(1L), any(LocalDateTime.class), eq("Cancelled")))
                .thenReturn(true);

        assertThrows(RuntimeException.class,
                () -> appointmentService.addAppointment(appointment));

        verify(appointmentRepository, never()).save(any());
    }

    @Test
    void testGetAllAppointments() {

        when(appointmentRepository.findAll())
                .thenReturn(List.of(createAppointment()));

        List<Appointment> result =
                appointmentService.getAllAppointments();

        assertEquals(1, result.size());
    }

    @Test
    void testGetAppointmentById() {

        Appointment appointment = createAppointment();

        when(appointmentRepository.findById(1L))
                .thenReturn(Optional.of(appointment));

        Appointment result =
                appointmentService.getAppointmentById(1L);

        assertNotNull(result);
    }

    @Test
    void testGetAppointmentByInvalidId() {

        when(appointmentRepository.findById(99L))
                .thenReturn(Optional.empty());

        assertThrows(RuntimeException.class,
                () -> appointmentService.getAppointmentById(99L));
    }

    @Test
    void testGetAppointmentsByMember() {

        when(appointmentRepository.findByMemberId(1L))
                .thenReturn(List.of(createAppointment()));

        assertEquals(1,
                appointmentService.getAppointmentsByMember(1L).size());
    }

    @Test
    void testGetAppointmentsByTrainer() {

        when(appointmentRepository.findByTrainerId(1L))
                .thenReturn(List.of(createAppointment()));

        assertEquals(1,
                appointmentService.getAppointmentsByTrainer(1L).size());
    }

    @Test
    void testGetAppointmentsByStatus() {

        when(appointmentRepository.findByStatus("Scheduled"))
                .thenReturn(List.of(createAppointment()));

        assertEquals(1,
                appointmentService.getAppointmentsByStatus("Scheduled").size());
    }

    @Test
    void testCancelAppointment() {

        Appointment appointment = createAppointment();

        when(appointmentRepository.findById(1L))
                .thenReturn(Optional.of(appointment));

        when(appointmentRepository.save(appointment))
                .thenReturn(appointment);

        Appointment result =
                appointmentService.cancelAppointment(1L);

        assertEquals("Cancelled", result.getStatus());
    }

    @Test
    void testUpdateAppointment() {

        Appointment appointment = createAppointment();

        Appointment updated = new Appointment();

        updated.setPurpose("Strength Training");
        updated.setNotes("Updated session notes");
        updated.setAppointmentDateTime(
                LocalDateTime.now().plusDays(5));

        when(appointmentRepository.findById(1L))
                .thenReturn(Optional.of(appointment));

        when(appointmentRepository.save(appointment))
                .thenReturn(appointment);

        Appointment result =
                appointmentService.updateAppointment(1L, updated);

        assertEquals("Strength Training", result.getPurpose());
        assertEquals("Updated session notes", result.getNotes());
    }

    @Test
    void testDeleteAppointment() {

        Appointment appointment = createAppointment();

        when(appointmentRepository.findById(1L))
                .thenReturn(Optional.of(appointment));

        appointmentService.deleteAppointment(1L);

        verify(appointmentRepository).delete(appointment);
    }
}
