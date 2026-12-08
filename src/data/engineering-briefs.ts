interface Brief {flow:string[];input:string;method:string;test:string;solution?:string;project?:string}
export const briefs: Record<string,Brief> = {
  "industrial-manufacturing": {
    "flow": [
      "Machine contact",
      "Edge event recorder",
      "Maintenance timeline"
    ],
    "input": "Cycle transition and fault code",
    "method": "Record events on a common clock",
    "test": "Compare reconstructed stops with operator logs",
    "solution": "industrial-automation-controller",
    "project": "controller-timing-under-load"
  },
  "agriculture-smart-farming": {
    "flow": [
      "Field probe",
      "Zone logger",
      "Irrigation review"
    ],
    "input": "Moisture and probe placement",
    "method": "Keep soil type and depth with each sample",
    "test": "Compare readings from adjacent reference plots",
    "solution": "automated-agriculture-system",
    "project": "soil-probe-repeatability"
  },
  "healthcare-technology": {
    "flow": [
      "Reference sample",
      "Bench instrument",
      "Calibration record"
    ],
    "input": "Known reference signal",
    "method": "Log calibration revision and operator",
    "test": "Repeat the same sample across sessions",
    "solution": "intelligent-monitoring-system",
    "project": "low-noise-sensor-acquisition"
  },
  "smart-infrastructure": {
    "flow": [
      "Utility meter",
      "Local buffer",
      "Asset history"
    ],
    "input": "Meter value and capture time",
    "method": "Retain sequence numbers across outages",
    "test": "Reconcile event counts after reconnecting",
    "solution": "iot-based-equipment-monitoring",
    "project": "store-and-forward-telemetry"
  },
  "robotics-automation": {
    "flow": [
      "Jaw encoder",
      "Motion controller",
      "Position trace"
    ],
    "input": "Commanded and measured displacement",
    "method": "Capture direction of travel and applied load",
    "test": "Compare forward and reverse approach traces",
    "solution": "embedded-control-platform",
    "project": "gripper-position-feedback"
  },
  "connected-devices": {
    "flow": [
      "Battery node",
      "Radio link",
      "Device log"
    ],
    "input": "Wake interval and transmit duration",
    "method": "Record current during sleep and upload",
    "test": "Estimate consumption over one reporting cycle",
    "solution": "iot-based-equipment-monitoring",
    "project": "edge-anomaly-detection"
  },
  "intelligent-monitoring-system": {
    "flow": [
      "Measurement probe",
      "Reference comparison",
      "Drift flag"
    ],
    "input": "Two synchronised measurement channels",
    "method": "Retain raw samples with the reference value",
    "test": "Apply a known offset and check detection"
  },
  "industrial-automation-controller": {
    "flow": [
      "State inputs",
      "Interlock logic",
      "Actuator request"
    ],
    "input": "Discrete inputs with explicit safe states",
    "method": "Reject commands outside the allowed sequence",
    "test": "Interrupt each transition and inspect recovery"
  },
  "smart-environmental-monitoring": {
    "flow": [
      "Humidity sensor",
      "Temperature pairing",
      "Local history"
    ],
    "input": "Co-located temperature and humidity samples",
    "method": "Timestamp both readings at acquisition",
    "test": "Compare paired readings against a reference"
  },
  "iot-based-equipment-monitoring": {
    "flow": [
      "Machine event",
      "Edge queue",
      "Equipment timeline"
    ],
    "input": "Sequenced operating events",
    "method": "Retain records until acknowledged",
    "test": "Disconnect during upload and reconcile duplicates"
  },
  "embedded-control-platform": {
    "flow": [
      "Peripheral interface",
      "Control loop",
      "Output driver"
    ],
    "input": "Replaceable sensor and actuator interfaces",
    "method": "Separate hardware drivers from scheduling",
    "test": "Replay identical inputs across board revisions"
  },
  "automated-agriculture-system": {
    "flow": [
      "Moisture probes",
      "Plausibility check",
      "Valve request"
    ],
    "input": "Zone identity and validated moisture reading",
    "method": "Suppress requests when a probe becomes invalid",
    "test": "Simulate a disconnected probe during a dry cycle"
  },
  "low-noise-sensor-acquisition": {
    "flow": [
      "Stable source",
      "Filter stage",
      "Sample capture"
    ],
    "input": "Fixed reference voltage",
    "method": "Change one supply or filter condition per run",
    "test": "Compare raw sample spread against baseline"
  },
  "controller-timing-under-load": {
    "flow": [
      "Periodic trigger",
      "Scheduled tasks",
      "Timestamp log"
    ],
    "input": "Identical control workload",
    "method": "Increase peripheral activity in recorded steps",
    "test": "Compare interval distributions and worst delays"
  },
  "store-and-forward-telemetry": {
    "flow": [
      "Sequence generator",
      "Persistent queue",
      "Receipt ledger"
    ],
    "input": "Known sequence of events",
    "method": "Break the link at different queue depths",
    "test": "Count missing and duplicate sequence numbers"
  },
  "edge-anomaly-detection": {
    "flow": [
      "Recorded signal",
      "Edge inference",
      "Baseline comparison"
    ],
    "input": "Labelled replay trace",
    "method": "Use identical inputs for both detectors",
    "test": "Compare missed events, latency and memory use"
  },
  "soil-probe-repeatability": {
    "flow": [
      "Prepared soil",
      "Depth fixture",
      "Reading series"
    ],
    "input": "Documented soil and moisture condition",
    "method": "Repeat placement at a controlled depth",
    "test": "Compare within-sample spread across placements"
  },
  "gripper-position-feedback": {
    "flow": [
      "Motion command",
      "Loaded gripper",
      "Displacement gauge"
    ],
    "input": "Identical target and load",
    "method": "Approach each target from both directions",
    "test": "Separate directional bias from repeatability"
  },
  "choosing-a-sampling-interval": {
    "flow": [
      "Physical event",
      "Sample clock",
      "Recorded trace"
    ],
    "input": "Shortest event of interest",
    "method": "Keep a higher-rate reference capture",
    "test": "Compare timing and peaks after subsampling"
  },
  "what-an-interlock-protects": {
    "flow": [
      "Machine condition",
      "Enable logic",
      "Output state"
    ],
    "input": "Each required enabling condition",
    "method": "Remove one condition during a transition",
    "test": "Inspect the resulting state and restart path"
  },
  "reading-a-sensor-noise-floor": {
    "flow": [
      "Stable input",
      "Acquisition channel",
      "Raw distribution"
    ],
    "input": "Fixed source and gain",
    "method": "Record unfiltered values with timestamps",
    "test": "Distinguish periodic interference from random spread"
  },
  "designing-for-a-lost-connection": {
    "flow": [
      "Local event",
      "Durable buffer",
      "Acknowledged upload"
    ],
    "input": "A sequence number assigned at capture",
    "method": "Preserve order across power and link interruptions",
    "test": "Compare the received ledger with local records"
  },
  "measuring-repeatability-in-a-mechanism": {
    "flow": [
      "Target position",
      "Repeated approach",
      "Measured offset"
    ],
    "input": "Fixed load and target",
    "method": "Record travel direction for every approach",
    "test": "Compare spread separately from average offset"
  },
  "writing-a-useful-bench-experiment": {
    "flow": [
      "Baseline run",
      "Controlled change",
      "Comparison record"
    ],
    "input": "Instrument settings and reference condition",
    "method": "Hold other inputs constant during the trial",
    "test": "Repeat the baseline to check for drift"
  }
};
