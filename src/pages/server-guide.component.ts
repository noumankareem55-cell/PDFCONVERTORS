
import { Component } from '@angular/core';

@Component({
  selector: 'app-server-guide',
  standalone: true,
  template: `
    <div class="max-w-4xl mx-auto px-4 py-12">
      <h1 class="text-3xl font-bold text-gray-900 mb-6">Backend Setup Guide (Node.js)</h1>
      <p class="text-gray-600 mb-8">
        This Applet runs entirely in the browser for demonstration. However, for a production 
        version handling heavy files (Word to PDF, OCR), you need a Node.js backend. 
        Below is the <code>server.js</code> and configuration you requested.
      </p>

      <div class="bg-gray-900 rounded-lg p-6 mb-8 overflow-x-auto">
        <h3 class="text-white font-mono text-sm mb-4 border-b border-gray-700 pb-2">server.js</h3>
        <pre class="text-green-400 font-mono text-xs leading-relaxed">{{ serverCode }}</pre>
      </div>

      <div class="bg-gray-900 rounded-lg p-6 mb-8 overflow-x-auto">
        <h3 class="text-white font-mono text-sm mb-4 border-b border-gray-700 pb-2">Hostinger VPS Deployment</h3>
        <pre class="text-blue-300 font-mono text-xs leading-relaxed">{{ deployCode }}</pre>
      </div>
    </div>
  `
})
export class ServerGuideComponent {
  serverCode = `const express = require('express');
const multer = require('multer');
const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');
const app = express();
const upload = multer({ dest: 'uploads/' });

app.post('/api/convert/pdf-to-word', upload.single('file'), (req, res) => {
    const inputPath = req.file.path;
    const outputDir = 'processed/';
    // Using LibreOffice for headless conversion
    const command = \`soffice --headless --convert-to docx "\${inputPath}" --outdir "\${outputDir}"\`;
    
    exec(command, (error, stdout, stderr) => {
        if (error) return res.status(500).json({ error: error.message });
        const outputPath = path.join(outputDir, path.basename(inputPath) + '.docx');
        res.download(outputPath, () => {
            // Auto-delete files
            fs.unlinkSync(inputPath);
            fs.unlinkSync(outputPath);
        });
    });
});

app.listen(3000, () => console.log('Server running on port 3000'));`;

  deployCode = `# 1. Update System
sudo apt update && sudo apt upgrade

# 2. Install Dependencies
sudo apt install nodejs npm
sudo apt install libreoffice
sudo apt install imagemagick
sudo apt install ffmpeg

# 3. Setup Project
git clone [your-repo]
cd pdf-convertor
npm install
npm run build

# 4. Use PM2 for process management
sudo npm install -g pm2
pm2 start server.js --name "pdf-backend"
pm2 startup`;
}
