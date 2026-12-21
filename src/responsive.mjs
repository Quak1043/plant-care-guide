// Run after replacing homepage photography. Commit derivatives for dependency-free builds.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
await mkdir('assets/mobile',{recursive:true});
for(const key of ['hero','repotting-guide','pothos-rescue','pothos-yellow','plant-monstera','plant-pothos','plant-phalaenopsis','plant-snake']){
  for(const w of key==='hero'?[480,768,1080]:[256]){
    await sharp('assets/field/'+key+'.webp').resize(w).webp({quality:78,effort:6})
      .toFile('assets/mobile/'+key+'-'+w+'.webp');
  }
}
for(const w of [480,768,1080,1526]){
  await sharp('assets/field/hero.webp').resize(w).avif({quality:43,effort:5})
    .toFile('assets/mobile/hero-'+w+'.avif');
}
