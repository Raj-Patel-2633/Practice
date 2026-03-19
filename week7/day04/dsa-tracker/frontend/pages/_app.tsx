import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { AuthProvider } from '@/hooks/useAuth';
import Layout from '@/components/Layout';
import { Toaster } from 'react-hot-toast';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <AuthProvider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0D0D0E',
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            fontSize: '12px',
            fontWeight: '600',
            padding: '12px 16px',
            borderRadius: '12px'
          },
        }}
      />
    </AuthProvider>
  );
}
