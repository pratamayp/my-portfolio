'use client';

import { Briefcase, Camera, Link2, MessageCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function AnimatedWaveFooter() {
  return (
    <footer className="from-background to-primary/10 relative bg-linear-to-b pt-20 pb-12">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-wave absolute inset-y-0 left-0 flex h-full w-[200%] min-w-[3600px]">
          {[0, 1].map((index) => (
            <svg
              key={index}
              className="h-full w-1/2 shrink-0"
              viewBox="0 0 1800 500"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M0 250C200 150 400 50 600 100C800 150 1000 350 1200 300C1400 250 1600 350 1800 250V500H0V250Z"
                fill="currentColor"
                className="text-primary/5"
              />
              <path
                d="M0 250C200 200 400 100 600 150C800 200 1000 350 1200 300C1400 250 1600 300 1800 250V500H0V250Z"
                fill="currentColor"
                className="text-primary/10"
              />
            </svg>
          ))}
        </div>
      </div>
      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="mb-4 text-2xl font-bold">Stay Connected</h2>
            <form
              className="space-y-2"
              onSubmit={(event) => {
                event.preventDefault();
              }}
            >
              <div className="space-y-1">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  placeholder="Enter your email"
                  type="email"
                  className="backdrop-blur-xs"
                />
              </div>
              <Button type="submit" className="w-full">
                Subscribe
              </Button>
            </form>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <nav className="space-y-2 text-sm">
              <a
                href="#"
                className="hover:text-primary block transition-colors"
              >
                Home
              </a>
              <a
                href="#"
                className="hover:text-primary block transition-colors"
              >
                About Us
              </a>
              <a
                href="#"
                className="hover:text-primary block transition-colors"
              >
                Services
              </a>
              <a
                href="#"
                className="hover:text-primary block transition-colors"
              >
                Products
              </a>
              <a
                href="#"
                className="hover:text-primary block transition-colors"
              >
                Contact
              </a>
            </nav>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
            <address className="space-y-2 text-sm not-italic">
              <p>123 Innovation Street</p>
              <p>Tech City, TC 12345</p>
              <p>Phone: (123) 456-7890</p>
              <p>Email: hello@example.com</p>
            </address>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Follow Us</h3>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Link2 className="h-4 w-4" />
                <span className="sr-only">Facebook</span>
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <MessageCircle className="h-4 w-4" />
                <span className="sr-only">Twitter</span>
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Camera className="h-4 w-4" />
                <span className="sr-only">Instagram</span>
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Briefcase className="h-4 w-4" />
                <span className="sr-only">LinkedIn</span>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2024 Your Company. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
