import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    '^@slices/(.*)$': '<rootDir>/src/services/slices/$1',
    '^@slices$': '<rootDir>/src/services/slices',
    '^@api$': '<rootDir>/src/utils/burger-api.ts',
    '^@utils-types$': '<rootDir>/src/utils/types',
    '^@store$': '<rootDir>/src/services/store',
    '^@selectors$': '<rootDir>/src/services/selectors',
    '\\.(css)$': 'jest-css-modules-transform'
  }
};

export default config;
