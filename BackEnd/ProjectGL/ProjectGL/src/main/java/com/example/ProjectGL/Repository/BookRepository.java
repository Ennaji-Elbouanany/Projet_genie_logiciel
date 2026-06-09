package com.example.ProjectGL.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.ProjectGL.Modele.Book;

public interface BookRepository extends JpaRepository<Book, Long> {
}