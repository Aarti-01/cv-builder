import dashboardReducer, { fetchMyCvs } from '../features/dashboard/dashboardSlice';

describe('dashboardSlice', () => {
  const initialState = {
    cvs: [],
    loading: false,
    error: null,
    page: 1,
    hasMore: true,
  };

  test('handles first page fetch', () => {
    const payload = { cvs: [{ _id: '1', title: 'A' }], page: 1, hasMore: true };
    const state = dashboardReducer(initialState, fetchMyCvs.fulfilled(payload));
    expect(state.cvs).toHaveLength(1);
    expect(state.page).toBe(1);
    expect(state.hasMore).toBe(true);
  });

  test('appends second page', () => {
    const first = dashboardReducer(initialState, fetchMyCvs.fulfilled({ cvs: [{ _id: '1' }], page: 1, hasMore: true }));
    const second = dashboardReducer(first, fetchMyCvs.fulfilled({ cvs: [{ _id: '2' }], page: 2, hasMore: false }));
    expect(second.cvs).toHaveLength(2);
    expect(second.cvs[1]._id).toBe('2');
    expect(second.hasMore).toBe(false);
  });
});
