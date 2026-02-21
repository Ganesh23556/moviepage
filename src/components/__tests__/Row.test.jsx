import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Row from '../Row';
import axios from '../../api';

vi.mock('../../api');

describe('Row Component', () => {
    it('renders title correctly', () => {
        axios.get.mockResolvedValue({ data: { results: [] } });
        render(<Row title="Test Category" fetchUrl="/test" />);
        expect(screen.getByText('Test Category')).toBeInTheDocument();
    });

    it('renders movie posters when data is fetched', async () => {
        const mockMovies = [
            { id: 1, name: 'Movie 1', poster_path: '/p1.jpg', backdrop_path: '/b1.jpg' },
            { id: 2, name: 'Movie 2', poster_path: '/p2.jpg', backdrop_path: '/b2.jpg' }
        ];

        axios.get.mockResolvedValue({ data: { results: mockMovies } });

        render(<Row title="Test Row" fetchUrl="/test" isLargeRow={true} />);

        await waitFor(() => {
            const images = screen.getAllByRole('img');
            expect(images).toHaveLength(mockMovies.length);
            expect(images[0]).toHaveAttribute('alt', 'Movie 1');
        });
    });
});
