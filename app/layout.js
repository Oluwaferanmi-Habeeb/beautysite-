import './globals.css';

export const metadata = {
  title: 'Patience Hair & Beauty Studio | Premium Hair & Beauty Services',
  description: 'Experience luxury hair and beauty treatments at Patience Hair & Beauty Studio. Expert styling, braiding, skincare, nails and more. Book your transformation today.',
  keywords: 'hair salon, beauty studio, braiding, hair styling, skincare, nails, Patience Hair',
  openGraph: {
    title: 'Patience Hair & Beauty Studio',
    description: 'Premium hair and beauty services. Book your transformation today.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
