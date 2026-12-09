import * as migration_20261209_113444_initial_cms from './20261209_113444_initial_cms';
import * as migration_20261209_131306_editorial_v1 from './20261209_131306_editorial_v1';
import * as migration_20261209_182407_taxonomy_v2 from './20261209_182407_taxonomy_v2';

export const migrations = [
  {
    up: migration_20261209_113444_initial_cms.up,
    down: migration_20261209_113444_initial_cms.down,
    name: '20261209_113444_initial_cms',
  },
  {
    up: migration_20261209_131306_editorial_v1.up,
    down: migration_20261209_131306_editorial_v1.down,
    name: '20261209_131306_editorial_v1',
  },
  {
    up: migration_20261209_182407_taxonomy_v2.up,
    down: migration_20261209_182407_taxonomy_v2.down,
    name: '20261209_182407_taxonomy_v2'
  },
];
