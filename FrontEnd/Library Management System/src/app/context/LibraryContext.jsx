import React, { createContext, useContext, useState, useEffect } from 'react';

const LibraryContext = createContext(undefined);

// Mock data
const initialBooks = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    isbn: '978-0743273565',
    category: 'Fiction',
    publishedYear: 1925,
    copies: 5,
    availableCopies: 3,
  },
  {
    id: '2',
    title: '1984',
    author: 'George Orwell',
    isbn: '978-0451524935',
    category: 'Fiction',
    publishedYear: 1949,
    copies: 4,
    availableCopies: 2,
  },
  {
    id: '3',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    isbn: '978-0060935467',
    category: 'Fiction',
    publishedYear: 1960,
    copies: 6,
    availableCopies: 4,
  },
  {
    id: '4',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    isbn: '978-0132350884',
    category: 'Technology',
    publishedYear: 2008,
    copies: 3,
    availableCopies: 1,
  },
  {
    id: '5',
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    isbn: '978-0201616224',
    category: 'Technology',
    publishedYear: 1999,
    copies: 4,
    availableCopies: 4,
  },
];

const initialMembers = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '555-0101',
    joinDate: '2024-01-15',
    membershipType: 'Premium',
    status: 'Active',
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '555-0102',
    joinDate: '2024-02-20',
    membershipType: 'Basic',
    status: 'Active',
  },
  {
    id: '3',
    name: 'Michael Brown',
    email: 'mbrown@email.com',
    phone: '555-0103',
    joinDate: '2024-03-10',
    membershipType: 'Student',
    status: 'Active',
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily.d@email.com',
    phone: '555-0104',
    joinDate: '2024-01-05',
    membershipType: 'Premium',
    status: 'Active',
  },
];

const initialTransactions = [
  {
    id: '1',
    bookId: '1',
    memberId: '1',
    borrowDate: '2026-03-25',
    dueDate: '2026-04-08',
    status: 'Borrowed',
  },
  {
    id: '2',
    bookId: '2',
    memberId: '2',
    borrowDate: '2026-03-20',
    dueDate: '2026-04-03',
    status: 'Borrowed',
  },
  {
    id: '3',
    bookId: '4',
    memberId: '3',
    borrowDate: '2026-02-15',
    dueDate: '2026-03-01',
    returnDate: '2026-02-28',
    status: 'Returned',
  },
  {
    id: '4',
    bookId: '2',
    memberId: '4',
    borrowDate: '2026-02-10',
    dueDate: '2026-02-24',
    returnDate: '2026-02-22',
    status: 'Returned',
  },
  {
    id: '5',
    bookId: '4',
    memberId: '1',
    borrowDate: '2026-03-15',
    dueDate: '2026-03-29',
    status: 'Borrowed',
  },
];

