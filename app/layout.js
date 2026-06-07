import './globals.css';

export const metadata = {
  title: 'Gowtham - Profile',
  description: "Gowtham's portfolio site showcasing projects, skills and timeline",
  icons: {
    icon: '/Icon1.ico',
  },
  openGraph: {
    type: 'website',
    title: 'Gowtham Anburavi - Profile',
    url: 'https://www.gtmar.one',
    description: "Gowtham's portfolio site showcasing projects, skills and timeline",
    images: [
      {
        url: 'https://og-image.xyz/og/Gowtham Anburavi - Profile/subtitle/gtmar.one/https/menlo/cheerfulorange/black/data.png',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Gowtham Anburavi - Profile',
    description: "Gowtham's portfolio site showcasing projects, skills and timeline",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
