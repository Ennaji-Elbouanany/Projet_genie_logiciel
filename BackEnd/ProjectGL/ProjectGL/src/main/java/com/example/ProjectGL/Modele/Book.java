package com.example.ProjectGL.Modele;

import jakarta.persistence.*;
import lombok.Setter;

@Entity
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Setter
    private String title;
    @Setter
    private String author;
    @Setter
    private String isbn;
    @Setter
    private String category;
    @Setter
    private int year;
    @Setter
    private int copies;
    @Setter
    private int available;

    // Getter & Setter

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getAuthor() {
        return author;
    }

    public String getIsbn() {
        return isbn;
    }

    public String getCategory() {
        return category;
    }

    public int getYear() {
        return year;
    }

    public int getCopies() {
        return copies;
    }

    public int getAvailable() {
        return available;
    }

}