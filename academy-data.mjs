// Original, unweighted 3LSC campus curriculum. No private player information or proprietary scoring.
export const LEVELS=['Fundamentals','Under Pressure','Nano Thinking'];
export const MODULES=[
  {
    "id": "BU100",
    "title": "Passing & court awareness",
    "skill": "Passing",
    "duration": 15,
    "summary": "Scan, choose a clear passing lane, and relocate to create the next advantage.",
    "watch": {
      "label": "Pocket Passing Drill",
      "url": "https://www.youtube.com/watch?v=Su1PRBNWEYc",
      "cue": "Observe how the passer changes the passing angle when the defender closes the direct lane."
    },
    "drills": [
      {
        "title": "Scan, pass, relocate",
        "instructions": "With a partner, make 10 chest passes and 10 bounce passes. Scan before each pass and take one step to create a new angle after it.",
        "metric": "Catchable passes",
        "max": 20
      },
      {
        "title": "Read the closeout",
        "instructions": "A defender closes one lane as the passer receives the ball. Pass through the open lane or pivot if both lanes close. Reset between reps.",
        "metric": "Correct decisions",
        "max": 10
      },
      {
        "title": "Create a 2-on-1 advantage",
        "instructions": "Read the defender and your teammate’s cut. Choose a pass, brief hold, or drive. After passing, move to remain available.",
        "metric": "Advantage created",
        "max": 10
      }
    ],
    "quiz": [
      {
        "q": "Before making a pass, what should you locate?",
        "choices": [
          "Only the rim",
          "Teammates and defenders",
          "Only the ball"
        ],
        "correct": 1,
        "feedback": "Scanning locates passing windows and help defenders."
      },
      {
        "q": "Both passing lanes close. What is the best first response?",
        "choices": [
          "Force a pass",
          "Turn your back and stop",
          "Pivot and protect the ball"
        ],
        "correct": 2,
        "feedback": "Protect possession and create a new angle."
      }
    ]
  },
  {
    "id": "BU110",
    "title": "Ball control & change of pace",
    "skill": "Ball handling",
    "duration": 15,
    "summary": "Build control with either hand, then vary speed and direction based on defensive space.",
    "watch": {
      "label": "Fundamentals of Dribbling",
      "url": "https://www.youtube.com/watch?v=BnvGa0I8bMc",
      "cue": "Look for a balanced base, controlled ball height and eyes directed toward the court."
    },
    "drills": [
      {
        "title": "Two-hand control circuit",
        "instructions": "Perform ten controlled crossovers and ten alternating-hand direction changes at a walking pace, keeping your eyes forward.",
        "metric": "Controlled reps",
        "max": 20
      },
      {
        "title": "Protect the ball",
        "instructions": "A partner provides light, non-contact pressure. Change direction using the outside hand and maintain body position. Reset on each rep.",
        "metric": "Clean possessions",
        "max": 10
      },
      {
        "title": "Read space, change pace",
        "instructions": "A partner randomly signals left, right or hold. Keep the ball controlled while responding to the open direction rather than guessing.",
        "metric": "Accurate reads",
        "max": 10
      }
    ],
    "quiz": [
      {
        "q": "What matters most when learning a new move?",
        "choices": [
          "Speed first",
          "Control and balance first",
          "Maximum dribble height"
        ],
        "correct": 1,
        "feedback": "Reliable control comes before speed."
      },
      {
        "q": "A defender cuts off your path. What should you do?",
        "choices": [
          "Change direction while protecting the ball",
          "Dribble directly into the defender",
          "Pick up immediately every time"
        ],
        "correct": 0,
        "feedback": "Protect the ball and use available space."
      }
    ]
  },
  {
    "id": "BU120",
    "title": "Shooting mechanics",
    "skill": "Shooting",
    "duration": 20,
    "summary": "Develop a repeatable setup, balanced release and consistent follow-through before adding pressure.",
    "watch": {
      "label": "Fundamentals of Shooting",
      "url": "https://www.youtube.com/watch?v=t7ciq_x4138",
      "cue": "Look for balance, release alignment and follow-through. Avoid copying an athlete's exact style if it compromises control."
    },
    "drills": [
      {
        "title": "Close-range form",
        "instructions": "From a comfortable close distance, attempt 20 shots with a balanced base and controlled follow-through. Reset between shots.",
        "metric": "Makes out of 20",
        "max": 20
      },
      {
        "title": "Catch-ready shot",
        "instructions": "A partner passes from varying angles. Set your feet and take a controlled shot only when balanced. Complete 10 attempts.",
        "metric": "Makes out of 10",
        "max": 10
      },
      {
        "title": "Shoot or drive read",
        "instructions": "On each catch, a partner signals a late or early closeout. Take an open shot or begin a controlled drive to open space.",
        "metric": "Correct reads",
        "max": 10
      }
    ],
    "quiz": [
      {
        "q": "What should come before increasing shooting distance?",
        "choices": [
          "Reliable form at a manageable distance",
          "Faster releases on every shot",
          "Jumping as high as possible"
        ],
        "correct": 0,
        "feedback": "Build repeatable mechanics before increasing difficulty."
      },
      {
        "q": "A defender arrives early and the shot is contested. What should you consider?",
        "choices": [
          "Force every shot",
          "Read the open drive or pass",
          "Stop watching defenders"
        ],
        "correct": 1,
        "feedback": "Shot selection matters alongside mechanics."
      }
    ]
  },
  {
    "id": "BU130",
    "title": "Footwork & defensive stance",
    "skill": "Footwork",
    "duration": 15,
    "summary": "Establish a balanced athletic stance, controlled pivots and safe movement on both ends.",
    "drills": [
      {
        "title": "Pivot and stop",
        "instructions": "Perform 10 front pivots and 10 reverse pivots from a balanced stance. Keep the pivot foot legal and finish under control.",
        "metric": "Legal balanced reps",
        "max": 20
      },
      {
        "title": "Closeout and recover",
        "instructions": "From a short distance, approach a partner, slow into a controlled defensive stance, then recover laterally without contact.",
        "metric": "Balanced recoveries",
        "max": 10
      },
      {
        "title": "React without crossing",
        "instructions": "A partner signals either direction or stop. Slide, stop or recover while maintaining balance and awareness of space.",
        "metric": "Correct responses",
        "max": 10
      }
    ],
    "quiz": [
      {
        "q": "Why establish a balanced base?",
        "choices": [
          "It improves control and recovery",
          "It eliminates the need to move",
          "It allows you to ignore the defender"
        ],
        "correct": 0,
        "feedback": "Balance supports changes of direction."
      },
      {
        "q": "What should you prioritize on a closeout?",
        "choices": [
          "Sprint through the attacker",
          "Controlled deceleration and positioning",
          "Jump at every fake"
        ],
        "correct": 1,
        "feedback": "Controlled footwork helps you react safely."
      }
    ]
  },
  {
    "id": "BU210",
    "title": "Off-ball movement & spacing",
    "skill": "Spacing",
    "duration": 15,
    "summary": "Move to support the ball handler without crowding the available driving and passing lanes.",
    "drills": [
      {
        "title": "Pass and fill",
        "instructions": "With two partners, pass then relocate to an open spot. Keep generous spacing and complete 20 movements.",
        "metric": "Correct relocations",
        "max": 20
      },
      {
        "title": "Cut when the lane opens",
        "instructions": "A defender shades one side. Read the open lane and cut or hold your position. Rotate roles after each rep.",
        "metric": "Useful cuts or holds",
        "max": 10
      },
      {
        "title": "Read the next advantage",
        "instructions": "Play a controlled 3-on-2 walkthrough. Relocate as defenders help, recover, or turn toward the ball.",
        "metric": "Advantage-supporting reads",
        "max": 10
      }
    ],
    "quiz": [
      {
        "q": "After a pass, what makes an off-ball movement useful?",
        "choices": [
          "Running toward the ball every time",
          "Opening a lane or an available passing angle",
          "Standing next to the ball handler"
        ],
        "correct": 1,
        "feedback": "Useful movement improves the next decision."
      },
      {
        "q": "If your cut would crowd a teammate's open driving lane, what is a good option?",
        "choices": [
          "Hold or relocate away from the lane",
          "Cut through regardless",
          "Demand the ball"
        ],
        "correct": 0,
        "feedback": "Spacing can create an advantage without touching the ball."
      }
    ]
  },
  {
    "id": "BU300",
    "title": "Decision-making & game IQ",
    "skill": "Decision intelligence",
    "duration": 20,
    "summary": "Recognize the situation, choose an appropriate action and evaluate what happened next.",
    "drills": [
      {
        "title": "Name the read",
        "instructions": "Walk through ten simple half-court situations. Identify the open teammate, defender and available space before acting.",
        "metric": "Accurate identifications",
        "max": 10
      },
      {
        "title": "Two-option pressure read",
        "instructions": "Use a controlled 2-on-1 drill. Choose the available pass or drive within the possession; reset when the space closes.",
        "metric": "Correct decisions",
        "max": 10
      },
      {
        "title": "Anticipate the second action",
        "instructions": "Run ten 3-on-2 walkthroughs. Before receiving the ball, identify the likely help defender and a backup option. Review the actual outcome.",
        "metric": "Useful anticipatory reads",
        "max": 10
      }
    ],
    "quiz": [
      {
        "q": "What is the best way to evaluate a decision?",
        "choices": [
          "Only whether the shot went in",
          "Whether it recognized the situation and created a good opportunity",
          "Only the speed of the action"
        ],
        "correct": 1,
        "feedback": "A good decision can create a strong opportunity even if a shot misses."
      },
      {
        "q": "Before receiving a pass, what should you anticipate?",
        "choices": [
          "Only your own shot",
          "The likely defender reaction and next available option",
          "Nothing until the ball arrives"
        ],
        "correct": 1,
        "feedback": "Early scanning helps prepare a useful next action."
      }
    ]
  }
];
export function validScore(value,max){return (typeof value==='number'||(typeof value==='string'&&value.trim()!==''))&&Number.isInteger(Number(value))&&Number(value)>=0&&Number(value)<=max;}
export function compareScores(baseline,retest,max){if(!Number.isInteger(max)||max<=0||!validScore(baseline,max)||!validScore(retest,max))return null;const a=Number(baseline),b=Number(retest);return {baseline:a,retest:b,max,delta:b-a,baselinePct:100*a/max,retestPct:100*b/max,changePP:100*(b-a)/max};}
export function gradeQuiz(module,answers){if(answers.length!==module.quiz.length||answers.some((a,i)=>!Number.isInteger(a)||a<0||a>=module.quiz[i].choices.length))return null;return {correct:answers.filter((a,i)=>a===module.quiz[i].correct).length,total:module.quiz.length};}
