import '@testing-library/jest-dom';
import { afterEach, vi } from 'vitest';

// Don't import cleanup, we'll handle it differently for React 19

// Cleanup after each test case
afterEach(() => {
    // Clear document body instead of using cleanup for React 19 compatibility
    document.body.innerHTML = '';
});

// Global setup
Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation(query => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(), // deprecated
        removeListener: vi.fn(), // deprecated
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn()
    }))
});
