# Notes

## Test

### Run all test

```
pnpm test
```

### Run specific test:

```
pnpm test --run src/lib/format.test.ts -t "empty string should return empty string"
```

### Stop running test on first failure

```
pnpm test --run --bail=1 src/lib/format.test.ts
```