export const LibraryProvider = ({ children }) => {
  const [books, setBooks] = useState(initialBooks);
  const [members, setMembers] = useState(initialMembers);
  const [transactions, setTransactions] = useState(initialTransactions);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch("http://localhost:8085/api/books");
        if (response.ok) {
          const data = await response.json();
          // On transforme les noms du Backend vers ton format React si besoin
          const formattedBooks = data.map(b => ({
            id: b.id,
            title: b.title,
            author: b.author,
            isbn: b.isbn,
            category: b.category,
            publishedYear: b.year,     // On remet 'year' dans 'publishedYear'
            copies: b.copies,
            availableCopies: b.available // On remet 'available' dans 'availableCopies'
          }));
          setBooks(formattedBooks);
        }
      } catch (error) {
        console.error("Erreur de chargement des livres:", error);
      }
    };

    fetchBooks();
  }, [])

  // ✅ 1. FONCTION ADD (POST)
  const addBook = async (bookData) => {
    try {
      // On prépare l'objet pour correspondre EXACTEMENT à ton Backend
      const bookToBackend = {
        title: bookData.title,
        author: bookData.author,
        isbn: bookData.isbn,
        category: bookData.category,
        year: bookData.publishedYear, // On adapte le nom
        copies: bookData.copies,
        available: bookData.availableCopies // On adapte le nom
      };

      const response = await fetch("http://localhost:8085/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookToBackend),
      });

      if (response.ok) {
        const savedBook = await response.json();
        // On ajoute le livre retourné par MySQL (qui contient le vrai ID)
        setBooks((prev) => [...prev, savedBook]);
      }
    } catch (error) {
      console.error("Erreur Backend:", error);
      alert("Impossible de contacter le serveur Java");
    }
  };

  // ✅ 2. FONCTION UPDATE (PUT)
  const updateBook = async (id, updatedData) => {
    try {
      const bookToBackend = {
        title: updatedData.title,
        author: updatedData.author,
        isbn: updatedData.isbn,
        category: updatedData.category,
        year: updatedData.publishedYear,
        copies: updatedData.copies,
        available: updatedData.availableCopies
      };

      const response = await fetch(`http://localhost:8085/api/books/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookToBackend),
      });

      if (response.ok) {
        const savedBook = await response.json();
        setBooks((prev) =>
          prev.map((book) => (book.id === id ? savedBook : book))
        );
      }
    } catch (error) {
      console.error("Erreur Update:", error);
    }
  };


  const deleteBook = async (id) => {
    try {
      // 1. On envoie l'ordre de suppression au Backend
      // Remplace 8084 par ton port actuel (8080 ou 8082 si besoin)
      const response = await fetch(`http://localhost:8085/api/books/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        // 2. Si le serveur confirme, on l'enlève de l'interface React
        setBooks((prev) => prev.filter((book) => book.id !== id));
        alert("Livre supprimé définitivement de la base MySQL !");
      } else {
        alert("Erreur lors de la suppression sur le serveur.");
      }
    } catch (error) {
      console.error("Erreur connexion :", error);
      alert("Impossible de contacter le serveur Java.");
    }
  };

  const addMember = (member) => {
    const newMember = {
      ...member,
      id: Date.now().toString(),
      joinDate: new Date().toISOString().split('T')[0],
    };
    setMembers((prev) => [...prev, newMember]);
  };

  const updateMember = (id, updatedMember) => {
    setMembers((prev) =>
      prev.map((member) => (member.id === id ? { ...member, ...updatedMember } : member))
    );
  };

  const deleteMember = (id) => {
    setMembers((prev) => prev.filter((member) => member.id !== id));
  };

  const borrowBook = (bookId, memberId) => {
    const book = books.find((b) => b.id === bookId);
    if (!book || book.availableCopies <= 0) {
      return false;
    }

    const newTransaction = {
      id: Date.now().toString(),
      bookId,
      memberId,
      borrowDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'Borrowed',
    };

    setTransactions((prev) => [...prev, newTransaction]);
    updateBook(bookId, { availableCopies: book.availableCopies - 1 });
    return true;
  };

  const returnBook = (transactionId) => {
    const transaction = transactions.find((t) => t.id === transactionId);
    if (!transaction) return;

    const book = books.find((b) => b.id === transaction.bookId);
    if (!book) return;

    setTransactions((prev) =>
      prev.map((t) =>
        t.id === transactionId
          ? { ...t, returnDate: new Date().toISOString().split('T')[0], status: 'Returned' }
          : t
      )
    );
    updateBook(transaction.bookId, { availableCopies: book.availableCopies + 1 });
  };

  const getBookById = (id) => books.find((book) => book.id === id);
  const getMemberById = (id) => members.find((member) => member.id === id);

  return (
    <LibraryContext.Provider
      value={{
        books,
        members,
        transactions,
        addBook,
        updateBook,
        deleteBook,
        addMember,
        updateMember,
        deleteMember,
        borrowBook,
        returnBook,
        getBookById,
        getMemberById,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
};

export const useLibrary = () => {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error('useLibrary must be used within LibraryProvider');
  }
  return context;
};
