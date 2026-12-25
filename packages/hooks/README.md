# @intks/ihoku-hooks

A collection of useful React hooks built with TypeScript.

## Installation

```bash
npm install @intks/ihoku-hooks
# or
yarn add @intks/ihoku-hooks
# or
pnpm add @intks/ihoku-hooks
```

## Quick Example

```tsx
import { useDisclosure } from '@intks/ihoku-hooks'

function Example() {
  const { isOpen, onToggle } = useDisclosure()
  return (
    <button onClick={onToggle}>
      {isOpen ? 'Close' : 'Open'}
    </button>
  )
}
```

## Documentation

For detailed API documentation and examples, please visit: [ihoku Documentation](https://intks.github.io/ihoku/)

## Peer Dependencies

- `react >= 18`
- `react-dom >= 18`

## License

MIT
