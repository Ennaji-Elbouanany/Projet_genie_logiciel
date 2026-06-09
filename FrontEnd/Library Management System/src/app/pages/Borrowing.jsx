import { useState } from 'react';
import { useLibrary } from '../context/LibraryContext';
import { BookOpen, User, Mail, Phone, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { toast } from 'sonner';

export default function Borrowing() {
  const { books, borrowBook, addMember, members } = useLibrary();
  const [selectedBook, setSelectedBook] = useState('');
  const [borrowerName, setBorrowerName] = useState('');
  const [borrowerEmail, setBorrowerEmail] = useState('');
  const [borrowerPhone, setBorrowerPhone] = useState('');

  const availableBooks = books.filter((b) => b.availableCopies > 0);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedBook) {
      toast.error('Please select a book');
      return;
    }

    if (!borrowerName || !borrowerEmail || !borrowerPhone) {
      toast.error('Please fill in all borrower information');
      return;
    }

    // Check if member exists, if not create one
    let memberId = members.find(
      (m) => m.email.toLowerCase() === borrowerEmail.toLowerCase()
    )?.id;

    if (!memberId) {
      const newMember = {
        name: borrowerName,
        email: borrowerEmail,
        phone: borrowerPhone,
        membershipType: 'Basic',
        status: 'Active',
      };
      addMember(newMember);
      // Use timestamp as temporary ID since addMember uses Date.now()
      memberId = Date.now().toString();
    }

    const success = borrowBook(selectedBook, memberId);
    if (success) {
      const book = books.find((b) => b.id === selectedBook);
      toast.success(`"${book?.title}" borrowed successfully by ${borrowerName}`);
      
      // Reset form
      setSelectedBook('');
      setBorrowerName('');
      setBorrowerEmail('');
      setBorrowerPhone('');
    } else {
      toast.error('Book is not available for borrowing');
    }
  };

  const selectedBookDetails = books.find((b) => b.id === selectedBook);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Borrow a Book</h2>
        <p className="text-gray-600 mt-1">Select a book and enter borrower information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Borrowing Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Book Selection */}
                <div className="space-y-2">
                  <Label htmlFor="book" className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Select Book *
                  </Label>
                  <Select value={selectedBook} onValueChange={setSelectedBook}>
                    <SelectTrigger id="book">
                      <SelectValue placeholder="Choose a book to borrow..." />
                    </SelectTrigger>
                    <SelectContent>
                      {availableBooks.length === 0 ? (
                        <div className="p-4 text-center text-gray-500">
                          No books available
                        </div>
                      ) : (
                        availableBooks.map((book) => (
                          <SelectItem key={book.id} value={book.id}>
                            {book.title} - {book.author} ({book.availableCopies} available)
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Borrower Information</h3>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Enter borrower's name"
                        value={borrowerName}
                        onChange={(e) => setBorrowerName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter email address"
                        value={borrowerEmail}
                        onChange={(e) => setBorrowerEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter phone number"
                        value={borrowerPhone}
                        onChange={(e) => setBorrowerPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    Complete Borrowing
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Summary Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Borrowing Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedBookDetails ? (
                <>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-start gap-3">
                      <div className="bg-blue-100 p-2 rounded">
                        <BookOpen className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {selectedBookDetails.title}
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">
                          by {selectedBookDetails.author}
                        </p>
                        <p className="text-xs text-gray-500 mt-2">
                          ISBN: {selectedBookDetails.isbn}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Category:</span>
                      <span className="font-medium">{selectedBookDetails.category}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Available Copies:</span>
                      <span className="font-medium">{selectedBookDetails.availableCopies}</span>
                    </div>
                  </div>

                  <div className="border-t pt-4 space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-gray-600" />
                      <span className="text-gray-600">Borrow Date:</span>
                    </div>
                    <p className="text-sm font-medium pl-6">
                      {new Date().toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>

                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-gray-600" />
                      <span className="text-gray-600">Due Date:</span>
                    </div>
                    <p className="text-sm font-medium pl-6">
                      {new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString(
                        'en-US',
                        {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        }
                      )}
                    </p>
                    <p className="text-xs text-gray-500 pl-6">(14 days from today)</p>
                  </div>
                </>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                  <p className="text-sm">Select a book to see details</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="mt-4">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm text-gray-600">Available Books</p>
                <p className="text-3xl font-semibold text-gray-900 mt-2">
                  {availableBooks.length}
                </p>
                <p className="text-xs text-gray-500 mt-1">ready to borrow</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
