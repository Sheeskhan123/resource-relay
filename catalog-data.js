export const providers = [
  {
    "slug": "gear",
    "network": "gear_library",
    "front": "gear_agent",
    "brand": "Gear Library",
    "icon": "▦",
    "tagline": "Borrow the tools you need, not the cost.",
    "port": 8081,
    "category": "Equipment",
    "items": [
      {
        "id": "G01",
        "name": "Laptop loan",
        "cost": 0,
        "minutes": 120,
        "access": true,
        "topics": [
          "coding",
          "research",
          "design"
        ],
        "location": "Demo student resource center",
        "description": "Two-hour workstation loan; charger included."
      },
      {
        "id": "G02",
        "name": "Arduino starter kit",
        "cost": 150,
        "minutes": 90,
        "access": true,
        "topics": [
          "coding",
          "electronics"
        ],
        "location": "Demo makerspace",
        "description": "Microcontroller, sensors and breadboard; supervised bench."
      },
      {
        "id": "G03",
        "name": "Design tablet",
        "cost": 100,
        "minutes": 60,
        "access": true,
        "topics": [
          "design"
        ],
        "location": "Demo media room",
        "description": "Pen tablet and workstation."
      },
      {
        "id": "G04",
        "name": "Calculator loan",
        "cost": 0,
        "minutes": 45,
        "access": true,
        "topics": [
          "math",
          "research"
        ],
        "location": "Demo library desk",
        "description": "Scientific calculator for practice."
      },
      {
        "id": "G05",
        "name": "Electronics bench",
        "cost": 200,
        "minutes": 90,
        "access": false,
        "topics": [
          "electronics"
        ],
        "location": "Demo upstairs workshop",
        "description": "Solderless circuit practice kit."
      },
      {
        "id": "G06",
        "name": "Portable keyboard loan",
        "cost": 0,
        "minutes": 45,
        "access": true,
        "topics": [
          "coding",
          "research"
        ],
        "location": "Demo resource desk",
        "description": "Illustrative keyboard loan for short study sessions."
      },
      {
        "id": "G07",
        "name": "Sketching supply kit",
        "cost": 100,
        "minutes": 60,
        "access": true,
        "topics": [
          "design"
        ],
        "location": "Demo art studio",
        "description": "Illustrative paper, pencils and ruler kit."
      },
      {
        "id": "G08",
        "name": "USB electronics tester kit",
        "cost": 50,
        "minutes": 45,
        "access": true,
        "topics": [
          "electronics"
        ],
        "location": "Demo makerspace",
        "description": "Illustrative low-voltage learning kit for supervised practice."
      }
    ],
    "base": "https://sheeskhan123.github.io/resource-relay/peers/gear",
    "networkUrl": "https://sheeskhan123.github.io/resource-relay/peers/gear/gear_library",
    "source": "Illustrative campus inventory"
  },
  {
    "slug": "spaces",
    "network": "study_spaces",
    "front": "space_agent",
    "brand": "Study Spaces",
    "icon": "◫",
    "tagline": "Find a place to make progress.",
    "port": 8082,
    "category": "Study space",
    "items": [
      {
        "id": "S01",
        "name": "Quiet library desk",
        "cost": 0,
        "minutes": 60,
        "access": true,
        "topics": [
          "coding",
          "research",
          "math",
          "design",
          "electronics"
        ],
        "location": "Demo library ground floor",
        "description": "Quiet desk, Wi-Fi and power."
      },
      {
        "id": "S02",
        "name": "Collaborative studio",
        "cost": 100,
        "minutes": 90,
        "access": true,
        "topics": [
          "coding",
          "research",
          "design",
          "electronics"
        ],
        "location": "Demo collaboration hall",
        "description": "Small group workspace with whiteboard."
      },
      {
        "id": "S03",
        "name": "Open study lounge",
        "cost": 0,
        "minutes": 45,
        "access": true,
        "topics": [
          "coding",
          "math",
          "research",
          "design"
        ],
        "location": "Demo student common room",
        "description": "Flexible space for individual or peer revision."
      },
      {
        "id": "S04",
        "name": "Upstairs silent room",
        "cost": 0,
        "minutes": 90,
        "access": false,
        "topics": [
          "math",
          "research",
          "coding"
        ],
        "location": "Demo second floor",
        "description": "Silent independent study; stairs required."
      },
      {
        "id": "S05",
        "name": "Ground-floor group room",
        "cost": 50,
        "minutes": 60,
        "access": true,
        "topics": [
          "coding",
          "research",
          "math",
          "design",
          "electronics"
        ],
        "location": "Demo collaboration center",
        "description": "Illustrative accessible group room with whiteboard."
      },
      {
        "id": "S06",
        "name": "Library computer desk",
        "cost": 0,
        "minutes": 45,
        "access": true,
        "topics": [
          "coding",
          "research",
          "math",
          "design"
        ],
        "location": "Demo library computer area",
        "description": "Illustrative workstation, power and internet."
      },
      {
        "id": "S07",
        "name": "Creative project table",
        "cost": 0,
        "minutes": 45,
        "access": true,
        "topics": [
          "design",
          "electronics"
        ],
        "location": "Demo project studio",
        "description": "Illustrative large tabletop for student activities."
      }
    ],
    "base": "https://sheeskhan123.github.io/resource-relay/peers/spaces",
    "networkUrl": "https://sheeskhan123.github.io/resource-relay/peers/spaces/study_spaces",
    "source": "Illustrative campus inventory"
  },
  {
    "slug": "learn",
    "network": "learning_hub",
    "front": "learning_agent",
    "brand": "Learning Hub",
    "icon": "✳",
    "tagline": "Open learning, at your own pace.",
    "port": 8083,
    "category": "Learning",
    "items": [
      {
        "id": "L01",
        "name": "CS50 introduction to computer science",
        "cost": 0,
        "minutes": 45,
        "access": true,
        "topics": [
          "coding"
        ],
        "location": "Online",
        "description": "Official open course; suggested introductory study block.",
        "url": "https://cs50.harvard.edu/x/"
      },
      {
        "id": "L02",
        "name": "Khan Academy mathematics",
        "cost": 0,
        "minutes": 30,
        "access": true,
        "topics": [
          "math"
        ],
        "location": "Online",
        "description": "Free mathematics practice; suggested study block.",
        "url": "https://www.khanacademy.org/math"
      },
      {
        "id": "L03",
        "name": "MDN web learning",
        "cost": 0,
        "minutes": 30,
        "access": true,
        "topics": [
          "coding",
          "design"
        ],
        "location": "Online",
        "description": "Web development documentation and learning modules.",
        "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development"
      },
      {
        "id": "L04",
        "name": "OpenStax textbooks",
        "cost": 0,
        "minutes": 45,
        "access": true,
        "topics": [
          "research",
          "math",
          "electronics"
        ],
        "location": "Online",
        "description": "Open textbook collection; pick an appropriate chapter.",
        "url": "https://openstax.org/subjects"
      },
      {
        "id": "L05",
        "name": "freeCodeCamp curriculum",
        "cost": 0,
        "minutes": 60,
        "access": true,
        "topics": [
          "coding",
          "design"
        ],
        "location": "Online",
        "description": "Free interactive programming curriculum.",
        "url": "https://www.freecodecamp.org/learn/"
      },
      {
        "id": "L06",
        "name": "Python official tutorial",
        "cost": 0,
        "minutes": 30,
        "access": true,
        "topics": [
          "coding"
        ],
        "location": "Online",
        "description": "Official Python tutorial; suggested reading and practice block.",
        "url": "https://docs.python.org/3/tutorial/index.html"
      },
      {
        "id": "L07",
        "name": "MIT OpenCourseWare",
        "cost": 0,
        "minutes": 45,
        "access": true,
        "topics": [
          "coding",
          "research",
          "math",
          "electronics",
          "design"
        ],
        "location": "Online",
        "description": "Browse freely available MIT course materials; choose a lesson.",
        "url": "https://ocw.mit.edu/"
      },
      {
        "id": "L08",
        "name": "PhET interactive simulations",
        "cost": 0,
        "minutes": 30,
        "access": true,
        "topics": [
          "math",
          "electronics"
        ],
        "location": "Online",
        "description": "Interactive science and mathematics simulations; suggested practice block.",
        "url": "https://phet.colorado.edu/en/simulations/browse"
      },
      {
        "id": "L09",
        "name": "GitHub Learn",
        "cost": 0,
        "minutes": 45,
        "access": true,
        "topics": [
          "coding"
        ],
        "location": "Online",
        "description": "Official GitHub learning hub; browse learning resources. Some exercises may require an account.",
        "url": "https://learn.github.com/"
      }
    ],
    "base": "https://sheeskhan123.github.io/resource-relay/peers/learn",
    "networkUrl": "https://sheeskhan123.github.io/resource-relay/peers/learn/learning_hub",
    "source": "Public learning links; suggested duration"
  }
]
;
