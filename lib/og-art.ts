import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

// Fotografías licenciadas y curadas. Procedencia y créditos en /images/identidad/creditos.html.
export async function ogArtwork(name: string) {
 if(!/^[a-z]+$/.test(name)) throw new Error('Invalid artwork');
 const bytes=await readFile(join(process.cwd(),'public','images','identidad',name+'.webp'));
 const jpeg=await sharp(bytes).resize(800,800,{fit:'cover',position:'centre'}).jpeg({quality:86}).toBuffer();
 return 'data:image/jpeg;base64,'+jpeg.toString('base64');
}
