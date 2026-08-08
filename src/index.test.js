import React from 'react';
import ReactDOM from 'react-dom/client';

jest.mock('react-dom/client', () => ({ createRoot: jest.fn() }));

describe('index', () => {
  it('mounts the app into the root element inside StrictMode', () => {
    // CRA's jest config resets mocks before each test, so implementations are set here.
    const render = jest.fn();
    ReactDOM.createRoot.mockReturnValue({ render });

    const rootEl = document.createElement('div');
    rootEl.id = 'root';
    document.body.appendChild(rootEl);

    require('./index');

    expect(ReactDOM.createRoot).toHaveBeenCalledWith(rootEl);
    expect(render).toHaveBeenCalledTimes(1);
    expect(render.mock.calls[0][0].type).toBe(React.StrictMode);
  });
});
