/** In-memory data, reset on every start. */
export function createStore() {
  return {
    users: new Map(
      [
        { id: 'usr_101', name: 'Olena', email: 'olena@example.com', active: true },
        { id: 'usr_102', name: 'Marko', email: 'marko@example.com', active: false },
        { id: 'usr_103', name: 'Iryna', email: 'iryna@example.com', active: true },
      ].map((u) => [u.id, u]),
    ),
    workspaces: new Map(
      [
        { id: 'ws_1', name: 'Northwind', country: 'PL', billingOwnerId: 'usr_101', memberIds: ['usr_101'], seatPrice: 1200 },
        { id: 'ws_2', name: 'Contoso', country: 'DE', billingOwnerId: 'usr_102', memberIds: ['usr_102', 'usr_103'], seatPrice: 1200 },
      ].map((w) => [w.id, w]),
    ),
    subscriptions: new Map(
      [
        { id: 'sub_1', workspaceId: 'ws_1', status: 'active', billingDay: 15, renewsOn: '2027-01-15' },
        { id: 'sub_2', workspaceId: 'ws_2', status: 'active', billingDay: 31, renewsOn: '2027-01-31' },
      ].map((s) => [s.id, s]),
    ),
    payments: new Map(),
    invoices: [],
  };
}
