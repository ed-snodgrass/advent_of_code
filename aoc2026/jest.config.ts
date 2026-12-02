import { createDefaultPreset, JestConfigWithTsJest } from 'ts-jest'

const jestConfig: JestConfigWithTsJest = {
  testEnvironment: "node",
  ...createDefaultPreset(),
  transform: {
    "^.+.tsx?$": ["ts-jest",{}],
  },
  roots: ["<rootDir>/src"],
}
export default jestConfig
