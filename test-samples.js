const testSamples = [
  {
    id: "TEST-001",
    filename: "document_locked.test",
    category: "Suspicious extension",
    indicator: "Simulated encrypted-file extension",
    severity: "High"
  },
  {
    id: "TEST-002",
    filename: "READ_ME_TEST.txt",
    category: "Ransom note indicator",
    indicator: "Simulated ransom-note filename",
    severity: "Medium"
  },
  {
    id: "TEST-003",
    filename: "photo_locked.test",
    category: "Suspicious filename",
    indicator: "Simulated file-locking pattern",
    severity: "High"
  },
  {
    id: "TEST-004",
    filename: "system_activity.json",
    category: "Behaviour indicator",
    indicator: "Simulated unusual file activity",
    severity: "Medium"
  }
];

function getTestSamples() {
  return testSamples;
}

function generateTestReport() {
  return {
    project: "RansomGuard Test Simulator",
    purpose: "Defensive ransomware detection testing",
    safety: "Harmless simulation; no file encryption",
    totalSamples: testSamples.length,
    samples: getTestSamples()
  };
}

if (typeof module !== "undefined") {
  module.exports = {
    getTestSamples,
    generateTestReport
  };
}
