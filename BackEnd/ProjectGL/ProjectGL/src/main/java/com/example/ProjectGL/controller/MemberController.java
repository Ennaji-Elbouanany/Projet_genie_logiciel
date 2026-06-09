package com.example.ProjectGL.controller;

// ===============================
// MEMBER CONTROLLER
// Même style que ton BookController
// ===============================


import org.springframework.web.bind.annotation.*;
import com.example.ProjectGL.Modele.Member;
import com.example.ProjectGL.Repository.MemberRepository;

import java.util.List;

@RestController
@RequestMapping("/api/members")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class MemberController {

    private final MemberRepository repo;

    public MemberController(MemberRepository repo) {
        this.repo = repo;
    }

    // ADD MEMBER
    @PostMapping
    public Member addMember(@RequestBody Member member) {
        return repo.save(member);
    }

    // GET ALL MEMBERS
    @GetMapping
    public List<Member> getAllMembers() {
        return repo.findAll();
    }

    // DELETE MEMBER
    @DeleteMapping("/{id}")
    public void deleteMember(@PathVariable Long id) {
        repo.deleteById(id);
    }
}