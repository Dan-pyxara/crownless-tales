# Persistence Boundary

Crownless Tales keeps the local engine pure. Engine functions receive content and state, then return new state; they do not save, load, call Supabase, read browser storage, or know about UI components.

The persistence boundary starts after a Tale has already produced a `finalState` and a `RunSummary`.

```txt
Engine
-> finalState + runSummary
-> GamePersistence
-> in-memory adapter now
-> Supabase adapter later
```

## Contract

`lib/game/persistence/game-persistence.ts` defines the small contract:

- `saveCompletedRun`
- `loadLatestGameState`
- `listRunSummaries`

Adapters implement this interface. They do not apply effects, validate game rules, or decide endings.

## InMemory Adapter

`createInMemoryGamePersistence` is intentionally disposable. It stores:

- latest `GameState` by traveler id;
- completed `RunSummary[]` by traveler id.

It uses `Map` only. It does not use `localStorage`, cookies, backend APIs, Supabase, or a fake database model.

## Future Supabase Adapter

A future Supabase adapter can implement the same `GamePersistence` interface. It may normalize data internally into tables, but the engine and UI should continue calling the same boundary with completed run output.
