/* Kadraj editorial collection memberships. Empty tags = Aksiyon, Suç & Komplo; explicit all = overlapping action membership. Multiple memberships allowed. */
const archiveTagsById = {
  1: [], // The Sum of All Fears
  2: [], // Live Free or Die Hard
  3: [], // The Siege
  4: [], // The Peacemaker
  5: [], // Olympus Has Fallen
  6: [], // Die Hard with a Vengeance
  7: [], // Mission: Impossible – Ghost Protocol
  8: ["scifi"], // V for Vendetta
  9: [], // Tomorrow Never Dies
  10: [], // The Rock
  11: ["scifi"], // GoldenEye
  12: [], // Clear and Present Danger
  13: ["scifi"], // Eagle Eye
  14: [], // Shiri
  15: [], // Die Hard 2
  16: [], // Broken Arrow
  17: ["scifi"], // Equilibrium
  18: [], // The Hunt for Red October
  19: [], // Salt
  20: [], // Air Force One
  21: [], // Body of Lies
  22: [], // Munich
  23: [], // Executive Decision
  24: [], // The Bourne Ultimatum
  25: [], // The Berlin File
  26: [], // Enemy of the State
  27: [], // The Bourne Supremacy
  28: [], // The International
  29: [], // Heat
  30: [], // Crimson Tide
  31: [], // Spy Game
  32: ["scifi"], // Hanna
  33: [], // Ronin
  34: [], // The Bourne Identity
  35: [], // The Negotiator
  36: [], // Patriot Games
  37: [], // The Package
  38: [], // In the Line of Fire
  39: [], // Syriana
  40: [], // Spartan
  41: [], // The Day of the Jackal
  42: ["scifi"], // The Manchurian Candidate
  43: [], // The Parallax View
  44: [], // No Way Out
  45: [], // Three Days of the Condor
  46: [], // Man on Fire
  47: [], // The Killer
  48: [], // The Man from Nowhere
  49: [], // A Bittersweet Life
  50: [], // Collateral
  51: [], // Road to Perdition
  52: [], // Ghost Dog: The Way of the Samurai
  53: [], // Drive
  54: [], // Le Samouraï
  55: [], // Tinker Tailor Soldier Spy
  56: [], // State of Play
  57: [], // The Ghost Writer
  58: [], // The Conversation
  59: [], // The 39 Steps
  60: [], // Notorious
  61: [], // The Third Man
  62: [], // North by Northwest
  63: [], // The Manchurian Candidate
  64: [], // Le Doulos
  65: [], // Seven Days in May
  66: [], // Fail Safe
  67: [], // Dr. Strangelove
  68: [], // The Spy Who Came in from the Cold
  69: [], // The Ipcress File
  70: [], // Le Deuxième Souffle
  71: [], // Casino Royale
  72: [], // Skyfall
  73: [], // Argo
  74: [], // White House Down
  75: ["war", "scifi"], // Edge of Tomorrow
  76: ["scifi"], // Captain America: The Winter Soldier
  77: [], // The Equalizer
  78: [], // The Raid 2
  79: [], // John Wick
  80: [], // Sicario
  81: [], // Mission: Impossible – Rogue Nation
  82: [], // Spectre
  83: [], // Bridge of Spies
  84: [], // Eye in the Sky
  85: [], // Survivor
  86: [], // London Has Fallen
  87: [], // Jason Bourne
  88: [], // The Accountant
  89: [], // Snowden
  90: ["war"], // 13 Hours
  91: [], // The Age of Shadows
  92: [], // The Foreigner
  93: [], // American Made
  94: [], // Mission: Impossible – Fallout
  95: [], // Sicario: Day of the Soldado
  96: [], // Angel Has Fallen
  97: [], // Official Secrets
  98: [], // The Report
  99: ["scifi"], // Tenet
  100: [], // The Courier
  101: ["war"], // Escape from Mogadishu
  102: ["scifi"], // No Time to Die
  103: [], // The Gray Man
  104: [], // John Wick: Chapter 4
  105: ["scifi"], // Mission: Impossible – Dead Reckoning Part One
  106: [], // The Killer
  107: ["war"], // Civil War
  108: [], // Rebel Ridge
  109: [], // Black Bag
  110: [], // The Amateur
  111: [], // Ballerina
  112: ["scifi"], // Mission: Impossible – The Final Reckoning
  113: [], // A House of Dynamite
  114: [], // Humint
  115: [], // Shelter
  116: [], // Extraction
  117: [], // Extraction 2
  118: [], // Die Hard
  119: [], // John Wick: Chapter 2
  120: [], // John Wick: Chapter 3 – Parabellum
  121: [], // The Equalizer 2
  122: [], // The Equalizer 3
  123: [], // Taken
  124: [], // Taken 2
  125: [], // Taken 3
  126: [], // Jack Reacher
  127: [], // Jack Reacher: Never Go Back
  128: [], // Mission: Impossible
  129: [], // Mission: Impossible 2
  130: [], // Mission: Impossible III
  131: ["scifi"], // The Bourne Legacy
  132: [], // The Jackal
  133: [], // Dr. No
  134: [], // From Russia with Love
  135: [], // Goldfinger
  136: [], // Thunderball
  137: ["scifi"], // You Only Live Twice
  138: [], // On Her Majesty's Secret Service
  139: ["scifi"], // Diamonds Are Forever
  140: ["fantasy"], // Live and Let Die
  141: ["scifi"], // The Man with the Golden Gun
  142: ["scifi"], // The Spy Who Loved Me
  143: [], // For Your Eyes Only
  144: [], // Octopussy
  145: [], // A View to a Kill
  146: [], // The Living Daylights
  147: [], // Licence to Kill
  148: [], // The World Is Not Enough
  149: ["scifi"], // Die Another Day
  150: [], // Quantum of Solace
  151: [], // Never Say Never Again
  152: [], // The Fugitive
  153: [], // U.S. Marshals
  154: [], // Speed
  155: [], // Point Break
  156: [], // The Transporter
  157: [], // Transporter 2
  158: [], // Transporter 3
  159: [], // The Italian Job
  160: [], // The Italian Job
  161: [], // All the President's Men
  162: [], // JFK
  163: [], // The Insider
  164: [], // Michael Clayton
  165: [], // The Pelican Brief
  166: [], // The Firm
  167: [], // The Constant Gardener
  168: [], // The Interpreter
  169: [], // The Contender
  170: [], // The Good Shepherd
  171: [], // The Lives of Others
  172: [], // A Most Wanted Man
  173: [], // The Debt
  174: [], // The Tailor of Panama
  175: [], // The Russia House
  176: [], // The Recruit
  177: [], // The November Man
  178: [], // The Double
  179: [], // Traitor
  180: [], // Breach
  181: [], // The Assignment
  182: [], // The Falcon and the Snowman
  183: [], // The Osterman Weekend
  184: [], // Marathon Man
  185: ["scifi"], // The Boys from Brazil
  186: [], // The China Syndrome
  187: [], // Z
  188: [], // Missing
  189: ["war"], // The Battle of Algiers
  190: ["war"], // The Quiet American
  191: [], // The Fourth Protocol
  192: [], // The Little Drummer Girl
  193: [], // The Spy Gone North
  194: [], // The Man Standing Next
  195: [], // Hunt
  196: [], // A Most Violent Year
  197: [], // Mille milliards de dollars
  198: [], // The Ides of March
  199: [], // The Post
  200: [], // Fair Game
  201: [], // The Whistleblower
  202: [], // The Sentinel
  203: [], // The American
  204: ["war"], // Black Hawk Down
  205: [], // Zero Dark Thirty
  206: ["war"], // The Hurt Locker
  207: ["war"], // Lone Survivor
  208: ["war"], // American Sniper
  209: ["war"], // 12 Strong
  210: ["war"], // Tears of the Sun
  211: [], // The Kingdom
  212: ["war"], // Green Zone
  213: ["all","war"], // Act of Valor
  214: ["war"], // The Outpost
  215: ["war"], // Guy Ritchie's The Covenant
  216: ["war"], // The Wall
  217: ["war"], // The Great Raid
  218: ["war"], // Behind Enemy Lines
  219: ["war"], // The Siege of Jadotville
  220: ["war"], // 1917
  221: ["war"], // Saving Private Ryan
  222: ["war"], // Dunkirk
  223: ["war"], // Das Boot
  224: ["war"], // Where Eagles Dare
  225: ["war"], // The Guns of Navarone
  226: ["war"], // The Dirty Dozen
  227: ["war"], // The Bridge on the River Kwai
  228: ["war"], // The Great Escape
  229: ["war"], // The Eagle Has Landed
  230: ["war"], // Force 10 from Navarone
  231: ["war"], // Kelly's Heroes
  232: ["war"], // The Wild Geese
  233: ["war"], // The Dogs of War
  234: ["war"], // Three Kings
  235: ["war"], // Enemy at the Gates
  236: ["war"], // Fury
  237: ["war"], // The Thin Red Line
  238: ["war"], // Platoon
  239: ["war"], // Apocalypse Now
  240: ["war"], // Full Metal Jacket
  241: ["war"], // A Bridge Too Far
  242: ["war"], // Tora! Tora! Tora!
  243: ["war"], // The Longest Day
  244: ["war"], // The Caine Mutiny
  245: [], // The Bedford Incident
  246: ["war"], // The Enemy Below
  247: ["war"], // Run Silent, Run Deep
  248: [], // K-19: The Widowmaker
  249: [], // The Departed
  250: [], // Training Day
  251: [], // The Town
  252: [], // L.A. Confidential
  253: [], // The Usual Suspects
  254: [], // Se7en
  255: [], // Zodiac
  256: [], // Prisoners
  257: [], // No Country for Old Men
  258: [], // The French Connection
  259: [], // French Connection II
  260: [], // Bullitt
  261: [], // Serpico
  262: [], // Dog Day Afternoon
  263: [], // Thief
  264: [], // Miami Vice
  265: [], // Blackhat
  266: [], // Public Enemies
  267: [], // The Way of the Gun
  268: [], // Inside Man
  269: [], // Phone Booth
  270: [], // Panic Room
  271: [], // Hostage
  272: [], // Man on a Ledge
  273: [], // Swordfish
  274: [], // The Taking of Pelham One Two Three
  275: [], // The Taking of Pelham 123
  276: [], // Unstoppable
  277: [], // The Next Three Days
  278: [], // Law Abiding Citizen
  279: [], // The Brave One
  280: [], // The Accountant 2
  281: [], // Wrath of Man
  282: [], // The Gentlemen
  283: [], // Snatch
  284: [], // Lock, Stock and Two Smoking Barrels
  285: [], // RocknRolla
  286: [], // Den of Thieves
  287: [], // Den of Thieves 2: Pantera
  288: [], // End of Watch
  289: [], // Street Kings
  290: [], // Narc
  291: [], // Smokin' Aces
  292: ["other"], // The Grey
  293: [], // The A-Team
  294: [], // Shooter
  295: [], // The Raid: Redemption
  296: [], // The Night Comes for Us
  297: [], // Headshot
  298: [], // Kill
  299: [], // RRR
  300: [], // SPL: Kill Zone
  301: [], // Flash Point
  302: [], // Police Story
  303: [], // Hard Boiled
  304: [], // A Better Tomorrow
  305: ["war"], // Bullet in the Head
  306: [], // Infernal Affairs
  307: [], // Infernal Affairs II
  308: [], // Infernal Affairs III
  309: [], // Election
  310: [], // Election 2
  311: [], // Exiled
  312: [], // Drug War
  313: [], // The Yellow Sea
  314: [], // The Chaser
  315: [], // Memories of Murder
  316: [], // New World
  317: [], // The Outlaws
  318: [], // The Roundup
  319: [], // The Roundup: No Way Out
  320: [], // The Roundup: Punishment
  321: [], // Nobody
  322: [], // Nobody 2
  323: [], // The Beekeeper
  324: [], // Bullet Train
  325: [], // The Man from U.N.C.L.E.
  326: [], // Atomic Blonde
  327: [], // Red Sparrow
  328: [], // Anna
  329: [], // Haywire
  330: ["war"], // The Ministry of Ungentlemanly Warfare
  331: ["war"], // Valkyrie
  332: ["war"], // Anthropoid
  333: ["war"], // Defiance
  334: [], // Operation Finale
  335: ["war"], // Operation Mincemeat
  336: [], // Munich: The Edge of War
  337: [], // The Last Castle
  338: [], // Captain Phillips
  339: [], // Conspiracy Theory
  340: [], // Arlington Road
  341: ["other"], // The Game
  342: [], // Absolute Power
  343: [], // Murder at 1600
  344: [], // The General's Daughter
  345: [], // The Client
  346: [], // A Few Good Men
  347: [], // Fracture
  348: [], // The Lincoln Lawyer
  349: [], // The Man Who Knew Too Much
  350: [], // Foreign Correspondent
  351: [], // Saboteur
  352: [], // The Lady Vanishes
  353: [], // Torn Curtain
  354: ["war"], // Army of Shadows
  355: [], // Le Cercle Rouge
  356: [], // Rififi
  357: [], // The Killing
  358: [], // The Asphalt Jungle
  359: [], // Touch of Evil
  360: [], // Chinatown
  361: [], // The Friends of Eddie Coyle
  362: [], // The Getaway
  363: [], // The Driver
  364: [], // To Live and Die in L.A.
  365: [], // Carlito's Way
  366: [], // Scarface
  367: [], // Goodfellas
  368: [], // Casino
  369: [], // The Godfather
  370: [], // The Godfather Part II
  371: [], // Eastern Promises
  372: [], // A History of Violence
  373: [], // Léon: The Professional
  374: [], // Nikita
  375: [], // A Prophet
  376: [], // Gomorrah
  377: [], // Suburra
  378: [], // Elite Squad
  379: [], // Elite Squad: The Enemy Within
  380: [], // City of God
  381: [], // Tell No One
  382: [], // Wind River
  383: [], // Hell or High Water
  384: [], // Triple Frontier
  385: [], // The Contractor
  386: [], // Kandahar
  387: [], // Safe House
  388: [], // Safe
  389: [], // 16 Blocks
  390: [], // Non-Stop
  391: [], // The Commuter
  392: [], // Unknown
  393: [], // Run All Night
  394: [], // Blood Father
  395: ["scifi"], // Face/Off
  396: [], // Con Air
  397: [], // True Lies
  398: [], // Lethal Weapon
  399: [], // Lethal Weapon 2
  400: [], // Lethal Weapon 3
  401: [], // Lethal Weapon 4
  402: [], // First Blood
  403: ["war"], // Rambo: First Blood Part II
  404: ["war"], // Rambo III
  405: ["war"], // Rambo
  406: [], // Commando
  407: [], // The Expendables
  408: [], // The Expendables 2
  409: [], // The Secret in Their Eyes
  410: [], // The Baader Meinhof Complex
  411: [], // The Rip
  412: ["scifi"], // Inception
  413: ["scifi"], // Interstellar
  414: ["scifi"], // The Matrix
  415: ["scifi"], // Blade Runner
  416: ["scifi"], // Blade Runner 2049
  417: ["scifi"], // Arrival
  418: ["scifi"], // Alien
  419: ["scifi"], // 2001: A Space Odyssey
  420: ["scifi"], // Aliens
  421: ["scifi"], // The Terminator
  422: ["scifi"], // Terminator 2: Judgment Day
  423: ["scifi"], // Dune
  424: ["scifi"], // Dune: Part Two
  425: ["scifi"], // The Martian
  426: ["scifi"], // Ex Machina
  427: ["scifi"], // Her
  428: ["scifi"], // Gattaca
  429: ["scifi"], // Contact
  430: ["scifi"], // Moon
  431: ["scifi"], // Sunshine
  432: ["scifi"], // District 9
  433: ["scifi"], // Children of Men
  434: ["scifi"], // Minority Report
  435: ["scifi"], // A.I. Artificial Intelligence
  436: ["scifi"], // A Scanner Darkly
  437: ["scifi"], // Eternal Sunshine of the Spotless Mind
  438: ["scifi"], // 12 Monkeys
  439: ["scifi"], // Brazil
  440: ["scifi"], // Stalker
  441: ["scifi"], // Solaris
  442: ["scifi"], // Solaris
  443: ["scifi"], // Nineteen Eighty-Four
  444: ["scifi"], // THX 1138
  445: ["scifi"], // Metropolis
  446: ["scifi"], // The Day the Earth Stood Still
  447: ["scifi"], // Forbidden Planet
  448: ["scifi"], // The War of the Worlds
  449: ["scifi"], // Planet of the Apes
  450: ["scifi"], // Rise of the Planet of the Apes
  451: ["scifi"], // Dawn of the Planet of the Apes
  452: ["scifi", "war"], // War for the Planet of the Apes
  453: ["scifi"], // Close Encounters of the Third Kind
  454: ["scifi"], // E.T. the Extra-Terrestrial
  455: ["scifi"], // Back to the Future
  456: ["scifi"], // Back to the Future Part II
  457: ["scifi"], // Back to the Future Part III
  458: ["scifi"], // RoboCop
  459: ["scifi"], // Total Recall
  460: ["scifi"], // The Thing
  461: ["scifi"], // The Fly
  462: ["scifi"], // Videodrome
  463: ["scifi", "fantasy"], // Dark City
  464: ["scifi"], // Akira
  465: ["scifi"], // Ghost in the Shell
  466: ["scifi"], // Paprika
  467: ["scifi", "fantasy"], // Nausicaä of the Valley of the Wind
  468: ["scifi"], // WALL·E
  469: ["scifi"], // The Iron Giant
  470: ["scifi", "fantasy"], // Star Wars: Episode IV - A New Hope
  471: ["scifi", "fantasy"], // Star Wars: Episode V - The Empire Strikes Back
  472: ["scifi", "fantasy"], // Star Wars: Episode VI - Return of the Jedi
  473: ["scifi", "fantasy"], // Star Wars: Episode III - Revenge of the Sith
  474: ["scifi", "fantasy", "war"], // Rogue One: A Star Wars Story
  475: ["scifi"], // Star Trek II: The Wrath of Khan
  476: ["scifi"], // Star Trek: First Contact
  477: ["scifi"], // Star Trek
  478: ["scifi"], // A Quiet Place
  479: ["scifi"], // Nope
  480: ["scifi"], // Annihilation
  481: ["scifi"], // Under the Skin
  482: ["scifi"], // Coherence
  483: ["scifi"], // Primer
  484: ["scifi"], // Predestination
  485: ["scifi"], // Source Code
  486: ["scifi"], // Looper
  487: ["scifi"], // Timecrimes
  488: ["scifi"], // Upgrade
  489: ["scifi"], // Limitless
  490: ["scifi"], // The Butterfly Effect
  491: ["scifi", "fantasy"], // Donnie Darko
  492: ["scifi"], // The Man from Earth
  493: ["scifi"], // Possessor
  494: ["scifi"], // Ad Astra
  495: ["scifi"], // Europa Report
  496: ["scifi"], // Silent Running
  497: ["scifi", "fantasy"], // Event Horizon
  498: ["scifi"], // Life
  499: ["scifi"], // Oblivion
  500: ["scifi"], // I, Robot
  501: ["scifi", "war"], // The Creator
  502: ["scifi"], // Snowpiercer
  503: ["scifi"], // Soylent Green
  504: ["scifi"], // The Andromeda Strain
  505: ["scifi"], // Logan's Run
  506: ["scifi"], // They Live
  507: ["scifi"], // Invasion of the Body Snatchers
  508: ["scifi"], // Invasion of the Body Snatchers
  509: ["scifi"], // The Abyss
  510: ["scifi", "fantasy"], // The Fifth Element
  511: ["scifi", "war"], // Starship Troopers
  512: ["scifi"], // The Time Machine
  513: ["scifi"], // Fantastic Planet
  514: ["scifi", "fantasy"], // Cloud Atlas
  515: ["scifi"], // The World's End
  516: ["scifi"], // Super 8
  517: ["scifi"], // Bicentennial Man
  518: ["scifi"], // Never Let Me Go
  519: ["scifi"], // Archive
  520: ["scifi"], // I Am Mother
  521: ["scifi"], // The Vast of Night
  522: ["scifi"], // Prospect
  523: ["scifi"], // Another Earth
  524: ["scifi"], // Dredd
  525: ["scifi"], // Serenity
  526: ["scifi"], // The Hitchhiker's Guide to the Galaxy
  527: ["scifi"], // Prometheus
  528: ["scifi"], // Alien: Romulus
  529: ["scifi"], // Avatar
  530: ["scifi"], // Avatar: The Way of Water
  531: ["scifi"], // The Hunger Games
  532: ["scifi"], // The Hunger Games: Catching Fire
  533: ["scifi"], // The Prestige
  534: ["scifi"], // Jurassic Park
  535: ["scifi"], // The Artifice Girl
  536: ["scifi"], // Robot & Frank
  537: ["scifi"], // After Yang
  538: ["scifi"], // Marjorie Prime
  539: ["scifi"], // Strange Days
  540: ["scifi"], // eXistenZ
  541: ["scifi"], // The Thirteenth Floor
  542: ["scifi"], // Oxygen
  543: ["scifi"], // The Platform
  544: ["scifi"], // Cube
  545: ["scifi"], // A Clockwork Orange
  546: ["scifi"], // Colossus: The Forbin Project
  547: ["scifi"], // Westworld
  548: ["scifi"], // Seconds
};
