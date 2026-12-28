const fs = require('fs/promises');
const path = require('path');

const dirPath = path.join(__dirname, 'mydata');
const filePath = path.join(dirPath, 'notes.txt');

async function main() {
  // Folder banana
  await fs.mkdir(dirPath, { recursive: true });
  console.log('Folder bana: mydata');

  // CREATE - file banana
  await fs.writeFile(filePath, 'Hello, ye meri pehli file hai.\n');
  console.log('File create hui');

  // READ - file padhna
  const content = await fs.readFile(filePath, 'utf8');
  console.log('File ka content:\n' + content);

  // UPDATE - file mein new line add karna
  await fs.appendFile(filePath, 'Ye nayi line add hui hai.\n');
  const updated = await fs.readFile(filePath, 'utf8');
  console.log('Update ke baad:\n' + updated);

  // Folder ke andar ki files dekhna
  const files = await fs.readdir(dirPath);
  console.log('Folder ki files:', files);

  // DELETE - file delete karna
  await fs.unlink(filePath);
  console.log('File delete ho gayi');

  // DELETE - folder delete karna (ab khali hai)
  await fs.rmdir(dirPath);
  console.log('Folder bhi delete ho gaya');
}

main().catch((err) => console.error('Error:', err));