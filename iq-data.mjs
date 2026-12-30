// Original fictional training diagrams and unweighted decision checks.
export const LEVELS=['Fundamentals','Under Pressure','Nano Thinking'];
export const SCENARIOS=[
  {
    "id": "F1",
    "level": 0,
    "skill": "Passing",
    "title": "Open passing window",
    "context": "Half court · possession protected",
    "prompt": "You are O1 with the ball at the top. D1 closes the left passing lane; O2 on the right wing is open and ready.",
    "positions": [
      {
        "id": "O1",
        "x": 50,
        "y": 80
      },
      {
        "id": "O2",
        "x": 82,
        "y": 51
      },
      {
        "id": "O3",
        "x": 18,
        "y": 55
      },
      {
        "id": "D1",
        "x": 34,
        "y": 69
      },
      {
        "id": "D2",
        "x": 22,
        "y": 46
      }
    ],
    "ball": "O1",
    "choices": [
      "Pass to the open right wing O2",
      "Force a pass toward O3",
      "Drive into D1"
    ],
    "correct": 0,
    "explanation": "O2 has the clearest passing lane. Scan before moving the ball.",
    "review": "A forced pass or drive into coverage increases turnover risk."
  },
  {
    "id": "F2",
    "level": 0,
    "skill": "Spacing",
    "title": "Clear the driving lane",
    "context": "Half court · teammate drive",
    "prompt": "O1 drives toward the center lane. You are O2 on the right wing. D2 has stepped toward the ball; the right corner is empty.",
    "positions": [
      {
        "id": "O1",
        "x": 50,
        "y": 53
      },
      {
        "id": "O2",
        "x": 77,
        "y": 53
      },
      {
        "id": "O3",
        "x": 22,
        "y": 30
      },
      {
        "id": "D1",
        "x": 46,
        "y": 40
      },
      {
        "id": "D2",
        "x": 64,
        "y": 47
      }
    ],
    "ball": "O1",
    "choices": [
      "Cut across O1’s path",
      "Move to the empty right corner as an outlet",
      "Stand next to O1"
    ],
    "correct": 1,
    "explanation": "Moving to the corner provides a passing window without crowding the drive.",
    "review": "Crowding the driving lane removes space and angles."
  },
  {
    "id": "F3",
    "level": 0,
    "skill": "Defense",
    "title": "Stop the direct lane",
    "context": "Half court · your assignment",
    "prompt": "You are D1. O1 is dribbling toward the basket; D2 is covering O2. You can stay between O1 and the rim without contact.",
    "positions": [
      {
        "id": "O1",
        "x": 49,
        "y": 65
      },
      {
        "id": "O2",
        "x": 82,
        "y": 43
      },
      {
        "id": "D1",
        "x": 50,
        "y": 48
      },
      {
        "id": "D2",
        "x": 76,
        "y": 37
      }
    ],
    "ball": "O1",
    "choices": [
      "Reach across O1’s body",
      "Run past O1 toward the ball",
      "Stay balanced between O1 and the basket"
    ],
    "correct": 2,
    "explanation": "A balanced position helps contain the drive while avoiding unnecessary contact.",
    "review": "Reaching or running past the ball can give up the direct lane."
  },
  {
    "id": "F4",
    "level": 0,
    "skill": "Rebounding",
    "title": "Secure the rebound",
    "context": "Half court · missed shot",
    "prompt": "A shot has missed. O3 is near the rebound; you are O3. O2 is open on the wing. D1 is nearby, not in contact.",
    "positions": [
      {
        "id": "O3",
        "x": 48,
        "y": 21
      },
      {
        "id": "O2",
        "x": 83,
        "y": 47
      },
      {
        "id": "D1",
        "x": 38,
        "y": 26
      },
      {
        "id": "D2",
        "x": 67,
        "y": 35
      }
    ],
    "ball": null,
    "choices": [
      "Secure the ball with two hands, then find O2",
      "Tap the ball blindly toward midcourt",
      "Rush a contested shot without balance"
    ],
    "correct": 0,
    "explanation": "Secure possession first and identify the safe outlet.",
    "review": "A rushed action before securing possession can waste the rebound."
  },
  {
    "id": "P1",
    "level": 1,
    "skill": "Offense",
    "title": "Two-on-one read",
    "context": "Transition · 6 seconds on the shot clock",
    "prompt": "You are O1, advancing with O2. D1 steps toward you and leaves O2's lane open. O2 is in range for a controlled finish.",
    "positions": [
      {
        "id": "O1",
        "x": 40,
        "y": 56
      },
      {
        "id": "O2",
        "x": 77,
        "y": 29
      },
      {
        "id": "D1",
        "x": 43,
        "y": 38
      }
    ],
    "ball": "O1",
    "choices": [
      "Dribble directly into D1",
      "Pass to O2 before the defender recovers",
      "Hold the ball until the clock expires"
    ],
    "correct": 1,
    "explanation": "The defender committed to the ball. Make the early pass to the open teammate.",
    "review": "The available time and open lane favor a prompt, controlled pass."
  },
  {
    "id": "P2",
    "level": 1,
    "skill": "Offense",
    "title": "Read the closeout",
    "context": "Half court · closing defender",
    "prompt": "You are O2 on the right wing. D2 closes hard along the baseline side, leaving the middle lane clear; D1 remains with O1. You have room for a controlled dribble.",
    "positions": [
      {
        "id": "O2",
        "x": 79,
        "y": 49
      },
      {
        "id": "O1",
        "x": 27,
        "y": 73
      },
      {
        "id": "D2",
        "x": 84,
        "y": 36
      },
      {
        "id": "D1",
        "x": 30,
        "y": 64
      }
    ],
    "ball": "O2",
    "choices": [
      "Force a baseline drive into D2",
      "Shoot through the closeout",
      "Take the open middle lane at a controlled pace"
    ],
    "correct": 2,
    "explanation": "The defender takes away the baseline; use the clear middle while continuing to scan.",
    "review": "Attacking the covered side or forcing the shot ignores the available space."
  },
  {
    "id": "P3",
    "level": 1,
    "skill": "Defense",
    "title": "Help and recover",
    "context": "Half court · ball penetration",
    "prompt": "You are D2 guarding O2 on the wing. O1 penetrates the middle, D1 is beaten, and D3 is ready to rotate to O2. Coach calls help.",
    "positions": [
      {
        "id": "O1",
        "x": 50,
        "y": 44
      },
      {
        "id": "O2",
        "x": 85,
        "y": 42
      },
      {
        "id": "O3",
        "x": 18,
        "y": 35
      },
      {
        "id": "D1",
        "x": 55,
        "y": 59
      },
      {
        "id": "D2",
        "x": 69,
        "y": 35
      },
      {
        "id": "D3",
        "x": 30,
        "y": 31
      }
    ],
    "ball": "O1",
    "choices": [
      "Communicate and contain the drive, then recover on the pass",
      "Chase O1 from behind without communicating",
      "Stay fixed on O2 despite the help call"
    ],
    "correct": 0,
    "explanation": "Help with controlled positioning, communicate the rotation and recover as the ball moves.",
    "review": "Uncoordinated help or no response can leave the rim exposed."
  },
  {
    "id": "P4",
    "level": 1,
    "skill": "Ball security",
    "title": "Escape a trap",
    "context": "Half court · two defenders",
    "prompt": "You are O1 near the left sideline. D1 and D2 close the sideline and baseline lanes. O3 is behind you in a clear safety outlet.",
    "positions": [
      {
        "id": "O1",
        "x": 15,
        "y": 32
      },
      {
        "id": "O2",
        "x": 52,
        "y": 21
      },
      {
        "id": "O3",
        "x": 36,
        "y": 77
      },
      {
        "id": "D1",
        "x": 12,
        "y": 20
      },
      {
        "id": "D2",
        "x": 29,
        "y": 34
      }
    ],
    "ball": "O1",
    "choices": [
      "Split the trap without a clear lane",
      "Pivot away from pressure and pass to O3",
      "Throw a blind lob toward the basket"
    ],
    "correct": 1,
    "explanation": "A protected pivot and clear safety outlet preserve possession.",
    "review": "Forcing a split or blind pass risks a turnover."
  },
  {
    "id": "N1",
    "level": 2,
    "skill": "Anticipation",
    "title": "Read the second defender",
    "context": "Half court · help rotation",
    "prompt": "You are O1 with the ball. D1 closes your drive, and D3 leaves O3 in the corner to help. O3 is ready, while D2 stays with O2.",
    "positions": [
      {
        "id": "O1",
        "x": 45,
        "y": 59
      },
      {
        "id": "O2",
        "x": 18,
        "y": 55
      },
      {
        "id": "O3",
        "x": 89,
        "y": 22
      },
      {
        "id": "D1",
        "x": 46,
        "y": 45
      },
      {
        "id": "D2",
        "x": 24,
        "y": 46
      },
      {
        "id": "D3",
        "x": 64,
        "y": 36
      }
    ],
    "ball": "O1",
    "choices": [
      "Force the drive into both defenders",
      "Pass to O2 despite D2’s coverage",
      "Find O3 before D3 can recover"
    ],
    "correct": 2,
    "explanation": "Anticipate that the help rotation opened the corner. Pass before the next recovery.",
    "review": "The first defender is not the whole read: scan for the second rotation."
  },
  {
    "id": "N2",
    "level": 2,
    "skill": "Off-ball movement",
    "title": "Create the next angle",
    "context": "Half court · extra pass",
    "prompt": "O1 passed to O2. You are O1 and D1 turns to watch O2. The left wing is clear; no teammate is cutting there.",
    "positions": [
      {
        "id": "O1",
        "x": 47,
        "y": 75
      },
      {
        "id": "O2",
        "x": 81,
        "y": 45
      },
      {
        "id": "O3",
        "x": 20,
        "y": 25
      },
      {
        "id": "D1",
        "x": 61,
        "y": 64
      },
      {
        "id": "D2",
        "x": 74,
        "y": 38
      }
    ],
    "ball": "O2",
    "choices": [
      "Relocate to the clear left wing as a return option",
      "Stand immediately behind O2",
      "Run into O3’s space"
    ],
    "correct": 0,
    "explanation": "Relocate away from the defense's attention to create the second passing angle.",
    "review": "Moving toward occupied space reduces the next option."
  },
  {
    "id": "N3",
    "level": 2,
    "skill": "Defense",
    "title": "Anticipate an extra pass",
    "context": "Half court · defensive rotation",
    "prompt": "You are D3 on the weak side. O1 has passed to O2, and D2 is already closing out. O3 waits open in the opposite corner. Coach's rotation rule assigns you O3.",
    "positions": [
      {
        "id": "O1",
        "x": 50,
        "y": 78
      },
      {
        "id": "O2",
        "x": 80,
        "y": 47
      },
      {
        "id": "O3",
        "x": 14,
        "y": 24
      },
      {
        "id": "D1",
        "x": 47,
        "y": 65
      },
      {
        "id": "D2",
        "x": 72,
        "y": 40
      },
      {
        "id": "D3",
        "x": 33,
        "y": 33
      }
    ],
    "ball": "O2",
    "choices": [
      "Double O2 without communicating",
      "Move toward O3 under control and call the rotation",
      "Watch O2 and leave O3 open"
    ],
    "correct": 1,
    "explanation": "Read the likely extra pass early and communicate the assigned rotation.",
    "review": "An unnecessary double or ball-watching creates the next opening."
  },
  {
    "id": "N4",
    "level": 2,
    "skill": "Game management",
    "title": "Protect a useful possession",
    "context": "Half court · lead by 2 · shot clock 12 seconds · game clock 20 seconds",
    "prompt": "You are O1 with the ball. O2 and O3 are covered. There is room to reset and run a controlled action; coach has called for a good shot before the shot clock expires.",
    "positions": [
      {
        "id": "O1",
        "x": 51,
        "y": 76
      },
      {
        "id": "O2",
        "x": 80,
        "y": 39
      },
      {
        "id": "O3",
        "x": 20,
        "y": 39
      },
      {
        "id": "D1",
        "x": 51,
        "y": 64
      },
      {
        "id": "D2",
        "x": 75,
        "y": 33
      },
      {
        "id": "D3",
        "x": 25,
        "y": 33
      }
    ],
    "ball": "O1",
    "choices": [
      "Force the first contested shot",
      "Hold until the shot clock expires",
      "Reset, communicate and create a good shot within 12 seconds"
    ],
    "correct": 2,
    "explanation": "Balance clock management with a quality opportunity; the shot clock still matters.",
    "review": "Neither rushing a contested shot nor accepting a shot-clock violation fits the call."
  }
];
export function filtered(level){return level==='all'?SCENARIOS:SCENARIOS.filter(s=>String(s.level)===String(level))}
export function submit(answers,id,choice){const s=SCENARIOS.find(s=>s.id===id);if(!s||!Number.isInteger(choice)||choice<0||choice>=s.choices.length||answers.has(id))return false;answers.set(id,choice);return true}
export function results(answers,level='all'){const list=filtered(level),attempted=list.filter(s=>answers.has(s.id)),correct=attempted.filter(s=>answers.get(s.id)===s.correct).length;return {total:list.length,attempted:attempted.length,correct}}
