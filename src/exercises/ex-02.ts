import { initDb } from '../data-source';

async function main() {
  const ds = await initDb(); 
  console.log('isInitialized:', ds.isInitialized);
  await ds.destroy();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
