'use client';

import Link from 'next/link';
import { ShoppingCart, Menu, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAppSelector, useAppDispatch } from '@/lib/redux/hooks';
import { logout } from '@/lib/redux/slices/authSlice';
import { ModeToggle } from '@/components/mode-toggle'; // Import the toggle button

export function Header() {
  const totalItems = useAppSelector(state => state.cart.totalItems);
  const user = useAppSelector(state => state.auth.user);
  const dispatch = useAppDispatch();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Custom Logo - Replaces v0 look */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-foreground group">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold transition-transform group-hover:scale-110">
              S
            </div>
            <span className="tracking-tight">ShopHub</span>
          </Link>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <Link href="/products" className="w-full">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-2 rounded-lg bg-secondary/50 text-foreground placeholder-muted-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                readOnly
              />
            </Link>
          </div>

          {/* Right side navigation */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* THE OPTION: Light/Dark Mode Switcher */}
            <ModeToggle />

            {/* Account */}
            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                <div className="flex flex-col items-end mr-1">
                  <p className="text-sm font-medium text-foreground">{user.name}</p>
                  <p className="text-xs text-muted-foreground">Pro Member</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-destructive"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link href="/login" className="hidden sm:inline">
                <Button variant="outline" size="sm" className="border-primary/50 text-primary hover:bg-primary/10">
                  <User className="w-4 h-4 mr-1" />
                  Sign In
                </Button>
              </Link>
            )}

            {/* Cart */}
            <Link href="/cart" className="relative p-2 hover:bg-secondary rounded-lg transition-colors group">
              <ShoppingCart className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center animate-in zoom-in">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6 text-foreground" />
            </button>
          </div>
        </div>

        {/* Mobile menu navigation */}
        {isMenuOpen && (
          <nav className="md:hidden border-t border-border py-4 space-y-2 animate-in slide-in-from-top-4">
            <Link
              href="/products"
              className="block px-4 py-2 rounded-lg hover:bg-secondary transition text-foreground font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Browse Products
            </Link>
            {user ? (
              <>
                <Link
                  href="/account"
                  className="block px-4 py-2 rounded-lg hover:bg-secondary transition text-foreground"
                  onClick={() => setIsMenuOpen(false)}
                >
                  My Account
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 rounded-lg hover:bg-secondary transition text-destructive font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="block px-4 py-2 rounded-lg hover:bg-secondary transition text-primary font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign In
              </Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}