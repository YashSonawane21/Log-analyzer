const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const app = express();
const PORT = 8001;

app.use(cors());

const upload = multer({ dest: 'uploads/' });

let analysisResult = {};

app.post('/upload', upload.single('logfile'), (req, res) => {

  if (!req.file) {
    return res.status(400).send({ error: 'No file uploaded' });
  }

  const filePath = path.join(__dirname, req.file.path);

  fs.readFile(filePath, 'utf8', (err, data) => {

    if (err) {
      return res.status(500).send({ error: 'Error reading file' });
    }

    const lines = data.split('\n');

    let totalErrors = 0;
    let totalWarnings = 0;
    let totalInfo = 0;

    const errorFrequency = {};
    const serviceErrorDistribution = {};
    const errorTimeline = {};

    lines.forEach(line => {

      if (line.includes('ERROR')) {

        totalErrors++;

        const message = line.split('ERROR')[1]?.trim() || "Unknown Error";

        // Error Frequency
        errorFrequency[message] =
          (errorFrequency[message] || 0) + 1;

        // Service Distribution
        const firstWord = message.split(' ')[0] || "Unknown";

        serviceErrorDistribution[firstWord] =
          (serviceErrorDistribution[firstWord] || 0) + 1;

        // Timeline (safe)
        const parts = line.split(' ');
        const time = parts.length >= 2 ? parts[0] + ' ' + parts[1] : "Unknown";

        errorTimeline[time] =
          (errorTimeline[time] || 0) + 1;

      } else if (line.includes('WARNING')) {

        totalWarnings++;

      } else if (line.includes('INFO')) {

        totalInfo++;

      }

    });

    // SAFE ROOT CAUSE ANALYSIS

    const mostFrequentError =
      Object.entries(errorFrequency).length > 0
        ? Object.entries(errorFrequency).sort((a,b)=>b[1]-a[1])[0][0]
        : "No Errors Found";

    const mostFailingService =
      Object.entries(serviceErrorDistribution).length > 0
        ? Object.entries(serviceErrorDistribution).sort((a,b)=>b[1]-a[1])[0][0]
        : "No Service Found";

    const possibleRootCause = mostFrequentError;

    // STORE RESULT

    analysisResult = {
      summary:[
        {type:"Total Logs", value:lines.length},
        {type:"Total Errors", value:totalErrors},
        {type:"Total Warnings", value:totalWarnings},
        {type:"Total Info", value:totalInfo}
      ],

      errorFrequency:Object.entries(errorFrequency)
        .map(([error,count])=>({error,count})),

      serviceDistribution:Object.entries(serviceErrorDistribution)
        .map(([service,count])=>({service,count})),

      timeline:Object.entries(errorTimeline)
        .map(([time,count])=>({time,count})),

      rootCause:[
        {
          most_frequent_error:mostFrequentError,
          most_failing_service:mostFailingService,
          possible_root_cause:possibleRootCause
        }
      ],

      errorPatterns:Object.entries(errorFrequency)
        .map(([pattern,count])=>({pattern,count}))
    };

    // DELETE FILE AFTER USE (IMPORTANT)
    fs.unlink(filePath, () => {});

    // SEND RESPONSE

    res.send({
      filename: req.file.originalname,
      total_logs: lines.length,
      total_errors: totalErrors,
      total_warnings: totalWarnings,
      total_info: totalInfo,
      error_frequency: errorFrequency,
      service_error_distribution: serviceErrorDistribution,
      error_timeline: errorTimeline,
      root_cause_analysis: {
        most_frequent_error: mostFrequentError,
        most_failing_service: mostFailingService,
        possible_root_cause: possibleRootCause
      },
      error_patterns: errorFrequency
    });

  });

});


// DOWNLOAD API

app.get('/download/:type', (req,res)=>{

  const type = req.params.type;

  const data = analysisResult[type];

  if(!data)
    return res.status(404).send("Invalid report type");

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook,worksheet,type);

  // UNIQUE filename to avoid overwrite issue
  const filename = `${type}_${Date.now()}.xlsx`;

  XLSX.writeFile(workbook,filename);

  res.download(filename, () => {
    fs.unlink(filename, () => {}); // delete after download
  });

});


app.listen(PORT, () =>
  console.log(`Backend running on port ${PORT}`)
);