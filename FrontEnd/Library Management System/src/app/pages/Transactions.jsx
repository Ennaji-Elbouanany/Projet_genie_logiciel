import { useState } from 'react';
import { useLibrary } from '../context/LibraryContext';
import { Calendar, Filter, BookOpen, UserCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';

export default function Transactions() {
  const { transactions, books, members } = useLibrary();
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredTransactions = transactions.filter(
    (t) => statusFilter === 'all' || t.status === statusFilter
  );

  const sortedTransactions = [...filteredTransactions].sort(
    (a, b) => new Date(b.borrowDate).getTime() - new Date(a.borrowDate).getTime()
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Borrowed':
        return <Badge className="bg-orange-500">Borrowed</Badge>;
      case 'Returned':
        return <Badge className="bg-green-500">Returned</Badge>;
      case 'Overdue':
        return <Badge variant="destructive">Overdue</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Transaction History</h2>
        <p className="text-gray-600 mt-1">View all borrowing and return records</p>
      </div>

      {/* Filter Section */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-medium">Filter by status:</span>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Transactions</SelectItem>
                <SelectItem value="Borrowed">Borrowed</SelectItem>
                <SelectItem value="Returned">Returned</SelectItem>
                <SelectItem value="Overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
            <div className="text-sm text-gray-600">
              Showing {sortedTransactions.length} of {transactions.length} transactions
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            All Transactions
          </CardTitle>
        </CardHeader>
        <CardContent>
          {sortedTransactions.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No transactions found</h3>
              <p className="text-gray-600">No transactions match your filter criteria</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Book</TableHead>
                    <TableHead>Member</TableHead>
                    <TableHead>Borrow Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Return Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedTransactions.map((transaction) => {
                    const book = books.find((b) => b.id === transaction.bookId);
                    const member = members.find((m) => m.id === transaction.memberId);

                    return (
                      <TableRow key={transaction.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="bg-blue-50 p-2 rounded">
                              <BookOpen className="w-4 h-4 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">
                                {book?.title || 'Unknown'}
                              </p>
                              <p className="text-xs text-gray-600">{book?.author}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="bg-purple-50 p-2 rounded">
                              <UserCircle className="w-4 h-4 text-purple-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">
                                {member?.name || 'Unknown'}
                              </p>
                              <p className="text-xs text-gray-600">{member?.membershipType}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{transaction.borrowDate}</TableCell>
                        <TableCell className="text-sm">{transaction.dueDate}</TableCell>
                        <TableCell className="text-sm">
                          {transaction.returnDate || '-'}
                        </TableCell>
                        <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm text-gray-600">Total Transactions</p>
              <p className="text-3xl font-semibold text-gray-900 mt-2">{transactions.length}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm text-gray-600">Currently Borrowed</p>
              <p className="text-3xl font-semibold text-orange-600 mt-2">
                {transactions.filter((t) => t.status === 'Borrowed').length}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm text-gray-600">Returned Books</p>
              <p className="text-3xl font-semibold text-green-600 mt-2">
                {transactions.filter((t) => t.status === 'Returned').length}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
