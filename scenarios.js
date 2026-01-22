export const SCENARIOS = [
  {
    tier: "early",
    roleType: "Junior Dev",
    text: "{name} accidentally pushed a hardcoded API key to a public repo. The security bot caught it, but the CEO is asking questions.",
    options: [
      {
        text: "Put {name} on a PIP immediately. Security first.",
        prod: 0,
        morale: -30,
        quality: +10,
        feedback:
          "Zero tolerance. {name} is terrified, and the team is walking on eggshells.",
      },
      {
        text: "Use it as a 'Learning Moment' with {name}.",
        prod: -10,
        morale: +10,
        quality: +5,
        feedback: "Educational. {name} is grateful for the second chance.",
      },
      {
        text: "Ignore it and hope it goes away.",
        prod: +10,
        morale: 0,
        quality: -20,
        feedback:
          "It didn't go away. The audit failed because of {name}'s mistake.",
      },
    ],
  },
  {
    tier: "early",
    roleType: "QA Specialist",
    text: "{name} insists on delaying the release by two days to fix 'minor cosmetic glitches'. The client is waiting.",
    options: [
      {
        text: "Reject {name}'s delay. Ship it as is.",
        prod: +20,
        morale: -10,
        quality: -20,
        feedback: "Client is happy, for now. {name} is demoralized.",
      },
      {
        text: "Authorize the delay. {name}'s eye for detail matters.",
        prod: -20,
        morale: +10,
        quality: +20,
        feedback: "Product is polished. Pressure is mounting on {name}.",
      },
      {
        text: "Compromise. Ask {name} to fix only critical ones.",
        prod: -5,
        morale: 0,
        quality: 0,
        feedback: "A balanced, forgettable outcome. {name} is okay with it.",
      },
    ],
  },
  {
    tier: "early",
    roleType: "Senior Dev",
    text: "{name} wants to rewrite the entire data layer in a new framework. They claim it will double velocity next year.",
    options: [
      {
        text: "Approve it. Trust {name}'s innovation.",
        prod: -40,
        morale: +20,
        quality: +10,
        feedback:
          "The rewrite took 6 months. {name} enjoyed it, but velocity plummeted.",
      },
      {
        text: "Reject it. {name} needs to stick to the roadmap.",
        prod: +10,
        morale: -15,
        quality: 0,
        feedback: "Roadmap met, but {name} is 'quiet quitting'.",
      },
      {
        text: "Ask {name} for a prototype first.",
        prod: -10,
        morale: 0,
        quality: +5,
        feedback: "Responsible management. {name} is keeping things safe.",
      },
    ],
  },
  {
    tier: "early",
    text: "You notice {name1} and {name2} are having an increasingly heated argument about tabs vs. spaces in a PR thread.",
    options: [
      {
        text: "Set a company-wide standard. End it.",
        prod: +5,
        morale: -10,
        quality: +5,
        feedback: "The standard is set, but {name1} or {name2} is bitter.",
      },
      {
        text: "Let them figure it out. Creative friction is good.",
        prod: -15,
        morale: -15,
        quality: -10,
        feedback:
          "The PR stays open for a week. {name1} and {name2} are still arguing.",
      },
      {
        text: "Host a 'Hackathon' to let the team vote.",
        prod: -20,
        morale: +20,
        quality: 0,
        feedback:
          "Fun day, but {name1} and {name2}'s project is now behind schedule.",
      },
    ],
  },
  {
    tier: "early",
    roleType: "Junior Dev",
    text: "{name} wants to work remotely from Bali, but the company policy is strict on 'physical presence' for juniors.",
    options: [
      {
        text: "Grant it. {name}'s happiness counts.",
        prod: -5,
        morale: +20,
        quality: 0,
        feedback:
          "{name} is happy, but the 12-hour time difference is a nightmare.",
      },
      {
        text: "Deny it. Remind {name} that policies are policies.",
        prod: +10,
        morale: -20,
        quality: 0,
        feedback: "Productivity is up, but {name} is browsing Job boards.",
      },
      {
        text: "Allow {name} a 'trial month'.",
        prod: 0,
        morale: +10,
        quality: -5,
        feedback:
          "A fair middle ground. {name}'s internet in Bali is... spotty.",
      },
    ],
  },
  {
    tier: "early",
    roleType: "Junior Dev",
    text: "The legacy codebase is riddled with 'TODO' comments. {name} spent their whole day reading them instead of coding.",
    options: [
      {
        text: "Tell {name} to delete them all.",
        prod: +5,
        morale: 0,
        quality: -10,
        feedback: "{name} cleaned up the noise, but lost tribal knowledge.",
      },
      {
        text: "Assign {name} a 'Tech Debt' week.",
        prod: -30,
        morale: +10,
        quality: +20,
        feedback: "{name} feels relieved. The board asks why progress stopped.",
      },
      {
        text: "Tell {name} to ignore them.",
        prod: +10,
        morale: -5,
        quality: 0,
        feedback:
          "Back to work, but {name} feels like they're building on sand.",
      },
    ],
  },
  {
    tier: "early",
    roleType: "Product Designer",
    text: "{name} wants a full-page parallax effect that takes 5 seconds to load on mobile.",
    options: [
      {
        text: "Implement it. {name}'s design looks premium.",
        prod: -10,
        morale: 0,
        quality: -20,
        feedback:
          "Gorgeous on 5G. {name} is happy, but bounce rate on 3G is 90%.",
      },
      {
        text: "Reject it. Performance is a feature.",
        prod: +5,
        morale: -10,
        quality: +10,
        feedback: "Fast and boring. {name} is now sulking.",
      },
      {
        text: "Ask {name} for a lightweight SVG version.",
        prod: -5,
        morale: 0,
        quality: +5,
        feedback: "Best of both worlds, but {name} spent extra effort.",
      },
    ],
  },
  {
    tier: "early",
    roleType: "DevOps",
    text: "The office coffee machine is broken. The DevOps Slack channel led by {name} is exclusively complaints.",
    options: [
      {
        text: "Approve {name}'s request for a replacement.",
        prod: 0,
        morale: +20,
        quality: 0,
        feedback:
          "Morale is peak. Finance is annoyed by {name}'s $3k coffee choice.",
      },
      {
        text: "Fix it yourself while {name} watches.",
        prod: -5,
        morale: +5,
        quality: 0,
        feedback: "You're a hero, but {name} feels slightly incompetent.",
      },
      {
        text: "Suggest {name} switches the team to tea.",
        prod: -20,
        morale: -30,
        quality: -10,
        feedback: "{name} and the team now officially hate you.",
      },
    ],
  },
  {
    tier: "early",
    text: "{name} wants to adopt a new AI coding assistant, but Legal says the license is 'vague'.",
    options: [
      {
        text: "Approve it. {name} needs the speed.",
        prod: +30,
        morale: +10,
        quality: -15,
        feedback:
          "Velocity doubled! {name} is happy, but Legal is writing a warning.",
      },
      {
        text: "Wait for Legal. {name} must wait.",
        prod: -10,
        morale: -15,
        quality: 0,
        feedback: "{name} feels like they're coding in the Stone Age.",
      },
      {
        text: "Run a limited pilot for {name}.",
        prod: 0,
        morale: +5,
        quality: +5,
        feedback: "Smart. {name} is exploring it safely.",
      },
    ],
  },
  {
    tier: "early",
    text: "A PR review gets personal between {name1} and {name2}. They aren't speaking.",
    options: [
      {
        text: "Force a meeting with them.",
        prod: -10,
        morale: -10,
        quality: 0,
        feedback: "Awkward silence. {name1} and {name2} finally merged the PR.",
      },
      {
        text: "Draft a 'Code of Conduct'.",
        prod: -20,
        morale: +5,
        quality: +10,
        feedback: "{name1} is happy with the rules. {name2} is annoyed.",
      },
      {
        text: "Ignore it. They'll get over it.",
        prod: 0,
        morale: -20,
        quality: -10,
        feedback:
          "Toxic vibes. {name1} is now purely transactional and won't help {name2}.",
      },
    ],
  },
  {
    tier: "early",
    roleType: "Junior Dev",
    text: "{name} spent three days implementing a feature that already exists in the codebase.",
    options: [
      {
        text: "Scrap {name}'s work and point them to existing code.",
        prod: +10,
        morale: -20,
        quality: +5,
        feedback: "{name} feels defeated and questions their competence.",
      },
      {
        text: "Keep {name}'s version. It's actually cleaner.",
        prod: -5,
        morale: +15,
        quality: +10,
        feedback:
          "{name} is proud, but now you have two implementations of the same thing.",
      },
      {
        text: "Have {name} document why theirs is different.",
        prod: -10,
        morale: +5,
        quality: +15,
        feedback:
          "{name} learned about code archaeology. The docs are finally updated.",
      },
    ],
  },
  {
    tier: "early",
    roleType: "QA Specialist",
    text: "{name} created 47 JIRA tickets for the same feature. The dev team is drowning in notifications.",
    options: [
      {
        text: "Ask {name} to consolidate into themes.",
        prod: -5,
        morale: +5,
        quality: +20,
        feedback:
          "Organized chaos. {name} spent a day re-organizing but devs can breathe now.",
      },
      {
        text: "Tell {name} to limit to 10 critical issues only.",
        prod: +15,
        morale: -10,
        quality: -15,
        feedback:
          "Devs are relieved. {name} feels their thoroughness isn't valued.",
      },
      {
        text: "Assign {name} to fix half of them personally.",
        prod: -20,
        morale: -15,
        quality: +5,
        feedback: "{name} is learning empathy, but QA is backing up.",
      },
    ],
  },
  {
    tier: "early",
    roleType: "Senior Dev",
    text: "{name} keeps refactoring other people's code without asking, claiming it's 'teaching moments'.",
    options: [
      {
        text: "Tell {name} to stop and use PR comments instead.",
        prod: +10,
        morale: +10,
        quality: 0,
        feedback:
          "Peace restored. {name} is now passive-aggressive in reviews.",
      },
      {
        text: "Make {name} the official 'Code Quality Champion'.",
        prod: -15,
        morale: -20,
        quality: +25,
        feedback: "{name} loves it. Everyone else feels micromanaged.",
      },
      {
        text: "Pair {name} with juniors officially.",
        prod: -10,
        morale: +5,
        quality: +15,
        feedback: "Structured mentorship. {name} finally has an outlet.",
      },
    ],
  },
  {
    tier: "early",
    roleType: "Product Designer",
    text: "{name} designed a feature that's beautiful but requires users to click 12 times for a simple task.",
    options: [
      {
        text: "Ship it. Trust {name}'s vision.",
        prod: +5,
        morale: +10,
        quality: -25,
        feedback:
          "Users are confused. Support tickets mentioning {name}'s design tripled.",
      },
      {
        text: "Make {name} use their own design for a week.",
        prod: -10,
        morale: -15,
        quality: +20,
        feedback: "{name} immediately sees the problem and redesigns it.",
      },
      {
        text: "Ask {name} to reduce it to 3 clicks maximum.",
        prod: -15,
        morale: 0,
        quality: +15,
        feedback:
          "Compromise achieved. {name} is grumbling about 'dumbing it down'.",
      },
    ],
  },
  {
    tier: "early",
    roleType: "DevOps",
    text: "{name} automated themselves out of 90% of their work and is now bored, spending hours on Reddit.",
    options: [
      {
        text: "Give {name} the frontend monitoring project.",
        prod: -5,
        morale: +20,
        quality: +10,
        feedback: "{name} is excited about new challenges again.",
      },
      {
        text: "Have {name} document all their automation.",
        prod: -10,
        morale: -10,
        quality: +25,
        feedback: "{name} is bored but the team can now maintain their work.",
      },
      {
        text: "Tell {name} to look busy like everyone else.",
        prod: 0,
        morale: -30,
        quality: 0,
        feedback: "{name} is now actively job hunting out of boredom.",
      },
    ],
  },
  {
    tier: "early",
    text: "{name1} keeps scheduling 1-hour meetings that could be Slack messages. {name2} is missing deadlines because of it.",
    options: [
      {
        text: "Institute a 'No Meeting Tuesday' rule.",
        prod: +20,
        morale: +15,
        quality: +10,
        feedback:
          "{name2} caught up! {name1} now schedules 3-hour Monday meetings.",
      },
      {
        text: "Tell {name1} to send agendas first or cancel.",
        prod: +10,
        morale: 0,
        quality: +5,
        feedback: "Meetings improved. {name1} feels micromanaged.",
      },
      {
        text: "Ignore it. Meetings build culture.",
        prod: -25,
        morale: -20,
        quality: -15,
        feedback:
          "{name2} is drowning. {name1} just scheduled a meeting about meetings.",
      },
    ],
  },
  {
    tier: "mid",
    text: "Crunch time. {name} has been working weekends. The morale is dipping.",
    options: [
      {
        text: "Order pizza for {name} and request more.",
        prod: +15,
        morale: -20,
        quality: -5,
        feedback:
          "Pizza doesn't replace sleep. {name}'s productivity is erratic.",
      },
      {
        text: "Give {name} Friday afternoon off.",
        prod: -30,
        morale: +30,
        quality: +10,
        feedback: "{name} loves you. The Stakeholders do not.",
      },
      {
        text: "Personally help {name} with tickets.",
        prod: +5,
        morale: +5,
        quality: -10,
        feedback: "You helped {name}, but your review was sloppy.",
      },
    ],
  },
  {
    tier: "mid",
    roleType: "Product Designer",
    text: "Marketing promised a feature that {name} says is impossible in the current sprint.",
    options: [
      {
        text: "Tell {name} to make it happen anyway.",
        prod: +30,
        morale: -25,
        quality: -30,
        feedback:
          "{name} worked all night. The codebase is now a ticking bomb.",
      },
      {
        text: "Back {name} up. Not happening.",
        prod: -10,
        morale: +15,
        quality: +5,
        feedback: "Integrity intact. Marketing is furious at {name}.",
      },
      {
        text: "Ask {name} to hack together a demo.",
        prod: -5,
        morale: -5,
        quality: -10,
        feedback: "{name} wasted time on vaporware. Everyone is confused.",
      },
    ],
  },
  {
    tier: "mid",
    text: "A recruiter is spotted talking to {name} at a coffee shop next door.",
    options: [
      {
        text: "Offer {name} an immediate 10% raise.",
        prod: 0,
        morale: +10,
        quality: 0,
        feedback: "{name} stayed! But now everyone wants a raise.",
      },
      {
        text: "Tell {name} their loyalty is expected.",
        prod: 0,
        morale: -10,
        quality: 0,
        feedback: "{name} feels pressured and undervalued.",
      },
      {
        text: "Ignore it. Focus on other things.",
        prod: 0,
        morale: -20,
        quality: -20,
        feedback:
          "{name} is mentally gone, doing the absolute minimum while they search.",
      },
    ],
  },
  {
    tier: "mid",
    roleType: "Junior Dev",
    text: "{name} accidentally deleted the 'Staging' database. There are no recent backups.",
    options: [
      {
        text: "Blame {name}. Lessons must be hard.",
        prod: 0,
        morale: -40,
        quality: 0,
        feedback:
          "{name} is traumatized and refuses to touch the terminal. The team thinks you're a bully.",
      },
      {
        text: "Rebuild it personally with {name}.",
        prod: -20,
        morale: 0,
        quality: +20,
        feedback: "Database is back, but you and {name} are zombies.",
      },
      {
        text: "Automate recovery so {name} can't fail again.",
        prod: -50,
        morale: +5,
        quality: +30,
        feedback: "Expensive delay, but {name} feels more secure now.",
      },
    ],
  },
  {
    tier: "mid",
    roleType: "Product Designer",
    text: "A 'Thought Leader' critiqued {name}'s UI. The shareholders are panicking.",
    options: [
      {
        text: "Ask {name} to redesign it tonight.",
        prod: -40,
        morale: -10,
        quality: +15,
        feedback:
          "{name} made a beautiful site, but the backend is still broken.",
      },
      {
        text: "Tell {name} to defend the vision on X.",
        prod: 0,
        morale: +10,
        quality: 0,
        feedback: "{name} cheers, but the stock price dips.",
      },
      {
        text: "Schedule a review and include {name}.",
        prod: +5,
        morale: 0,
        quality: 0,
        feedback: "Rational. Professional. {name} feels heard.",
      },
    ],
  },
  {
    tier: "mid",
    roleType: "DevOps",
    text: "{name} found a critical vulnerability in a deep dependency.",
    options: [
      {
        text: "Tell {name} to patch it now. Stop work.",
        prod: -40,
        morale: -5,
        quality: +20,
        feedback: "{name} secured it, but the roadmap is officially dead.",
      },
      {
        text: "Ask {name} to wait until Monday.",
        prod: +10,
        morale: 0,
        quality: -30,
        feedback: "Roadmap met. {name} was right: we were hacked Sunday.",
      },
      {
        text: "Ask {name} to implement a WAF rule.",
        prod: -5,
        morale: 0,
        quality: +5,
        feedback: "{name} found a clever stopgap. Buys us time.",
      },
    ],
  },
  {
    tier: "mid",
    roleType: "Senior Dev",
    text: "{name} got a competing offer that doubles their salary. They want a 'Director' title.",
    options: [
      {
        text: "Promote {name}. We can't lose them.",
        prod: 0,
        morale: -20,
        quality: 0,
        feedback: "{name} is happy. The rest of the team feels stuck.",
      },
      {
        text: "Wish {name} luck and stick to the budget.",
        prod: -30,
        morale: -10,
        quality: -10,
        feedback:
          "Relationship soured. {name} stays but is no longer sharing knowledge.",
      },
      {
        text: "Offer {name} a retention bonus instead.",
        prod: 0,
        morale: 0,
        quality: +5,
        feedback:
          "{name} is clearly just waiting for their next vesting cliff.",
      },
    ],
  },
  {
    tier: "mid",
    text: "The client wants {name} to pivot the core feature (it's a rewrite of the API).",
    options: [
      {
        text: "Make {name} do it. Customer is king.",
        prod: -50,
        morale: -30,
        quality: -10,
        feedback: "API is a mess. {name} is burning out.",
      },
      {
        text: "Say no. Back {name}'s technical cost assessment.",
        prod: +10,
        morale: +20,
        quality: +5,
        feedback: "Respect earned. {name} is grateful you said no.",
      },
      {
        text: "Charge triple for {name}'s 'Extra Work'.",
        prod: -10,
        morale: 0,
        quality: 0,
        feedback: "Revenue up! But {name} is still stuck in refactor-hell.",
      },
    ],
  },
  {
    tier: "mid",
    roleType: "DevOps",
    text: "Cloud costs tripled. Finance wants {name} to 'optimize' the infra.",
    options: [
      {
        text: "Drop everything to help {name} fix it.",
        prod: -30,
        morale: -10,
        quality: +10,
        feedback: "Bill is down, but {name} missed the release.",
      },
      {
        text: "Tell Finance {name} says it's 'the cost of scale'.",
        prod: +10,
        morale: 0,
        quality: 0,
        feedback: "Brave, but {name}'s hiring budget was cut.",
      },
      {
        text: "Make {name} move to a cheaper provider.",
        prod: 0,
        morale: -20,
        quality: -40,
        feedback: "{name} warned you: uptime is now 90%.",
      },
    ],
  },
  {
    tier: "mid",
    text: "You realize there is zero documentation. Only {name} knows how the deploy works.",
    options: [
      {
        text: "Force {name} to write it all down today.",
        prod: -15,
        morale: -10,
        quality: +20,
        feedback: "{name} is annoyed, but we are no longer vulnerable.",
      },
      {
        text: "Set up a recording of {name} doing a deploy.",
        prod: -5,
        morale: +5,
        quality: 0,
        feedback: "Better than nothing. A weirdly long video of {name}.",
      },
      {
        text: "Hope {name} stays focused.",
        prod: +5,
        morale: 0,
        quality: -10,
        feedback:
          "{name} just announced they've joined a competitive 'E-Sports' league at night.",
      },
    ],
  },
  {
    tier: "mid",
    roleType: "QA Specialist",
    text: "A 'Product Influencer' roasted the onboarding. {name} needs to fix it by tomorrow.",
    options: [
      {
        text: "Pull an all-nighter with {name}.",
        prod: -20,
        morale: -40,
        quality: -5,
        feedback: "It's different, but {name} broke the Login button.",
      },
      {
        text: "Tell {name} to focus on the performance data instead.",
        prod: +10,
        morale: +10,
        quality: 0,
        feedback: "{name} agrees. But users are still leaving.",
      },
      {
        text: "Ask {name} to wireframe a 'coming soon' state.",
        prod: -5,
        morale: 0,
        quality: 0,
        feedback: "Bought {name} a week to actually fix it.",
      },
    ],
  },
  {
    tier: "mid",
    roleType: "Junior Dev",
    text: "{name} keeps asking for 'quick 5-minute questions' that derail senior devs for hours.",
    options: [
      {
        text: "Require {name} to write questions in Slack first.",
        prod: +15,
        morale: -10,
        quality: +5,
        feedback:
          "{name} solves 70% themselves by writing it out. Feels less supported.",
      },
      {
        text: "Assign {name} a dedicated mentor for 2 hours daily.",
        prod: -20,
        morale: +20,
        quality: +15,
        feedback: "{name} is thriving. The mentor is exhausted.",
      },
      {
        text: "Tell {name} to Google it first.",
        prod: +5,
        morale: -25,
        quality: -10,
        feedback: "{name} feels abandoned and implements things incorrectly.",
      },
    ],
  },
  {
    tier: "mid",
    roleType: "Senior Dev",
    text: "{name} wrote a brilliant but completely uncommented 2000-line function. No one else can maintain it.",
    options: [
      {
        text: "Make {name} break it into smaller functions.",
        prod: -30,
        morale: -15,
        quality: +30,
        feedback:
          "Code is maintainable now. {name} spent a miserable week refactoring.",
      },
      {
        text: "Have {name} give a 'lunch and learn' explaining it.",
        prod: -10,
        morale: +5,
        quality: +10,
        feedback:
          "Team learned something. Still can't maintain it without {name}.",
      },
      {
        text: "Leave it. {name} owns that module forever.",
        prod: +10,
        morale: 0,
        quality: -20,
        feedback:
          "{name} is now a single point of failure and can't take vacation.",
      },
    ],
  },
  {
    tier: "mid",
    roleType: "QA Specialist",
    text: "{name} found a critical accessibility issue that affects 15% of users, but fixing it delays launch by a month.",
    options: [
      {
        text: "Delay and fix it properly with {name}.",
        prod: -40,
        morale: +15,
        quality: +35,
        feedback:
          "Launch delayed but inclusive. {name} is proud. Board is not.",
      },
      {
        text: "Ship now, fix in v1.1 with {name}.",
        prod: +20,
        morale: -10,
        quality: -15,
        feedback:
          "Launched! {name} watches social media roast the accessibility.",
      },
      {
        text: "Add it to the roadmap and let {name} prioritize.",
        prod: 0,
        morale: +5,
        quality: 0,
        feedback: "Compromise. {name} creates a 3-month accessibility plan.",
      },
    ],
  },
  {
    tier: "mid",
    roleType: "Product Designer",
    text: "{name} insists the app needs a dark mode, but it requires touching every single component.",
    options: [
      {
        text: "Approve {name}'s dark mode crusade.",
        prod: -50,
        morale: +25,
        quality: +20,
        feedback:
          "Dark mode looks amazing. {name} is happy. Everything else is delayed.",
      },
      {
        text: "Tell {name} it's not a priority right now.",
        prod: +10,
        morale: -20,
        quality: 0,
        feedback: "Roadmap intact. {name} brings it up in every meeting.",
      },
      {
        text: "Let {name} build it as a beta feature.",
        prod: -15,
        morale: +10,
        quality: +5,
        feedback: "10% of users love it. {name} is maintaining two themes now.",
      },
    ],
  },
  {
    tier: "mid",
    roleType: "DevOps",
    text: "{name} wants to migrate everything to Kubernetes. Current setup works fine but 'isn't modern'.",
    options: [
      {
        text: "Approve {name}'s migration plan.",
        prod: -60,
        morale: +20,
        quality: +15,
        feedback:
          "3-month migration. {name} is learning. Production was down for 6 hours.",
      },
      {
        text: "Deny it. If it ain't broke, don't fix {name}'s setup.",
        prod: +10,
        morale: -25,
        quality: 0,
        feedback:
          "{name} feels stuck in the past and stops suggesting improvements.",
      },
      {
        text: "Pilot it with {name} on one service.",
        prod: -20,
        morale: +10,
        quality: +10,
        feedback: "Smart approach. {name} proves the value over 2 months.",
      },
    ],
  },
  {
    tier: "mid",
    text: "{name} accidentally sent a sarcastic message about the CEO to the all-company Slack instead of a DM.",
    options: [
      {
        text: "Publicly defend {name}'s right to opinion.",
        prod: 0,
        morale: +10,
        quality: 0,
        feedback:
          "Team respects you. CEO definitely saw it and is cold to {name} now.",
      },
      {
        text: "Make {name} apologize in #general.",
        prod: 0,
        morale: -30,
        quality: 0,
        feedback: "{name} is humiliated but the CEO appreciated it.",
      },
      {
        text: "Privately coach {name} and move on.",
        prod: 0,
        morale: 0,
        quality: 0,
        feedback: "Handled quietly. {name} is paranoid about Slack now.",
      },
    ],
  },
  {
    tier: "crunch",
    text: "A bug is found in Production. It's Friday 5 PM. {name} is already at a wedding.",
    options: [
      {
        text: "Call {name}. This is an emergency.",
        prod: +20,
        morale: -50,
        quality: +10,
        feedback:
          "Bug fixed, but {name} is now totally disengaged and ignores Slack after 5 PM.",
      },
      {
        text: "Try to fix it yourself with the intern.",
        prod: -10,
        morale: 0,
        quality: -40,
        feedback: "You and the intern made it worse. Total outage.",
      },
      {
        text: "Roll back and let {name} deal with it Monday.",
        prod: -40,
        morale: +20,
        quality: 0,
        feedback:
          "Safe, but {name} feels the weight of the staggering missed revenue.",
      },
    ],
  },
  {
    tier: "crunch",
    roleType: "Senior Dev",
    text: "{name} discovered the entire architecture is built on a deprecated framework that loses support next month.",
    options: [
      {
        text: "Panic pivot. Drop everything and help {name} migrate.",
        prod: -80,
        morale: -30,
        quality: +40,
        feedback:
          "Brutal month. {name} led the migration successfully but everyone is exhausted.",
      },
      {
        text: "Pay for extended support and give {name} time to plan.",
        prod: -30,
        morale: +10,
        quality: +20,
        feedback:
          "Expensive but smart. {name} creates a 6-month migration roadmap.",
      },
      {
        text: "Risk it and hope support continues with {name} monitoring.",
        prod: +20,
        morale: -20,
        quality: -50,
        feedback:
          "Gambled and lost. Critical security patch unavailable. {name} warned you.",
      },
    ],
  },
  {
    tier: "crunch",
    roleType: "QA Specialist",
    text: "{name} found a data leak affecting thousands of users. It's been there for 6 months.",
    options: [
      {
        text: "Patch it immediately and have {name} draft disclosure.",
        prod: -50,
        morale: -20,
        quality: +30,
        feedback:
          "Users appreciate transparency. {name} handled it well. Legal is overwhelmed.",
      },
      {
        text: "Fix it quietly and tell {name} not to log it.",
        prod: +10,
        morale: -40,
        quality: -30,
        feedback:
          "No PR disaster. {name} is ethically conflicted and loses sleep.",
      },
      {
        text: "Fix it and have {name} audit everything else.",
        prod: -70,
        morale: 0,
        quality: +50,
        feedback:
          "{name} found 3 more issues. System is now secure but launch is delayed 2 months.",
      },
    ],
  },
  {
    tier: "crunch",
    text: "{name} burned out and took 2 weeks of unplanned leave right before the biggest launch of the year.",
    options: [
      {
        text: "Respect {name}'s health and redistribute work.",
        prod: -40,
        morale: +20,
        quality: -20,
        feedback:
          "Launch is shaky but {name} comes back refreshed and grateful.",
      },
      {
        text: "Ask {name} to at least be available for questions.",
        prod: -20,
        morale: -30,
        quality: +10,
        feedback: "Launch saved. {name} returns more burned out than before.",
      },
      {
        text: "Delay launch until {name} returns.",
        prod: -60,
        morale: +30,
        quality: +20,
        feedback:
          "Board is furious. {name} feels guilty but team respects the decision.",
      },
    ],
  },
];
