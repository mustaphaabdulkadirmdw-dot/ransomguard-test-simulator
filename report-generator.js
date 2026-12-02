
function createReport(samples) {
  const report = {
    project: "RansomGuard Security Testing",
    date: new Date().toISOString(),
    testType: "Safe ransomware simulation",
    totalSamples: samples.length,
    results: samples.map(sample => ({
      sampleID: sample.id,
      filename: sample.filename,
      category: sample.category,
      severity: sample.severity,
      expectedDetection: "Requires detector verification"
    }))
  };

  return report;
}

function downloadReport(samples) {
  const report = createReport(samples);

  const file = new Blob(
    [JSON.stringify(report, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(file);
  const link = document.createElement("a");

  link.href = url;
  link.download = "RansomGuard-Test-Report.json";
  link.click();

  URL.revokeObjectURL(url);
}
