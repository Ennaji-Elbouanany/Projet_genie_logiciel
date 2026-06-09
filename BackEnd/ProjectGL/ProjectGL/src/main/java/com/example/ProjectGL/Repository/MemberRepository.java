package com.example.ProjectGL.Repository;

// ===============================
// 2. REPOSITORY : MemberRepository.java
// ===============================



import org.springframework.data.jpa.repository.JpaRepository;
import com.example.ProjectGL.Modele.Member;

public interface MemberRepository extends JpaRepository<Member, Long> {

}