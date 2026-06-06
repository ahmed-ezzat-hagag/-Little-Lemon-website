export const initializeTimes = () => {
  const baseTimes = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'];
  return baseTimes;
};

const getAvailableTimesForDate = (date) => {
  if (!date) return initializeTimes();
  const dateHash = Array.from(date).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const times = initializeTimes();
  return times.filter((_, index) => (index + dateHash) % 2 === 0 || index < 3);
};

export const initializeBookingState = () => ({
  date: '',
  time: '',
  guests: 1,
  occasion: '',
  availableTimes: initializeTimes()
});

export const bookingReducer = (state, action) => {
  switch (action.type) {
    case 'SET_DATE': {
      const updatedDate = action.payload;
      return {
        ...state,
        date: updatedDate,
        time: '',
        availableTimes: getAvailableTimesForDate(updatedDate)
      };
    }
    case 'SET_TIME':
      return {
        ...state,
        time: action.payload
      };
    case 'SET_GUESTS':
      return {
        ...state,
        guests: action.payload
      };
    case 'SET_OCCASION':
      return {
        ...state,
        occasion: action.payload
      };
    default:
      return state;
  }
};
