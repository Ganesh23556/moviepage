import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from '../../App';
import axios from '../../api';

// Mock axios to prevent real API calls
vi.mock('../../api');

describe('App Component', () => {
    it('renders without crashing', () => {
        // Mock the resolved value for all requests to ensure children don't fail
        axios.get.mockResolvedValue({ data: { results: [] } });
        render(<App />);
    });

    it('renders all movie categories', async () => {
        axios.get.mockResolvedValue({ data: { results: [] } });
        render(<App />);

        // Check for specific row titles
        expect(screen.getByText('NETFLIX ORIGINALS')).toBeInTheDocument();
        expect(screen.getByText('Trending Now')).toBeInTheDocument();
        expect(screen.getByText('Top Rated')).toBeInTheDocument();
        expect(screen.getByText('Action Movies')).toBeInTheDocument();
    });
});
