export const submitBooking = (bookingData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, booking: bookingData });
    }, 600);
  });
};
