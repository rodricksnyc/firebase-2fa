import { NextResponse } from 'next/server';
import { Storage } from '@google-cloud/storage';
import path from 'path';
import dotenv from 'dotenv';

interface Image {
  name: string;
  url: string;

}


interface PDF {
  name: string;
  url: string;

}





dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const storage = new Storage();
// const bucketName = 'nabc-demo';

export async function GET() {
    const bucketName = process.env.BUCKET_NAME || '';
  try {
    const [files] = await storage.bucket(bucketName).getFiles();
    const topLevelFolders = Array.from(new Set(files.map(file => {
        const filePath = file.name.split('/');
        return filePath[0];
    })));

    // console.log('Top-level folders:', topLevelFolders);

    // let images = [];

  var images: Image[] = [];
  var pdfs: PDF[] = [];
    //
    // var images:string[] = []
    // var pdfs:string[] = []

    // let pdfs = [];

    for (const topLevelFolder of topLevelFolders) {

        // console.log(`Fetching images from ${topLevelFolder}images/`);
      const [imageFiles] = await storage.bucket(bucketName).getFiles({ prefix: `${topLevelFolder}/images/` });
      var images: Image[] = [
        ...images,
        ...imageFiles.map(file => ({
          name: file.name.replace(`${topLevelFolder}/images/`, ''),
          url: `https://storage.googleapis.com/${bucketName}/${file.name}`
        })).filter(image => image.name)
      ];

      const [pdfFiles] = await storage.bucket(bucketName).getFiles({ prefix: `${topLevelFolder}/PDF/` });
      var pdfs: PDF[] = [
        ...pdfs,
        ...pdfFiles.map(file => ({
            name: file.name.replace(`${topLevelFolder}/PDF/`, ''),
          url: `https://storage.googleapis.com/${bucketName}/${file.name}`
        })).filter(pdf => pdf.name)
      ];
    }

    const products = images.map((image, i) => ({
        category: image.url.replace(`https://storage.googleapis.com/${bucketName}/`,'').split('/')[0],
        id: i,
        price: "",
        productImage: image.url,
        productLink: pdfs[i].url,
        title: image.name.split('.')[0]
    }));

    // return NextResponse.json({ images, pdfs });
    return NextResponse.json(products);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch files' }, { status: 500 });
  }
}
