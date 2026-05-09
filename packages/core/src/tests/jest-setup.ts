import '@testing-library/jest-dom';
import 'umi/test-setup';

import { configure } from '@testing-library/dom';

// 模拟 MessageChannel/MessagePort API
class MockMessagePort {
  postMessage = jest.fn();
  addEventListener = jest.fn();
  removeEventListener = jest.fn();
  start = jest.fn();
  close = jest.fn();
}

class MockMessageChannel {
  port1 = new MockMessagePort();
  port2 = new MockMessagePort();
}

// 将模拟对象挂载到全局对象上
Object.defineProperty(global, 'MessageChannel', {
  writable: true,
  value: MockMessageChannel,
});

// 如果 jsdom 环境也缺少其他对象，可以一并模拟
Object.defineProperty(global, 'BroadcastChannel', {
  writable: true,
  value: jest.fn().mockImplementation(() => ({
    postMessage: jest.fn(),
    addEventListener: jest.fn(),
    close: jest.fn(),
  })),
});

// https://jestjs.io/zh-Hans/docs/manual-mocks#mocking-methods-which-are-not-implemented-in-jsdom
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // Deprecated
    removeListener: jest.fn(), // Deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// 修复 通过 ahooks 使用 Observer 导致测试不通过问题
global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

configure({
  defaultHidden: true,
  asyncUtilTimeout: 3000,
});
