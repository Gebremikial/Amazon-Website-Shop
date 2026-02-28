'use client';

import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { useAppSelector, useAppDispatch } from '@/lib/redux/hooks';
import { logout } from '@/lib/redux/slices/authSlice';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogOut, Package, Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';

export default function AccountPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);
  const orders = useAppSelector(state => state.auth.orders);

  if (!user) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-2">Not Logged In</h1>
          <p className="text-muted-foreground mb-6">
            Please sign in to view your account details and order history.
          </p>
          <Link href="/login">
            <Button>Sign In</Button>
          </Link>
        </div>
      </main>
    );
  }

  const handleLogout = () => {
    dispatch(logout());
    router.push('/');
  };

  const totalOrders = orders.length;
  const processingOrders = orders.filter(o => o.status === 'processing' || o.status === 'shipped').length;
  const deliveredOrders = orders.filter(o => o.status === 'delivered').length;

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">My Account</h1>
            <p className="text-muted-foreground">Welcome back, {user.name}!</p>
          </div>
          <Button onClick={handleLogout} variant="outline" className="mt-4 md:mt-0">
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Profile Card */}
          <div className="md:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-bold text-foreground mb-6">Profile Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground block mb-1">Name</label>
                  <p className="text-foreground font-medium">{user.name}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground block mb-1">Email</label>
                  <p className="text-foreground font-medium flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {user.email}
                  </p>
                </div>
                {user.phone && (
                  <div>
                    <label className="text-sm text-muted-foreground block mb-1">Phone</label>
                    <p className="text-foreground font-medium flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {user.phone}
                    </p>
                  </div>
                )}
                {user.address && (
                  <div>
                    <label className="text-sm text-muted-foreground block mb-1">Address</label>
                    <p className="text-foreground font-medium flex items-start gap-2">
                      <MapPin className="w-4 h-4 mt-1" />
                      <span>
                        {user.address}
                        {user.city && `, ${user.city}`}
                        {user.state && `, ${user.state}`}
                        {user.zipCode && ` ${user.zipCode}`}
                      </span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Order Statistics */}
          <div className="md:col-span-2">
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <p className="text-3xl font-bold text-accent mb-2">{totalOrders}</p>
                <p className="text-sm text-muted-foreground">Total Orders</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <p className="text-3xl font-bold text-blue-500 mb-2">{processingOrders}</p>
                <p className="text-sm text-muted-foreground">Processing</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6 text-center">
                <p className="text-3xl font-bold text-green-500 mb-2">{deliveredOrders}</p>
                <p className="text-sm text-muted-foreground">Delivered</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order History */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Order History</h2>

          {orders.length === 0 ? (
            <div className="bg-card border border-border rounded-lg p-12 text-center">
              <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No Orders Yet</h3>
              <p className="text-muted-foreground mb-6">You haven't placed any orders yet. Start shopping!</p>
              <Link href="/products">
                <Button>Browse Products</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map(order => (
                <div key={order.id} className="bg-card border border-border rounded-lg p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4 pb-4 border-b border-border">
                    <div>
                      <p className="text-sm text-muted-foreground">Order ID</p>
                      <p className="text-lg font-bold text-foreground">{order.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="text-lg font-medium text-foreground">
                        {new Date(order.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total</p>
                      <p className="text-lg font-bold text-foreground">${order.total.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-medium capitalize ${
                          order.status === 'delivered'
                            ? 'bg-green-100 text-green-700'
                            : order.status === 'shipped'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-foreground mb-3">Items ({order.items.length})</h4>
                    <div className="space-y-2">
                      {order.items.map(item => (
                        <div key={item.id} className="flex items-start gap-3">
                          <div className="relative w-12 h-12 bg-secondary rounded overflow-hidden flex-shrink-0">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              className="object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="50" height="50"%3E%3Crect fill="%23e5e5e5" width="50" height="50"/%3E%3C/svg%3E';
                              }}
                            />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-foreground line-clamp-1">{item.title}</p>
                            <p className="text-xs text-muted-foreground">
                              Qty: {item.quantity} × ${item.price.toFixed(2)}
                            </p>
                          </div>
                          <p className="text-sm font-semibold text-foreground">
                            ${(item.quantity * item.price).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div className="mb-4 pt-4 border-t border-border">
                    <h4 className="font-semibold text-foreground mb-2">Shipping Address</h4>
                    <p className="text-sm text-muted-foreground">
                      {order.shippingAddress.firstName} {order.shippingAddress.lastName}
                      <br />
                      {order.shippingAddress.address}
                      <br />
                      {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                      <br />
                      {order.shippingAddress.country}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
