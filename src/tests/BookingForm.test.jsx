import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import BookingForm from '../components/BookingForm';

describe('BookingForm', () => {
  it('renders all form controls', () => {
    render(
      <MemoryRouter>
        <BookingForm />
      </MemoryRouter>
    );

    expect(screen.getByLabelText(/Date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Occasion/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /confirm booking/i })).toBeInTheDocument();
  });

  it('shows validation errors when required fields are missing', () => {
    render(
      <MemoryRouter>
        <BookingForm />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /confirm booking/i }));

    expect(screen.getByText(/Please select a date/i)).toBeInTheDocument();
    expect(screen.getByText(/Please choose a time slot/i)).toBeInTheDocument();
  });
});
