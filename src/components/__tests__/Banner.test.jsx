import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Banner from '../Banner';
import axios from '../../api';

vi.mock('../../api');

describe('Banner Component', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders Banner buttons', async () => {
        axios.get.mockResolvedValue({
            data: {
                results: [
                    {
                        id: 1,
                        title: 'Test Movie',
                        backdrop_path: '/test.jpg',
                        overview: 'Test overview'
                    }
                ]
            }
        });

        render(<Banner />);

        await waitFor(() => {
            expect(screen.getByText('Play')).toBeInTheDocument();
            expect(screen.getByText('More Info')).toBeInTheDocument();
        });
    });

    it('displays fetched movie information', async () => {
        const mockMovie = {
            id: 123,
            title: 'Stranger Things',
            name: 'Stranger Things',
            original_name: 'Stranger Things',
            backdrop_path: '/path.jpg',
            overview: 'In a small town where everyone knows everyone, a peculiar incident starts a chain of events...'
        };

        axios.get.mockResolvedValue({
            data: {
                results: [mockMovie]
            }
        });

        render(<Banner />);

        // Wait for the movie data to be displayed
        await waitFor(() => {
            expect(screen.getByText('Stranger Things')).toBeInTheDocument();
            expect(screen.getByText(/In a small town/)).toBeInTheDocument();
        });
    });
});
