
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Member;
import com.fitlife.fitlife.repository.MemberRepository;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class MemberServiceTests {

    @Mock
    private MemberRepository memberRepository;

    @InjectMocks
    private MemberService memberService;

    private Member createMember() {

        Member member = new Member();

        member.setName("Test Member");
        member.setEmail("test@fitlife.com");
        member.setPhone("9876543210");
        member.setPlan("Monthly");
        member.setStatus("Active");

        return member;
    }

    @Test
    void testAddMemberSuccessfully() {

        Member member = createMember();

        when(memberRepository.existsByEmail(member.getEmail()))
                .thenReturn(false);

        when(memberRepository.save(member))
                .thenReturn(member);

        Member result = memberService.addMember(member);

        assertNotNull(result);
        assertEquals("Test Member", result.getName());

        verify(memberRepository).save(member);
    }

    @Test
    void testAddMemberWithDuplicateEmail() {

        Member member = createMember();

        when(memberRepository.existsByEmail(member.getEmail()))
                .thenReturn(true);

        assertThrows(IllegalArgumentException.class,
                () -> memberService.addMember(member));

        verify(memberRepository, never()).save(any());
    }

    @Test
    void testAddMemberWithoutName() {

        Member member = createMember();
        member.setName("");

        assertThrows(IllegalArgumentException.class,
                () -> memberService.addMember(member));
    }

    @Test
    void testAddMemberWithoutEmail() {

        Member member = createMember();
        member.setEmail("");

        assertThrows(IllegalArgumentException.class,
                () -> memberService.addMember(member));
    }

    @Test
    void testGetAllMembers() {

        List<Member> members = List.of(createMember());

        when(memberRepository.findAll()).thenReturn(members);

        List<Member> result = memberService.getAllMembers();

        assertEquals(1, result.size());
    }

    @Test
    void testGetMemberById() {

        Member member = createMember();

        when(memberRepository.findById(1L))
                .thenReturn(Optional.of(member));

        Member result = memberService.getMemberById(1L);

        assertEquals("Test Member", result.getName());
    }

    @Test
    void testGetMemberByInvalidId() {

        when(memberRepository.findById(99L))
                .thenReturn(Optional.empty());

        assertThrows(IllegalArgumentException.class,
                () -> memberService.getMemberById(99L));
    }

    @Test
    void testDeleteMember() {

        Member member = createMember();

        when(memberRepository.findById(1L))
                .thenReturn(Optional.of(member));

        memberService.deleteMember(1L);

        verify(memberRepository).delete(member);
    }

    @Test
    void testGetMembersByStatus() {

        List<Member> members = List.of(createMember());

        when(memberRepository.findByStatus("Active"))
                .thenReturn(members);

        List<Member> result =
                memberService.getMembersByStatus("Active");

        assertEquals(1, result.size());
    }

    @Test
    void testGetMembersByPlan() {

        List<Member> members = List.of(createMember());

        when(memberRepository.findByPlan("Monthly"))
                .thenReturn(members);

        List<Member> result =
                memberService.getMembersByPlan("Monthly");

        assertEquals(1, result.size());
    }
}
