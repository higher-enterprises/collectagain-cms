import pg from 'pg';
const categories = [ ['antiques-vintage','Antiques & Vintage'],['art','Art'],['books-magazines','Books & Magazines'],['coins-currency','Coins & Currency'],['comics','Comics'],['movies-tv','Movies & TV'],['other-collectibles','Other Collectibles'],['sneakers','Sneakers'],['sports-cards','Sports Cards'],['sports-memorabilia','Sports Memorabilia'],['stamps','Stamps'],['toys-figures','Toys & Figures'],['trading-cards','Trading Cards'],['video-games','Video Games'],['vinyl-music','Vinyl & Music'] ];
const series = [['the-icons','The Icons'],['behind-the-brand','Behind the Brand'],['collector-culture','Collector Culture'],['then-now','Then & Now'],['hidden-treasures','Hidden Treasures'],['the-art-of-collecting','The Art of Collecting']];
const eras = [
['comics-golden-age','Golden Age',1938,1955,'04b3c42f-6293-464e-bc09-765556e57244'],
['comics-silver-age','Silver Age',1956,1969,'e1aee123-a080-42b4-9f9b-7c022bde4c72'],
['comics-bronze-age','Bronze Age',1970,1984,'64b26a89-15dc-4cd1-8e02-d0bc95a73ef5'],
['comics-copper-age','Copper Age',1985,1991,'60f39518-8123-4eeb-9a73-6b532fe02e1b'],
['comics-modern-age','Modern Age',1992,null,'4c815514-c6b0-4d30-8cba-1a839149afb1'],
['sports-cards-post-war-vintage','Post War Vintage',1946,1985,'1bfe5bb2-8c79-472d-addb-02f9196b70c2'],
['sports-cards-junk-wax','Junk Wax',1986,1994,'de237e8a-3d24-41b0-88a8-f8db3f59fb33'],
['sports-cards-modern','Modern',1995,2016,'527819f5-d2d1-4bbc-a85b-e494f2381b46'],
['sports-cards-ultra-modern','Ultra Modern',2017,null,'c332f53b-3989-400f-9b70-d41fe403ebaa'],
['sports-cards-pre-war','Pre War',null,1945,'1047712e-5c7c-4ed2-9be9-f81426741315']];
if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL missing');
const client = new pg.Client({connectionString:process.env.DATABASE_URL});
const apply = process.argv.includes('--apply');
try {
 await client.connect();
 const {rows:[identity]} = await client.query('SELECT current_user AS username, current_schema() AS schema');
 if(identity.username !== 'payload_cms' || identity.schema !== 'payload') throw new Error('Unexpected database identity');
 await client.query('BEGIN');
 for (const [table,records] of [['categories',categories],['editorial_series',series]]) {
  let inserted=0;
  for(const record of records) inserted+=(await client.query(`INSERT INTO payload.${table} (slug,title) VALUES ($1,$2) ON CONFLICT (slug) DO NOTHING`,record)).rowCount;
  console.log(`${table}: ${inserted} new, ${records.length-inserted} existing`);
 }
 // Existing Eras collection has no machine-readable approval field. Do not expose provisional eras as selectable records.
 for (const [slug,title,start,end,id] of eras) {
 const category = slug.startsWith('comics-') ? 'comics' : 'sports-cards';
 await client.query(`INSERT INTO payload.eras (slug,title,start_year,end_year,canonical_resource_id,category_slug,scheme,approved) VALUES ($1,$2,$3,$4,$5,$6,'proposed-v1',false) ON CONFLICT (slug) DO UPDATE SET canonical_resource_id=EXCLUDED.canonical_resource_id,category_slug=EXCLUDED.category_slug,scheme=EXCLUDED.scheme,approved=false`,[slug,title,start,end,id,category]);
 }
 console.log('10 provisional eras synchronized (not approved).');
 await client.query(apply?'COMMIT':'ROLLBACK');
 console.log(apply?'Committed.':'Dry run: rolled back. Use --apply to commit.');
} catch(error) { await client.query('ROLLBACK').catch(()=>{}); console.error(error.message); process.exitCode=1; } finally { await client.end(); }
