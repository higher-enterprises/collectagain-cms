import * as migration_20261209_113444_initial_cms from './20261209_113444_initial_cms';

export const migrations = [
  {
    up: migration_20261209_113444_initial_cms.up,
    down: migration_20261209_113444_initial_cms.down,
    name: '20261209_113444_initial_cms'
  },
];
