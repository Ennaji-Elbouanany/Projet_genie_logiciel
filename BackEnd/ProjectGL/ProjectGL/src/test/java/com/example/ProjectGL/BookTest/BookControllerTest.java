package com.example.ProjectGL.BookTest;



import com.example.ProjectGL.Modele.Book;
import com.example.ProjectGL.Repository.BookRepository;
import com.example.ProjectGL.controller.BookController;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class BookControllerTest {

    private BookRepository repository;
    private BookController controller;

    @BeforeEach
    void setUp() {
        repository = Mockito.mock(BookRepository.class);
        controller = new BookController(repository);
    }

    @Test
    void testGetAllBooks() {

        Book book1 = new Book();
        book1.setTitle("Java");

        Book book2 = new Book();
        book2.setTitle("Spring");

        when(repository.findAll())
                .thenReturn(Arrays.asList(book1, book2));

        List<Book> books = controller.getAllBooks();

        assertEquals(2, books.size());
        assertEquals("Java", books.get(0).getTitle());
        assertEquals("Spring", books.get(1).getTitle());
    }

    @Test
    void testAddBook() {

        Book book = new Book();
        book.setTitle("Clean Code");

        when(repository.save(book)).thenReturn(book);

        Book result = controller.addBook(book);

        assertEquals("Clean Code", result.getTitle());
        verify(repository, times(1)).save(book);
    }

    @Test
    void testDeleteBook() {

        doNothing().when(repository).deleteById(1L);

        controller.deleteBook(1L);

        verify(repository, times(1)).deleteById(1L);
    }
}