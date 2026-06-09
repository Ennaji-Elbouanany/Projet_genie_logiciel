import { useLibrary } from '../context/LibraryContext';
import { BookOpen, Users, RefreshCw, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

export default function Dashboard() {
  const { books, members, transactions } = useLibrary();

  const totalBooks = books.reduce((sum, book) => sum + book.copies, 0);
  const availableBooks = books.reduce((sum, book) => sum + book.availableCopies, 0);
  const borrowedBooks = transactions.filter((t) => t.status === 'Borrowed').length;
  const activeMembers = members.filter((m) => m.status === 'Active').length;

  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.borrowDate).getTime() - new Date(a.borrowDate).getTime())
    .slice(0, 5);

  const stats = [
    {
      title: 'Total Books',
      value: totalBooks,
      icon: BookOpen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Available Books',
      value: availableBooks,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Borrowed Books',
      value: borrowedBooks,
      icon: RefreshCw,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      title: 'Active Members',
      value: activeMembers,
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Dashboard</h2>
        <p className="text-gray-600 mt-1">Welcome to your library management system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.title}</p>
                    <p className="text-3xl font-semibold text-gray-900 mt-2">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTransactions.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No transactions yet</p>
            ) : (
              recentTransactions.map((transaction) => {
                const book = books.find((b) => b.id === transaction.bookId);
                const member = members.find((m) => m.id === transaction.memberId);
                return (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between py-3 border-b last:border-0"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{book?.title || 'Unknown Book'}</p>
                      <p className="text-sm text-gray-600">
                        Borrowed by {member?.name || 'Unknown Member'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">{transaction.borrowDate}</p>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          transaction.status === 'Borrowed'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {transaction.status}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </CardContent>
      </Card>

      {/* Popular Books */}
      <Card>
        <CardHeader>
          <CardTitle>Book Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {Array.from(new Set(books.map((b) => b.category))).map((category) => {
              const categoryBooks = books.filter((b) => b.category === category);
              const count = categoryBooks.length;
              return (
                <div key={category} className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600">{category}</p>
                  <p className="text-2xl font-semibold text-gray-900 mt-1">{count}</p>
                  <p className="text-xs text-gray-500 mt-1">books</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
