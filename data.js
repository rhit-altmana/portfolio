window.SITE_DATA = {
  "site": {
    "name": "Aaron Altman",
    "brand": "AARON.ALTMAN",
    "tag": "Mechanical design & robotics",
    "passHash": "",
    "heroTitle": "Aaron Altman",
    "heroText": "I design mechanisms, build prototypes and write the code that makes them move. I’m graduating from Rose-Hulman in May 2027 with majors in Engineering Design and Mechanical Engineering and a minor in Robotics.",
    "domains": [
      "Product design",
      "Mechanical design",
      "Robotics & mechatronics",
      "Embedded & controls",
      "Prototyping & fabrication",
      "Project management"
    ],
    "stats": [
      {
        "v": "CSWP",
        "l": "Certified SOLIDWORKS Professional"
      },
      {
        "v": "FE",
        "l": "Mechanical exam passed"
      },
      {
        "v": "3.62",
        "l": "GPA at Rose-Hulman"
      },
      {
        "v": "2",
        "l": "Engineering co-ops"
      }
    ],
    "projectsHeading": "Projects",
    "projectsLead": "Design, mechatronics and robotics work. Click a project for the full story.",
    "wipHeading": "Work in progress",
    "wipLead": "Active and early-stage projects that aren't finished yet.",
    "expHeading": "Work experience",
    "skillsHeading": "Skills & tools",
    "aboutHeading": "About",
    "about1": "I like the point in a build when someone else gets to try it. On Toggle Tower, that meant thinking through what happens when a child pulls on a panel. On MagRep, it meant getting useful information in front of a lifter without interrupting a set.",
    "about2": "My co-ops gave me two perspectives on the same problem. At Altec, I revised truck designs for the people who assemble them. At Barry-Wehmiller, I worked with the people bringing equipment online at customer sites. Outside the shop, I enjoy volleyball, cooking and photography.",
    "eduHeading": "Education",
    "edu": [
      "Rose-Hulman Institute of Technology · Class of 2027",
      "B.S. in Engineering Design and Mechanical Engineering (dual major), with a minor in Robotics.",
      "My coursework includes product design, mechatronics, controls, circuits and robotics."
    ],
    "contactHeading": "Get in touch",
    "email": "",
    "email2": "",
    "phone": "",
    "linkedin": "https://www.linkedin.com/in/aaron-altman-3125242a1/",
    "resume": "https://aaron-altman.dearnorth4.chatgpt.site/resume.pdf",
    "footer": "© 2026 Aaron Altman",
    "github": "https://github.com/rhit-altmana",
    "contactURL": "https://aaron-altman.dearnorth4.chatgpt.site/#contact"
  },
  "projects": [
    {
      "id": "magrep",
      "title": "MagRep",
      "dates": "Dec 2024 – May 2025",
      "status": "done",
      "media": "media/magrep.jpg",
      "caption": "Testing the attachment and display on a cable machine.",
      "summary": "A cable machine attachment that shows weight, reps and range of motion as you exercise.",
      "role": "I wrote the Raspberry Pi 5 sensor software and worked on the attachment with Quinn Johnson, Steven Johnson and Deven Wells.",
      "bullets": [
        "Wrote code to collect readings from infrared, laser and time-of-flight sensors alongside the RFID reader.",
        "Worked on a compact attachment that mounts beside the weight stack and keeps the cable path clear.",
        "Connected the sensor data to an interface that shows workout measurements on multiple devices."
      ],
      "outcome": "We built and tested the attachment on a cable machine and demonstrated it at the 2025 Rose Show.",
      "tags": [
        "Mechanical design",
        "Raspberry Pi 5",
        "IR / ToF sensors",
        "RFID",
        "UI"
      ],
      "link": "",
      "gallery": [
        {
          "src": "media/magrep-2.jpg",
          "caption": "The sign-in screen prompts the user to scan an ID."
        },
        {
          "src": "media/magrep-3.jpg",
          "caption": "Sensor hardware mounted beside the weight stack."
        }
      ],
      "category": "Mechatronics",
      "challenge": "Two sets can have the same rep count even if the lifter moves the weight half as far in one of them. We wanted to show that difference during the set, without asking anyone to stop and log each rep."
    },
    {
      "id": "pizza-former",
      "title": "Semi-Automatic Pizza Former",
      "dates": "Dec 2025 – Feb 2026",
      "status": "done",
      "media": "media/pizza-former.jpg",
      "caption": "The nozzle dispenses sauce in a spiral.",
      "summary": "A pneumatic press and custom dispensers flatten dough, spread sauce and add cheese in sequence.",
      "role": "I handled the Arduino control sequence that tied the press and dispensers together.",
      "bullets": [
        "Sequenced the pneumatic press so the dough was flat before the toppings went on.",
        "Coordinated at least four servos and custom augers to dispense the sauce and cheese in separate steps."
      ],
      "outcome": "The prototype flattened dough and applied sauce and cheese. The photo shows the spiral pattern during a sauce pass.",
      "tags": [
        "Arduino",
        "Pneumatics",
        "Servo control",
        "Auger design"
      ],
      "link": "",
      "gallery": [
        {
          "src": "media/pizza-former-1.jpg",
          "caption": "CAD model of the auger housing and feed hopper."
        }
      ],
      "category": "Machine design",
      "challenge": "Dough needs a pressing motion, sauce needs a steady flow and shredded cheese needs a mechanical feed. The challenge was coordinating those three operations in a single machine."
    },
    {
      "id": "christian",
      "title": "CHRISTIAN Lab Automation",
      "dates": "Aug 2026 – present",
      "status": "wip",
      "media": "media/christian.jpg",
      "caption": "FAIRINO arm reference image. The workcell is in development.",
      "summary": "A six-axis robot workcell for testing activated carbon, designed around one flask at a time.",
      "role": "As project manager and hardware lead, I coordinate the equipment layout, mounting design and integration plan for our senior capstone.",
      "bullets": [
        "Compared four reciprocating shakers for footprint, load capacity, remote operation and access from above.",
        "Our design uses separate shakers for mixing and titration. A hot plate on the primary shaker would raise the flask by 100 mm before adding a bracket, changing the height at which the gripper has to pick it up.",
        "Planned the handling sequence around an adaptive gripper on a stationary FAIRINO FR3. The operator prepares the samples before the arm takes over."
      ],
      "outcome": "We have an interface mockup and a shortlist of instruments. I’m checking the layout for gripper clearance and planning tests for repeatable positioning and remote control.",
      "tags": [
        "FAIRINO FR3",
        "Workcell layout",
        "End effectors",
        "ASTM D4607"
      ],
      "link": "",
      "gallery": [
        {
          "src": "media/workcell-footprint.svg",
          "caption": "Comparing the two shaker footprints and the proposed hot plate position."
        }
      ],
      "kind": "Reference image",
      "category": "Robotics",
      "challenge": "The manual iodine number test takes roughly an hour to an hour and a half. Our goal is to reduce hands-on time and make sample handling more repeatable. A single stationary arm has to reach each station without knocking into nearby glassware."
    },
    {
      "id": "rideable-minecraft-pig",
      "title": "Rideable Minecraft Pig",
      "dates": "2025 – present",
      "status": "wip",
      "media": "media/rideable-minecraft-pig.jpg",
      "caption": "Checking rider fit on the unfinished plywood body.",
      "summary": "A rideable plywood go-kart built around salvaged hoverboard motors on a $50 budget.",
      "role": "I designed and built the chassis, body and drive system as an individual course project.",
      "bullets": [
        "Built a plywood platform with internal supports to carry the rider and give the body its blocky shape.",
        "Designed the motor mounts around the hoverboard hardware I had on hand.",
        "Combined shop-made and 3D-printed parts for the mounts and controller housing to keep costs down."
      ],
      "outcome": "The plywood body and base are built. The speed controllers burned out during development, so I’m revising the drive system and controls before painting the body.",
      "tags": [
        "Motor control",
        "Plywood fabrication",
        "3D printing",
        "Rapid prototyping"
      ],
      "link": "",
      "gallery": [
        {
          "src": "media/rideable-minecraft-pig-1.jpg",
          "caption": "Internal wooden supports for the body."
        },
        {
          "src": "media/rideable-minecraft-pig-2.jpg",
          "caption": "Wiring at the motor controller."
        }
      ],
      "category": "Fabrication",
      "challenge": "I had ten weeks and $50 to build a life-size version of a Minecraft pig that I could ride. The speed controller took up most of the budget, so the motors I could salvage determined the rest of the design."
    },
    {
      "id": "digicam",
      "title": "Digicam",
      "dates": "Prototyping",
      "status": "wip",
      "media": "media/digicam.jpg",
      "caption": "Concept render of the printed case, rear screen and controls.",
      "summary": "A pocket camera with physical controls, a 2.4-inch screen and the feel of a mid-2000s point-and-shoot.",
      "role": "I’m building the camera hardware, Python interface, circuit board and enclosure as a personal project.",
      "bullets": [
        "Implemented still capture, video recording and media browsing in Python using Picamera2. I used SSH to test the camera before packaging the controls.",
        "Added a live preview for a 240 × 320 ILI9341 display and wrote handlers for the shutter and sleep buttons.",
        "Designed a 65 × 30 mm board layout in KiCad for the Pi Zero 2 W, with a 40-pin connector underneath and clearance for the camera cable."
      ],
      "outcome": "The first prototype can take photos, record video and browse saved media. The move to a Pi Zero 2 W and the fit of the new circuit board and case are still in progress.",
      "tags": [
        "Raspberry Pi",
        "Python",
        "SPI display",
        "KiCad",
        "3D printing"
      ],
      "link": "",
      "gallery": [
        {
          "src": "media/camera-fit.svg",
          "caption": "Board fit study for the Pi Zero 2 W. The camera ribbon exits on the right."
        }
      ],
      "kind": "Concept render",
      "category": "Embedded systems",
      "challenge": "My first prototype used a Raspberry Pi 3 and a camera module I already had. Shrinking it to a handheld camera means fitting the board, display and buttons into a printed case while leaving room for the camera ribbon."
    },
    {
      "id": "led-lamp",
      "title": "15× LED Desk Lamp",
      "dates": "Building",
      "status": "wip",
      "media": "media/led-lamp.jpg",
      "caption": "Concept render of the oversized LED on its base.",
      "summary": "A 5 mm LED scaled up 15 times into a desk lamp with a printed PETG diffuser and a Pico W controller.",
      "role": "I’m designing the housing, experimenting with PETG print settings and programming the light controller.",
      "bullets": [
        "Kept the original component’s domed profile, flanged rim and two leads as the starting point for the lamp.",
        "Designed the lamp around three addressable LED strips arranged in a triangle to spread light around the diffuser.",
        "Tried a 3 mm transparent PETG shell. The first print showed the infill pattern and lifted from the plate, which led me to revisit both the internal structure and bed adhesion."
      ],
      "outcome": "The electronics work. I’m refining the diffuser and planning MQTT control so another device on my desk can adjust the lamp.",
      "tags": [
        "Raspberry Pi Pico W",
        "WS2812B",
        "PETG",
        "MicroPython",
        "MQTT"
      ],
      "link": "",
      "gallery": [
        {
          "src": "media/lamp-geometry.svg",
          "caption": "Side and top views of the 15× shell, including the flat on the cathode side."
        }
      ],
      "kind": "Concept render",
      "category": "Connected devices",
      "challenge": "At 15× scale, a 5 mm LED becomes a 75 mm lamp body. The challenge is getting the rounded shell to glow evenly while keeping the individual LEDs and the print’s internal structure out of sight."
    },
    {
      "id": "toggle-tower",
      "title": "Toggle Tower",
      "dates": "Fall – Winter 2023",
      "status": "done",
      "media": "media/toggle-tower.jpg",
      "caption": "The activity panels with their wood and acrylic mechanisms.",
      "summary": "A wood and acrylic activity tower built with Reach Services to help children practice fine and gross motor skills.",
      "role": "I helped develop the activities and rebuilt two of the three levels for the second prototype.",
      "bullets": [
        "Worked with Reach Services on three activities that let children pull, spin and turn a key.",
        "Redesigned the pulling and spinning mechanisms and rebuilt a removable wall panel for the second version.",
        "Checked the tower for tipping and sharp edges and tested components under tension and torque."
      ],
      "outcome": "Our team delivered a working tower that passed the course safety tests and presented it at the end of the design studio.",
      "tags": [
        "Human-centered design",
        "Woodworking",
        "Acrylic",
        "Prototype testing"
      ],
      "link": "",
      "gallery": [
        {
          "src": "media/toggle-tower-1.jpg",
          "caption": "The three activity levels inside the assembled tower."
        }
      ],
      "category": "Product design",
      "challenge": "Each level needed to invite a different hand motion. The tower also had to stay upright when a child pulled on it, and the moving parts had to stand up to repeated twisting."
    },
    {
      "id": "desk-robot-companion",
      "title": "Desk Robot Companion",
      "dates": "Concept",
      "status": "wip",
      "media": "media/desk-robot-companion.jpg",
      "caption": "Concept render showing the proposed screen, neck and stationary base.",
      "summary": "A tabletop robot concept that uses a moving head and animated expressions to respond to voice commands.",
      "role": "I’m exploring the mechanism and interaction design for a personal robotics project.",
      "bullets": [
        "Explore how a stationary base, a head that pans and tilts, and a square display can work together to convey expressions.",
        "Compare small servos and geared stepper motors for head motion, with an ESP32-S3 as the controller.",
        "Use my desk lamp as the first connected device. A spoken request would trigger an MQTT message and a visible response on the robot’s face."
      ],
      "outcome": "This is an early concept. The first prototype will focus on head movement and expressions. Voice interaction comes later.",
      "tags": [
        "ESP32-S3",
        "Pan and tilt",
        "MQTT",
        "Interaction design"
      ],
      "link": "",
      "gallery": [],
      "kind": "Concept render",
      "category": "Robotics",
      "challenge": "How much expression can I get out of a small screen and two axes of motion? I want a desk companion that can turn toward someone and acknowledge a request without needing a full body."
    },
    {
      "id": "napkin-ninja",
      "title": "Napkin Ninja",
      "dates": "Spring 2024",
      "status": "done",
      "media": "media/napkin-ninja.jpg",
      "caption": "The roller assembly above the napkin feed",
      "summary": "A semi-automatic machine that rolls cutlery in napkins using servo-driven mechanisms and wireless controls.",
      "role": "I led wiring and programming on a four-person team.",
      "bullets": [
        "Built the roller assembly and frame with three teammates.",
        "Connected multiple servos and an indicator LED to the controller.",
        "Implemented physical push buttons and a wireless web interface to operate the mechanism."
      ],
      "outcome": "We built a working semi-automatic prototype with local and wireless controls.",
      "tags": [
        "Automation",
        "Servos",
        "Wireless control",
        "Web interface",
        "Wiring"
      ],
      "link": "",
      "gallery": [],
      "category": "Automation",
      "challenge": "Rolling cutlery is a small task that repeats throughout restaurant prep. Our team focused on the rolling step and wanted to run the same mechanism from buttons on the machine or from a browser."
    },
    {
      "id": "milwaukee-redesign",
      "title": "Milwaukee Tool Redesign",
      "dates": "September 2024",
      "status": "done",
      "media": "media/milwaukee-redesign.jpg",
      "caption": "Milwaukee Tool. The design itself is confidential.",
      "summary": "A confidential redesign for Milwaukee Tool, from product benchmarking to a 3D-printed presentation model.",
      "role": "I organized the team’s research, assigned design tasks and reviewed the work alongside my own design contributions.",
      "bullets": [
        "Benchmarked similar products and ran tests to check the proposed specifications.",
        "Considered how manufacturing constraints would affect the design and the people assembling it.",
        "Presented iterations to faculty and a Milwaukee Tool representative at project checkpoints."
      ],
      "outcome": "We presented a 3D-printed model to Milwaukee Tool. Product details and design images are covered by a nondisclosure agreement.",
      "tags": [
        "Product design",
        "Benchmarking",
        "DFM",
        "Team lead"
      ],
      "link": "",
      "gallery": [],
      "category": "Product design",
      "challenge": "The team needed a way to compare design ideas against real products and explain what it would take to manufacture the chosen design."
    },
    {
      "id": "james-bond-spy-watch",
      "title": "James Bond Spy Watch",
      "dates": "November 2024",
      "status": "done",
      "media": "media/james-bond-spy-watch.jpg",
      "caption": "CAD model of the remote enclosure",
      "summary": "A wrist-worn remote inspired by Skyfall, with two inputs and two outputs in a 1.7-inch-square enclosure.",
      "role": "I designed the enclosure and modeled the assembly for an individual studio project.",
      "bullets": [
        "Limited the case to 1.7 × 1.7 × 0.75 inches so the remote could sit on a wrist.",
        "Modeled simplified electronic components to check their placement inside the case.",
        "Created an exploded view to show how the indicators, internal parts and enclosure fit together."
      ],
      "outcome": "I completed the remote design and documented the assembled and exploded views in CAD.",
      "tags": [
        "CAD",
        "Electronics",
        "Enclosure design",
        "Exploded views"
      ],
      "link": "",
      "gallery": [
        {
          "src": "media/james-bond-spy-watch-1.jpg",
          "caption": "Exploded view of the enclosure, electronics and indicators."
        }
      ],
      "category": "Mechanical design",
      "challenge": "The brief called for a fictional gadget with two inputs and two distinct outputs. I chose a wrist-worn remote, which made packaging the electronics the main design problem."
    },
    {
      "id": "brass-spinning-top",
      "title": "Brass Spinning Top",
      "dates": "",
      "status": "done",
      "media": "media/brass-spinning-top.jpg",
      "caption": "The machined brass top",
      "summary": "A brass spinning top machined from round stock using a lathe, mill and bandsaw.",
      "role": "I machined the top as an individual shop project.",
      "bullets": [
        "Cut a blank from cylindrical brass stock on the bandsaw.",
        "Used the lathe and mill to produce the features on the drawing."
      ],
      "outcome": "The finished top spins on its machined point.",
      "tags": [
        "Machining",
        "Lathe",
        "Mill",
        "Bandsaw",
        "Engineering drawing"
      ],
      "link": "",
      "gallery": [],
      "category": "Machining",
      "challenge": "The shape came from an engineering drawing. The challenge was deciding how to turn the dimensions on the page into a sequence of cuts while keeping the point and body centered."
    },
    {
      "id": "pantry-passport",
      "title": "Pantry Passport",
      "dates": "",
      "status": "done",
      "media": "media/pantry-passport.jpg",
      "caption": "The recipe browser and language selector",
      "summary": "A recipe browser that connects Australian and Russian home cooks, prototyped in Figma and built in Java Swing.",
      "role": "I worked on interface design and Java development in a three-person team.",
      "bullets": [
        "Prototyped the screens, navigation and language selector in Figma.",
        "Ran several rounds of testing with Australian, Russian and American participants and revised the interface based on their feedback.",
        "Recreated the home page in Java Swing and wrote the function that selects the top three recipes using CSV data, lists and a HashMap."
      ],
      "outcome": "We turned the clickable Figma prototype into a working Java application with a recipe browser and ranked selections.",
      "tags": [
        "Figma",
        "Java Swing",
        "User testing",
        "CSV data"
      ],
      "link": "",
      "gallery": [],
      "category": "Interface design",
      "challenge": "We wanted people to be able to discover recipes from another country even when the language and navigation were unfamiliar."
    }
  ],
  "experience": [
    {
      "company": "Barry-Wehmiller Design Group",
      "initials": "BW",
      "logo": "media/logo-0.png",
      "role": "Project Engineer, Co-op · Oak Brook, IL · Mar – Aug 2026",
      "bullets": [
        "Supported on-site commissioning for three manufacturing clients, including PepsiCo and Mondelēz International.",
        "Helped commission an electrical power monitoring system at a data center and configured Modbus communications for generators.",
        "Developed seven validation activities encompassing more than 1,000 tests across eight products for projects worth over $9 million."
      ]
    },
    {
      "company": "Altec Industries",
      "initials": "AI",
      "logo": "media/logo-1.jpg",
      "role": "Product Design Engineer, Co-op · St. Joseph, MO · Jun – Nov 2025",
      "bullets": [
        "Updated designs across more than 10 specialty truck models, including a line puller and fender redesign to simplify assembly.",
        "Used SOLIDWORKS and finite element analysis to evaluate design changes, then updated drawings and engineering change notices for production.",
        "Coordinated engineering communications for a show truck displayed at a utility expo attended by more than 22,600 people."
      ]
    },
    {
      "company": "OTTO Sauna Inc.",
      "initials": "OS",
      "logo": "",
      "role": "Engineering Project Manager · Confidential early-stage startup · Aug 2025 – Present",
      "bullets": [
        "Coordinate technical milestones with engineering and executive teams at an early-stage startup.",
        "Track project schedules, budgets and design work across disciplines as the team prepares for launch."
      ]
    },
    {
      "company": "Operation Catapult, Rose-Hulman",
      "initials": "RH",
      "logo": "media/logo-3.png",
      "role": "Camp Counselor · Summer 2024",
      "bullets": [
        "Helped run three nine-day engineering programs, each with more than 100 high school students."
      ]
    }
  ],
  "skills": [
    {
      "name": "Software & CAD",
      "items": [
        "SOLIDWORKS (CSWP)",
        "FEA",
        "AutoCAD",
        "KiCad",
        "MATLAB",
        "Maple",
        "Engineering Equation Solver",
        "Minitab",
        "R",
        "Jira",
        "Microsoft Office"
      ]
    },
    {
      "name": "Code & embedded",
      "items": [
        "Python",
        "MicroPython",
        "Arduino",
        "Raspberry Pi",
        "ESP32",
        "MQTT",
        "Modbus",
        "Java",
        "C#"
      ]
    },
    {
      "name": "Shop & fabrication",
      "items": [
        "Rapid prototyping",
        "3D printing",
        "Lathe",
        "Mill",
        "Bandsaw",
        "Thread tapping",
        "Woodworking",
        "Welding",
        "Soldering",
        "Forging",
        "Laser cutting & engraving"
      ]
    },
    {
      "name": "Beyond engineering",
      "items": [
        "Blacksmithing",
        "Cooking",
        "Volleyball",
        "Soccer",
        "Tennis",
        "Badminton",
        "Chess",
        "Photography",
        "Crochet"
      ]
    }
  ]
};
