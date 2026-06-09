package com.example.ProjectGL.MemberTest;



import com.example.ProjectGL.Modele.Member;
import com.example.ProjectGL.Repository.MemberRepository;
import com.example.ProjectGL.controller.MemberController;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class MemberControllerTest {

    private MemberRepository repository;
    private MemberController controller;

    @BeforeEach
    void setUp() {
        repository = Mockito.mock(MemberRepository.class);
        controller = new MemberController(repository);
    }

    @Test
    void testGetAllMembers() {

        Member member1 = new Member();
        member1.setName("Ahmed");

        Member member2 = new Member();
        member2.setName("Sara");

        when(repository.findAll())
                .thenReturn(Arrays.asList(member1, member2));

        List<Member> members = controller.getAllMembers();

        assertEquals(2, members.size());
        assertEquals("Ahmed", members.get(0).getName());
        assertEquals("Sara", members.get(1).getName());
    }

    @Test
    void testAddMember() {

        Member member = new Member();
        member.setName("Yoyo");

        when(repository.save(member))
                .thenReturn(member);

        Member result = controller.addMember(member);

        assertEquals("Yoyo", result.getName());

        verify(repository, times(1))
                .save(member);
    }

    @Test
    void testDeleteMember() {

        doNothing().when(repository)
                .deleteById(1L);

        controller.deleteMember(1L);

        verify(repository, times(1))
                .deleteById(1L);
    }
}