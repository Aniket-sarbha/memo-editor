'use client';

import { useMemoStore } from './lib/store';
import { PasswordGate } from './components/PasswordGate';
import { Header } from './components/Header';
import { MemoEditor } from './components/MemoEditor';

export default function Home() {
  const isAuthenticated = useMemoStore(state => state.isAuthenticated);

  if (!isAuthenticated) {
    return <PasswordGate />;
  }

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <MemoEditor />
      </main>
      <footer className="app-footer">
        <p>Memo Editor - Confidential Document</p>
      </footer>
    </div>
  );
}
