import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
export const metadata: Metadata = { title: 'Ondigi Denis Aming’a | IT Support & Security', description: 'Portfolio of Ondigi Denis Aming’a, IT Support Specialist in Nairobi, Kenya.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body><ThemeProvider>{children}</ThemeProvider></body></html>; }
