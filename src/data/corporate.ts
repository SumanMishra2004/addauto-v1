export interface Entry { slug:string; title:string; category:string; image:string; problem:string; approach:string; id:string; demo:boolean }
export const collections: Record<string, Entry[]> = {
  "industries": [
    {
      "slug": "industrial-manufacturing",
      "title": "Industrial Manufacturing",
      "category": "Industrial automation",
      "image": "automation",
      "problem": "Equipment stoppages can hide short, recurring faults.",
      "approach": "Correlate controller events with machine states before investigating downtime.",
      "id": "IND-01",
      "demo": false
    },
    {
      "slug": "agriculture-smart-farming",
      "title": "Agriculture & Smart Farming",
      "category": "Field instrumentation",
      "image": "sensors",
      "problem": "Soil conditions vary across a field and through the growing season.",
      "approach": "Compare moisture readings across zones before scheduling irrigation.",
      "id": "IND-02",
      "demo": false
    },
    {
      "slug": "healthcare-technology",
      "title": "Healthcare Technology",
      "category": "Instrumentation",
      "image": "sensor-prototype",
      "problem": "A laboratory instrument needs repeatable readings across multiple operators.",
      "approach": "Use reference samples to assess drift and record calibration history.",
      "id": "IND-03",
      "demo": false
    },
    {
      "slug": "smart-infrastructure",
      "title": "Smart Infrastructure",
      "category": "Connected systems",
      "image": "communications",
      "problem": "Distributed utility assets can lose connectivity during an incident.",
      "approach": "Buffer measurements locally and reconcile timestamps after reconnection.",
      "id": "IND-04",
      "demo": false
    },
    {
      "slug": "robotics-automation",
      "title": "Robotics & Automation",
      "category": "Motion control",
      "image": "lab",
      "problem": "Changing loads affect positioning accuracy.",
      "approach": "Compare encoder feedback with the commanded motion profile.",
      "id": "IND-05",
      "demo": false
    },
    {
      "slug": "connected-devices",
      "title": "Connected Devices",
      "category": "Embedded systems",
      "image": "embedded-systems",
      "problem": "Battery life and reporting frequency compete for a limited energy budget.",
      "approach": "Measure sleep current and characterise each transmission cycle.",
      "id": "IND-06",
      "demo": false
    }
  ],
  "solutions": [
    {
      "slug": "intelligent-monitoring-system",
      "title": "Intelligent Monitoring System",
      "category": "Intelligent monitoring",
      "image": "sensors",
      "problem": "Slow sensor drift can resemble a genuine process change.",
      "approach": "Compare a measurement channel with an independent reference.",
      "id": "SOL-01",
      "demo": true
    },
    {
      "slug": "industrial-automation-controller",
      "title": "Industrial Automation Controller",
      "category": "Industrial automation",
      "image": "automation",
      "problem": "Interdependent actuators need a predictable sequence.",
      "approach": "Model interlocks explicitly and test each transition at the bench.",
      "id": "SOL-02",
      "demo": true
    },
    {
      "slug": "smart-environmental-monitoring",
      "title": "Smart Environmental Monitoring",
      "category": "Instrumentation",
      "image": "sensor-prototype",
      "problem": "Temperature variation affects the interpretation of humidity readings.",
      "approach": "Capture paired measurements with a common timestamp.",
      "id": "SOL-03",
      "demo": true
    },
    {
      "slug": "iot-based-equipment-monitoring",
      "title": "IoT-Based Equipment Monitoring",
      "category": "IoT systems",
      "image": "communications",
      "problem": "Intermittent links leave gaps in equipment histories.",
      "approach": "Queue events at the edge and acknowledge each upload.",
      "id": "SOL-04",
      "demo": true
    },
    {
      "slug": "embedded-control-platform",
      "title": "Embedded Control Platform",
      "category": "Embedded hardware",
      "image": "development-boards",
      "problem": "Prototype firmware needs stable interfaces as hardware revisions change.",
      "approach": "Separate peripheral drivers from the control loop.",
      "id": "SOL-05",
      "demo": true
    },
    {
      "slug": "automated-agriculture-system",
      "title": "Automated Agriculture System",
      "category": "Smart agriculture",
      "image": "microcontrollers",
      "problem": "Irrigation decisions need to account for faulty probes.",
      "approach": "Check sensor plausibility before requesting a valve cycle.",
      "id": "SOL-06",
      "demo": true
    }
  ],
  "research/projects": [
    {
      "slug": "low-noise-sensor-acquisition",
      "title": "Low-noise sensor acquisition",
      "category": "Electronics",
      "image": "sensors",
      "problem": "Power supply ripple can contaminate small analogue signals.",
      "approach": "Record identical inputs under different supply and filtering conditions.",
      "id": "RD-01",
      "demo": true
    },
    {
      "slug": "controller-timing-under-load",
      "title": "Controller timing under load",
      "category": "Automation",
      "image": "automation",
      "problem": "Background tasks introduce jitter into control cycles.",
      "approach": "Measure loop intervals while stepping peripheral activity.",
      "id": "RD-02",
      "demo": true
    },
    {
      "slug": "store-and-forward-telemetry",
      "title": "Store-and-forward telemetry",
      "category": "IoT",
      "image": "communications",
      "problem": "A disconnected node must retain the order of its measurements.",
      "approach": "Interrupt a link during collection and inspect the recovered sequence.",
      "id": "RD-03",
      "demo": true
    },
    {
      "slug": "edge-anomaly-detection",
      "title": "Edge anomaly detection",
      "category": "AI & Intelligent Systems",
      "image": "embedded-systems",
      "problem": "Small processors constrain the memory available for inference.",
      "approach": "Compare a lightweight classifier against a fixed threshold baseline.",
      "id": "RD-04",
      "demo": true
    },
    {
      "slug": "soil-probe-repeatability",
      "title": "Soil probe repeatability",
      "category": "Agriculture Technology",
      "image": "sensor-prototype",
      "problem": "Placement and soil texture affect moisture readings.",
      "approach": "Repeat measurements in controlled samples and document placement.",
      "id": "RD-05",
      "demo": true
    },
    {
      "slug": "gripper-position-feedback",
      "title": "Gripper position feedback",
      "category": "Robotics",
      "image": "lab",
      "problem": "Backlash changes the relationship between motor angle and jaw position.",
      "approach": "Measure displacement in both directions under a constant load.",
      "id": "RD-06",
      "demo": true
    }
  ],
  "insights": [
    {
      "slug": "choosing-a-sampling-interval",
      "title": "Choosing a sampling interval",
      "category": "Engineering",
      "image": "sensors",
      "problem": "A useful sample rate depends on how quickly the physical quantity changes.",
      "approach": "Start with the shortest event you need to observe. Capture a trace at a higher rate, then compare what survives when samples are removed.",
      "id": "INS-01",
      "demo": true
    },
    {
      "slug": "what-an-interlock-protects",
      "title": "What an interlock protects",
      "category": "Automation",
      "image": "automation",
      "problem": "A sequence diagram alone cannot describe every invalid machine state.",
      "approach": "Write down the conditions that must hold before enabling each output. Review how the controller responds if a condition changes mid-cycle.",
      "id": "INS-02",
      "demo": true
    },
    {
      "slug": "reading-a-sensor-noise-floor",
      "title": "Reading a sensor noise floor",
      "category": "Electronics",
      "image": "lab",
      "problem": "A stable display can conceal a noisy input.",
      "approach": "Log the raw signal alongside its filtered value. Compare the spread before changing the analogue front end.",
      "id": "INS-03",
      "demo": true
    },
    {
      "slug": "designing-for-a-lost-connection",
      "title": "Designing for a lost connection",
      "category": "IoT",
      "image": "communications",
      "problem": "An edge device needs a plan for the time between successful uploads.",
      "approach": "Assign a sequence number when a reading is captured. Use it to detect gaps and repeated messages after reconnection.",
      "id": "INS-04",
      "demo": true
    },
    {
      "slug": "measuring-repeatability-in-a-mechanism",
      "title": "Measuring repeatability in a mechanism",
      "category": "Robotics",
      "image": "sensor-prototype",
      "problem": "A mechanism can return consistently to a point that is offset from its target.",
      "approach": "Record repeated approaches from each direction. Compare the spread within each set before correcting the average offset.",
      "id": "INS-05",
      "demo": true
    },
    {
      "slug": "writing-a-useful-bench-experiment",
      "title": "Writing a useful bench experiment",
      "category": "Research",
      "image": "hardware-workbench-v2",
      "problem": "A prototype demonstration rarely isolates the cause of a change.",
      "approach": "Choose one variable, record the baseline and document the instrument settings so another team can repeat the comparison.",
      "id": "INS-06",
      "demo": true
    }
  ]
};
