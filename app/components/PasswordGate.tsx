'use client';

import { useState } from 'react';
import { useMemoStore } from '../lib/store';
import { Lock, Eye, EyeOff, ChevronRight } from 'lucide-react';

export function PasswordGate() {
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const authenticate = useMemoStore(state => state.authenticate);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        // Simulate loading delay for better UX
        await new Promise(resolve => setTimeout(resolve, 500));

        const success = authenticate(password);
        if (!success) {
            setError('Invalid password. Please try again.');
        }
        setIsLoading(false);
    };

    return (
        <div className="password-gate">
            <div className="password-gate-backdrop"></div>
            <div className="password-gate-content">
                <div className="password-gate-card">
                    <div className="password-gate-header">
                        <div className="password-gate-icon">
                            <Lock size={32} strokeWidth={1.5} />
                        </div>
                        <h1 className="password-gate-title">Memo Editor</h1>
                        <p className="password-gate-subtitle">Enter password to access the document</p>
                    </div>

                    <form onSubmit={handleSubmit} className="password-gate-form">
                        <div className="password-input-wrapper">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter password"
                                className="password-input"
                                autoFocus
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="password-toggle"
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>

                        {error && (
                            <div className="password-error">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading || !password}
                            className="password-submit"
                        >
                            {isLoading ? (
                                <span className="password-loading">
                                    <span className="password-spinner"></span>
                                    Verifying...
                                </span>
                            ) : (
                                <>
                                    Access Document
                                    <ChevronRight size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="password-gate-footer">
                        <p>Protected document - Authorized access only</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
