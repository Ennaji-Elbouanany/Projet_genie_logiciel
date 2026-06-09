package com.example.ProjectGL.controller;

import org.springframework.web.bind.annotation.*;
import com.example.ProjectGL.Modele.Book;
import com.example.ProjectGL.Repository.BookRepository;

import java.util.List;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "*", allowedHeaders = "*") // important pour React
public class BookController {

    private final BookRepository repo;

    public BookController(BookRepository repo) {
        this.repo = repo;
    }



    //  ADD BOOK
    @PostMapping
    public Book addBook(@RequestBody Book book) {
        return repo.save(book);
    }
    @GetMapping
    public List<Book> getAllBooks() {
        return repo.findAll();
    }

    @DeleteMapping("/{id}")
    public void deleteBook(@PathVariable Long id) {
        repo.deleteById(id);
    }
}