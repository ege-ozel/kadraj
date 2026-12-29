/* IMDb snapshot; researched candidates, not an exhaustive career census. New profiles archive-only. */
const directorScores = {
  "Phil Alden Robinson": {
    "films": [
      {
        "title": "Field of Dreams",
        "year": 1989,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0097351/"
      },
      {
        "title": "Sneakers",
        "year": 1992,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0105435/"
      },
      {
        "title": "The Sum of All Fears",
        "year": 2002,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0164184/"
      },
      {
        "title": "In the Mood",
        "year": 1987,
        "rating": 6.1,
        "source": "https://www.imdb.com/title/tt0093253/"
      },
      {
        "title": "The Angriest Man in Brooklyn",
        "year": 2014,
        "rating": 5.7,
        "source": "https://www.imdb.com/title/tt1294970/"
      }
    ],
    "average": 6.58,
    "checked": 5
  },
  "Len Wiseman": {
    "films": [
      {
        "title": "Live Free or Die Hard",
        "year": 2007,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0337978/"
      },
      {
        "title": "Underworld",
        "year": 2003,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0320691/"
      },
      {
        "title": "Ballerina",
        "year": 2025,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt7181546/"
      },
      {
        "title": "Underworld Evolution",
        "year": 2006,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0401855/"
      },
      {
        "title": "Total Recall",
        "year": 2012,
        "rating": 6.2,
        "source": "https://www.imdb.com/title/tt1386703/"
      }
    ],
    "average": 6.76,
    "checked": 5
  },
  "Edward Zwick": {
    "films": [
      {
        "title": "Blood Diamond",
        "year": 2006,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0450259/"
      },
      {
        "title": "Glory",
        "year": 1989,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0097441/"
      },
      {
        "title": "The Last Samurai",
        "year": 2003,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0325710/"
      },
      {
        "title": "Legends of the Fall",
        "year": 1994,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0110322/"
      },
      {
        "title": "Defiance",
        "year": 2008,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt1034303/"
      }
    ],
    "average": 7.64,
    "checked": 6
  },
  "Mimi Leder": {
    "films": [
      {
        "title": "Pay It Forward",
        "year": 2000,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0223897/"
      },
      {
        "title": "On the Basis of Sex",
        "year": 2018,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt4669788/"
      },
      {
        "title": "Deep Impact",
        "year": 1998,
        "rating": 6.3,
        "source": "https://www.imdb.com/title/tt0120647/"
      },
      {
        "title": "The Peacemaker",
        "year": 1997,
        "rating": 6,
        "source": "https://www.imdb.com/title/tt0119874/"
      },
      {
        "title": "Thick as Thieves",
        "year": 2009,
        "rating": 5.7,
        "source": "https://www.imdb.com/title/tt1754738/"
      }
    ],
    "average": 6.46,
    "checked": 5
  },
  "Antoine Fuqua": {
    "films": [
      {
        "title": "Training Day",
        "year": 2001,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0139654/"
      },
      {
        "title": "The Equalizer",
        "year": 2014,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0455944/"
      },
      {
        "title": "Southpaw",
        "year": 2015,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt1798684/"
      },
      {
        "title": "Shooter",
        "year": 2007,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0822854/"
      },
      {
        "title": "The Magnificent Seven",
        "year": 2016,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt2404435/"
      }
    ],
    "average": 7.3,
    "checked": 7
  },
  "John McTiernan": {
    "films": [
      {
        "title": "Die Hard",
        "year": 1988,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt0095016/"
      },
      {
        "title": "Predator",
        "year": 1987,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0093773/"
      },
      {
        "title": "Die Hard with a Vengeance",
        "year": 1995,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0112864/"
      },
      {
        "title": "The Hunt for Red October",
        "year": 1990,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0099810/"
      },
      {
        "title": "The Thomas Crown Affair",
        "year": 1999,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0155267/"
      }
    ],
    "average": 7.6,
    "checked": 6
  },
  "Brad Bird": {
    "films": [
      {
        "title": "The Iron Giant",
        "year": 1999,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0129167/"
      },
      {
        "title": "Ratatouille",
        "year": 2007,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0382932/"
      },
      {
        "title": "The Incredibles",
        "year": 2004,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0317705/"
      },
      {
        "title": "Incredibles 2",
        "year": 2018,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt3606756/"
      },
      {
        "title": "Mission: Impossible – Ghost Protocol",
        "year": 2011,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt1229238/"
      }
    ],
    "average": 7.82,
    "checked": 6
  },
  "James McTeigue": {
    "films": [
      {
        "title": "V for Vendetta",
        "year": 2005,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0434409/"
      },
      {
        "title": "The Raven",
        "year": 2012,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt1486192/"
      },
      {
        "title": "Ninja Assassin",
        "year": 2009,
        "rating": 6.3,
        "source": "https://www.imdb.com/title/tt1186367/"
      },
      {
        "title": "Survivor",
        "year": 2015,
        "rating": 5.7,
        "source": "https://www.imdb.com/title/tt3247714/"
      },
      {
        "title": "Breaking In",
        "year": 2018,
        "rating": 5.5,
        "source": "https://www.imdb.com/title/tt7137846/"
      }
    ],
    "average": 6.4,
    "checked": 5
  },
  "Roger Spottiswoode": {
    "films": [
      {
        "title": "A Street Cat Named Bob",
        "year": 2016,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt3606888/"
      },
      {
        "title": "Under Fire",
        "year": 1983,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0086510/"
      },
      {
        "title": "Shoot to Kill",
        "year": 1988,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0096098/"
      },
      {
        "title": "Tomorrow Never Dies",
        "year": 1997,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0120347/"
      },
      {
        "title": "The 6th Day",
        "year": 2000,
        "rating": 6,
        "source": "https://www.imdb.com/title/tt0216216/"
      }
    ],
    "average": 6.72,
    "checked": 6
  },
  "Michael Bay": {
    "films": [
      {
        "title": "The Rock",
        "year": 1996,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0117500/"
      },
      {
        "title": "13 Hours",
        "year": 2016,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt4172430/"
      },
      {
        "title": "Transformers",
        "year": 2007,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0418279/"
      },
      {
        "title": "Bad Boys",
        "year": 1995,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0112442/"
      },
      {
        "title": "The Island",
        "year": 2005,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0399201/"
      }
    ],
    "average": 7.08,
    "checked": 6
  },
  "Martin Campbell": {
    "films": [
      {
        "title": "Casino Royale",
        "year": 2006,
        "rating": 8.0,
        "source": "https://www.imdb.com/title/tt0381061/"
      },
      {
        "title": "GoldenEye",
        "year": 1995,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0113189/"
      },
      {
        "title": "The Foreigner",
        "year": 2017,
        "rating": 7.0,
        "source": "https://www.imdb.com/title/tt1615160/"
      },
      {
        "title": "The Mask of Zorro",
        "year": 1998,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0120746/"
      },
      {
        "title": "Edge of Darkness",
        "year": 2010,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt1226273/"
      }
    ],
    "average": 7.12,
    "checked": 6
  },
  "Phillip Noyce": {
    "films": [
      {
        "title": "Rabbit Proof Fence",
        "year": 2002,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0252444/"
      },
      {
        "title": "The Quiet American",
        "year": 2002,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0258068/"
      },
      {
        "title": "Clear and Present Danger",
        "year": 1994,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0109444/"
      },
      {
        "title": "Patriot Games",
        "year": 1992,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0105112/"
      },
      {
        "title": "Newsfront",
        "year": 1978,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0077986/"
      }
    ],
    "average": 7.02,
    "checked": 8
  },
  "D. J. Caruso": {
    "films": [
      {
        "title": "The Salton Sea",
        "year": 2002,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0235737/"
      },
      {
        "title": "Disturbia",
        "year": 2007,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0486822/"
      },
      {
        "title": "Eagle Eye",
        "year": 2008,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt1059786/"
      },
      {
        "title": "Taking Lives",
        "year": 2004,
        "rating": 6.2,
        "source": "https://www.imdb.com/title/tt0364045/"
      },
      {
        "title": "I Am Number Four",
        "year": 2011,
        "rating": 6.1,
        "source": "https://www.imdb.com/title/tt1464540/"
      }
    ],
    "average": 6.54,
    "checked": 5
  },
  "Kang Je-gyu": {
    "films": [
      {
        "title": "My Way",
        "year": 2011,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt1606384/"
      },
      {
        "title": "Salut d'Amour",
        "year": 2015,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt4695462/"
      },
      {
        "title": "Road to Boston",
        "year": 2023,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt11692284/"
      },
      {
        "title": "Shiri",
        "year": 1999,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0192657/"
      },
      {
        "title": "The Gingko Bed",
        "year": 1996,
        "rating": 5.5,
        "source": "https://www.imdb.com/title/tt0141122/"
      }
    ],
    "average": 6.78,
    "checked": 5
  },
  "Renny Harlin": {
    "films": [
      {
        "title": "Die Hard 2",
        "year": 1990,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0099423/"
      },
      {
        "title": "The Long Kiss Goodnight",
        "year": 1996,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0116908/"
      },
      {
        "title": "Cliffhanger",
        "year": 1993,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0106582/"
      },
      {
        "title": "Deep Blue Sea",
        "year": 1999,
        "rating": 6,
        "source": "https://www.imdb.com/title/tt0149261/"
      },
      {
        "title": "A Nightmare on Elm Street 4: The Dream Master",
        "year": 1988,
        "rating": 5.7,
        "source": "https://www.imdb.com/title/tt0095742/"
      }
    ],
    "average": 6.44,
    "checked": 5
  },
  "John Woo": {
    "films": [
      {
        "title": "The Killer",
        "year": 1989,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0097202/"
      },
      {
        "title": "Hard Boiled",
        "year": 1992,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0104684/"
      },
      {
        "title": "Bullet in the Head",
        "year": 1990,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0099426/"
      },
      {
        "title": "Red Cliff II",
        "year": 2009,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt1326972/"
      },
      {
        "title": "A Better Tomorrow",
        "year": 1986,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0092263/"
      }
    ],
    "average": 7.56,
    "checked": 8
  },
  "Kurt Wimmer": {
    "films": [
      {
        "title": "Equilibrium",
        "year": 2002,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0238380/"
      },
      {
        "title": "One Tough Bastard",
        "year": 1996,
        "rating": 5.4,
        "source": "https://www.imdb.com/title/tt0113999/"
      },
      {
        "title": "Ultraviolet",
        "year": 2006,
        "rating": 4.4,
        "source": "https://www.imdb.com/title/tt0370032/"
      },
      {
        "title": "Children of the Corn",
        "year": 2020,
        "rating": 3.8,
        "source": "https://www.imdb.com/title/tt12311866/"
      }
    ],
    "average": 5.23,
    "checked": 4
  },
  "Wolfgang Petersen": {
    "films": [
      {
        "title": "Das Boot",
        "year": 1981,
        "rating": 8.3,
        "source": "https://www.imdb.com/title/tt0082096/"
      },
      {
        "title": "The NeverEnding Story",
        "year": 1984,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0088323/"
      },
      {
        "title": "Troy",
        "year": 2004,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0332452/"
      },
      {
        "title": "In the Line of Fire",
        "year": 1993,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0107206/"
      },
      {
        "title": "Enemy Mine",
        "year": 1985,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0089092/"
      }
    ],
    "average": 7.4,
    "checked": 7
  },
  "Ridley Scott": {
    "films": [
      {
        "title": "Gladiator",
        "year": 2000,
        "rating": 8.5,
        "source": "https://www.imdb.com/title/tt0172495/"
      },
      {
        "title": "Alien",
        "year": 1979,
        "rating": 8.4,
        "source": "https://www.imdb.com/title/tt0078748/"
      },
      {
        "title": "Blade Runner",
        "year": 1982,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0083658/"
      },
      {
        "title": "The Martian",
        "year": 2015,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt3659388/"
      },
      {
        "title": "American Gangster",
        "year": 2007,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0765429/"
      }
    ],
    "average": 8.16,
    "checked": 7
  },
  "Steven Spielberg": {
    "films": [
      {
        "title": "Schindler's List",
        "year": 1993,
        "rating": 9,
        "source": "https://www.imdb.com/title/tt0108052/"
      },
      {
        "title": "Saving Private Ryan",
        "year": 1998,
        "rating": 8.6,
        "source": "https://www.imdb.com/title/tt0120815/"
      },
      {
        "title": "Raiders of the Lost Ark",
        "year": 1981,
        "rating": 8.4,
        "source": "https://www.imdb.com/title/tt0082971/"
      },
      {
        "title": "Jurassic Park",
        "year": 1993,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt0107290/"
      },
      {
        "title": "Indiana Jones and the Last Crusade",
        "year": 1989,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt0097576/"
      }
    ],
    "average": 8.48,
    "checked": 8
  },
  "Stuart Baird": {
    "films": [
      {
        "title": "U.S. Marshals",
        "year": 1998,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt0120873/"
      },
      {
        "title": "Executive Decision",
        "year": 1996,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0116253/"
      },
      {
        "title": "Star Trek Nemesis",
        "year": 2002,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt0253754/"
      }
    ],
    "average": 6.5,
    "checked": 3
  },
  "Paul Greengrass": {
    "films": [
      {
        "title": "The Bourne Ultimatum",
        "year": 2007,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0440963/"
      },
      {
        "title": "Captain Phillips",
        "year": 2013,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt1535109/"
      },
      {
        "title": "The Bourne Supremacy",
        "year": 2004,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0372183/"
      },
      {
        "title": "United 93",
        "year": 2006,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0475276/"
      },
      {
        "title": "Bloody Sunday",
        "year": 2002,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0280491/"
      }
    ],
    "average": 7.74,
    "checked": 6
  },
  "Ryoo Seung-wan": {
    "films": [
      {
        "title": "Crying Fist",
        "year": 2005,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0457007/"
      },
      {
        "title": "The Battleship Island",
        "year": 2017,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt5969696/"
      },
      {
        "title": "Escape from Mogadishu",
        "year": 2021,
        "rating": 7.0,
        "source": "https://www.imdb.com/title/tt14810692/"
      },
      {
        "title": "Veteran",
        "year": 2015,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt4768764/"
      },
      {
        "title": "The Berlin File",
        "year": 2013,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt2357377/"
      }
    ],
    "average": 6.98,
    "checked": 6
  },
  "Tony Scott": {
    "films": [
      {
        "title": "True Romance",
        "year": 1993,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0108399/"
      },
      {
        "title": "Man on Fire",
        "year": 2004,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0328107/"
      },
      {
        "title": "Crimson Tide",
        "year": 1995,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0112740/"
      },
      {
        "title": "Enemy of the State",
        "year": 1998,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0120660/"
      },
      {
        "title": "Spy Game",
        "year": 2001,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0266987/"
      }
    ],
    "average": 7.48,
    "checked": 7
  },
  "Tom Tykwer": {
    "films": [
      {
        "title": "Run Lola Run",
        "year": 1998,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0130827/"
      },
      {
        "title": "Perfume The Story of a Murderer",
        "year": 2006,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0396171/"
      },
      {
        "title": "The Princess and the Warrior",
        "year": 2000,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0203632/"
      },
      {
        "title": "Cloud Atlas",
        "year": 2012,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt1371111/"
      },
      {
        "title": "Winter Sleepers",
        "year": 1997,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0120522/"
      }
    ],
    "average": 7.38,
    "checked": 7
  },
  "Michael Mann": {
    "films": [
      {
        "title": "Heat",
        "year": 1995,
        "rating": 8.3,
        "source": "https://www.imdb.com/title/tt0113277/"
      },
      {
        "title": "The Insider",
        "year": 1999,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0140352/"
      },
      {
        "title": "The Last of the Mohicans",
        "year": 1992,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0104691/"
      },
      {
        "title": "Collateral",
        "year": 2004,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0369339/"
      },
      {
        "title": "Manhunter",
        "year": 1986,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0091474/"
      }
    ],
    "average": 7.68,
    "checked": 5
  },
  "Joe Wright": {
    "films": [
      {
        "title": "Atonement",
        "year": 2007,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0783233/"
      },
      {
        "title": "Darkest Hour",
        "year": 2017,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt4555426/"
      },
      {
        "title": "Hanna",
        "year": 2011,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0993842/"
      },
      {
        "title": "Anna Karenina",
        "year": 2012,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt1781769/"
      },
      {
        "title": "Cyrano",
        "year": 2021,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt12889404/"
      }
    ],
    "average": 6.98,
    "checked": 5
  },
  "John Frankenheimer": {
    "films": [
      {
        "title": "The Manchurian Candidate",
        "year": 1962,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0056218/"
      },
      {
        "title": "Seven Days in May",
        "year": 1964,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0058576/"
      },
      {
        "title": "The Train",
        "year": 1964,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0059825/"
      },
      {
        "title": "Birdman of Alcatraz",
        "year": 1962,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0055798/"
      },
      {
        "title": "Seconds",
        "year": 1966,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0060955/"
      }
    ],
    "average": 7.78,
    "checked": 7
  },
  "Doug Liman": {
    "films": [
      {
        "title": "Edge of Tomorrow",
        "year": 2014,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt1631867/"
      },
      {
        "title": "The Bourne Identity",
        "year": 2002,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0258463/"
      },
      {
        "title": "Swingers",
        "year": 1996,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0117802/"
      },
      {
        "title": "Go",
        "year": 1999,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0139239/"
      },
      {
        "title": "American Made",
        "year": 2017,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt3532216/"
      }
    ],
    "average": 7.46,
    "checked": 6
  },
  "F. Gary Gray": {
    "films": [
      {
        "title": "Straight Outta Compton",
        "year": 2015,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt1398426/"
      },
      {
        "title": "Law Abiding Citizen",
        "year": 2009,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt1197624/"
      },
      {
        "title": "The Negotiator",
        "year": 1998,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0120768/"
      },
      {
        "title": "Friday",
        "year": 1995,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0113118/"
      },
      {
        "title": "The Italian Job",
        "year": 2003,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0317740/"
      }
    ],
    "average": 7.34,
    "checked": 6
  },
  "Andrew Davis": {
    "films": [
      {
        "title": "The Fugitive",
        "year": 1993,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0106977/"
      },
      {
        "title": "Holes",
        "year": 2003,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0311289/"
      },
      {
        "title": "A Perfect Murder",
        "year": 1998,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt0120787/"
      },
      {
        "title": "Under Siege",
        "year": 1992,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0105690/"
      },
      {
        "title": "The Package",
        "year": 1989,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt0098051/"
      }
    ],
    "average": 6.88,
    "checked": 6
  },
  "Stephen Gaghan": {
    "films": [
      {
        "title": "Syriana",
        "year": 2005,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0365737/"
      },
      {
        "title": "Gold",
        "year": 2016,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt1800302/"
      },
      {
        "title": "Dolittle",
        "year": 2020,
        "rating": 5.6,
        "source": "https://www.imdb.com/title/tt6679148/"
      },
      {
        "title": "Abandon",
        "year": 2002,
        "rating": 4.8,
        "source": "https://www.imdb.com/title/tt0267248/"
      }
    ],
    "average": 5.98,
    "checked": 4
  },
  "David Mamet": {
    "films": [
      {
        "title": "The Winslow Boy",
        "year": 1999,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0155388/"
      },
      {
        "title": "House of Games",
        "year": 1987,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0093223/"
      },
      {
        "title": "The Spanish Prisoner",
        "year": 1997,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0120176/"
      },
      {
        "title": "Homicide",
        "year": 1991,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0102048/"
      },
      {
        "title": "State and Main",
        "year": 2000,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0120202/"
      }
    ],
    "average": 7.04,
    "checked": 7
  },
  "Fred Zinnemann": {
    "films": [
      {
        "title": "High Noon",
        "year": 1952,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0044706/"
      },
      {
        "title": "The Day of the Jackal",
        "year": 1973,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0069947/"
      },
      {
        "title": "The Search",
        "year": 1948,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0040765/"
      },
      {
        "title": "A Man for All Seasons",
        "year": 1966,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0060665/"
      },
      {
        "title": "From Here to Eternity",
        "year": 1953,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0045793/"
      }
    ],
    "average": 7.76,
    "checked": 7
  },
  "Jonathan Demme": {
    "films": [
      {
        "title": "The Silence of the Lambs",
        "year": 1991,
        "rating": 8.6,
        "source": "https://www.imdb.com/title/tt0102926/"
      },
      {
        "title": "Philadelphia",
        "year": 1993,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0107818/"
      },
      {
        "title": "Something Wild",
        "year": 1986,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0091983/"
      },
      {
        "title": "Melvin and Howard",
        "year": 1980,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0081150/"
      },
      {
        "title": "The Manchurian Candidate",
        "year": 2004,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt0368008/"
      }
    ],
    "average": 7.32,
    "checked": 7
  },
  "Alan J. Pakula": {
    "films": [
      {
        "title": "All the President's Men",
        "year": 1976,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0074119/"
      },
      {
        "title": "Sophie's Choice",
        "year": 1982,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0084707/"
      },
      {
        "title": "The Parallax View",
        "year": 1974,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0071970/"
      },
      {
        "title": "Klute",
        "year": 1971,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0067309/"
      },
      {
        "title": "Presumed Innocent",
        "year": 1990,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0100404/"
      }
    ],
    "average": 7.3,
    "checked": 6
  },
  "Roger Donaldson": {
    "films": [
      {
        "title": "The World's Fastest Indian",
        "year": 2005,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0412080/"
      },
      {
        "title": "Thirteen Days",
        "year": 2000,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0146309/"
      },
      {
        "title": "The Bank Job",
        "year": 2008,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0200465/"
      },
      {
        "title": "No Way Out",
        "year": 1987,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0093640/"
      },
      {
        "title": "The Bounty",
        "year": 1984,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0086993/"
      }
    ],
    "average": 7.28,
    "checked": 7
  },
  "Sydney Pollack": {
    "films": [
      {
        "title": "They Shoot Horses Don't They",
        "year": 1969,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0065088/"
      },
      {
        "title": "Jeremiah Johnson",
        "year": 1972,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0068762/"
      },
      {
        "title": "Three Days of the Condor",
        "year": 1975,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0073802/"
      },
      {
        "title": "Tootsie",
        "year": 1982,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0084805/"
      },
      {
        "title": "Out of Africa",
        "year": 1985,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0089755/"
      }
    ],
    "average": 7.48,
    "checked": 8
  },
  "Lee Jeong-beom": {
    "films": [
      {
        "title": "The Man from Nowhere",
        "year": 2010,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt1527788/"
      },
      {
        "title": "Cruel Winter Blues",
        "year": 2006,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0969367/"
      },
      {
        "title": "No Tears for the Dead",
        "year": 2014,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt3697566/"
      },
      {
        "title": "Jo Pil-ho The Dawning Rage",
        "year": 2019,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt7738048/"
      }
    ],
    "average": 6.95,
    "checked": 4
  },
  "Kim Jee-woon": {
    "films": [
      {
        "title": "I Saw the Devil",
        "year": 2010,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt1588170/"
      },
      {
        "title": "A Bittersweet Life",
        "year": 2005,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0456912/"
      },
      {
        "title": "The Good the Bad the Weird",
        "year": 2008,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0901487/"
      },
      {
        "title": "A Tale of Two Sisters",
        "year": 2003,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0365376/"
      },
      {
        "title": "The Age of Shadows",
        "year": 2016,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt4914580/"
      }
    ],
    "average": 7.32,
    "checked": 7
  },
  "Sam Mendes": {
    "films": [
      {
        "title": "American Beauty",
        "year": 1999,
        "rating": 8.3,
        "source": "https://www.imdb.com/title/tt0169547/"
      },
      {
        "title": "1917",
        "year": 2019,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt8579674/"
      },
      {
        "title": "Skyfall",
        "year": 2012,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt1074638/"
      },
      {
        "title": "Road to Perdition",
        "year": 2002,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0257044/"
      },
      {
        "title": "Revolutionary Road",
        "year": 2008,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0959337/"
      }
    ],
    "average": 7.84,
    "checked": 6
  },
  "Jim Jarmusch": {
    "films": [
      {
        "title": "Down by Law",
        "year": 1986,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0090967/"
      },
      {
        "title": "Night on Earth",
        "year": 1991,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0102536/"
      },
      {
        "title": "Ghost Dog: The Way of the Samurai",
        "year": 1999,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0165798/"
      },
      {
        "title": "Dead Man",
        "year": 1995,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0112817/"
      },
      {
        "title": "Mystery Train",
        "year": 1989,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0097940/"
      }
    ],
    "average": 7.54,
    "checked": 7
  },
  "Nicolas Winding Refn": {
    "films": [
      {
        "title": "Drive",
        "year": 2011,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0780504/"
      },
      {
        "title": "Pusher",
        "year": 1996,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0117407/"
      },
      {
        "title": "Pusher II",
        "year": 2004,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0396184/"
      },
      {
        "title": "Pusher III",
        "year": 2005,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0425379/"
      },
      {
        "title": "Bronson",
        "year": 2008,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt1172570/"
      }
    ],
    "average": 7.34,
    "checked": 7
  },
  "Jean-Pierre Melville": {
    "films": [
      {
        "title": "Army of Shadows",
        "year": 1969,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0064040/"
      },
      {
        "title": "Le Samouraï",
        "year": 1967,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0062229/"
      },
      {
        "title": "Le Deuxième Souffle",
        "year": 1966,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0060305/"
      },
      {
        "title": "Le Cercle Rouge",
        "year": 1970,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0065531/"
      },
      {
        "title": "Le Doulos",
        "year": 1962,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0054821/"
      }
    ],
    "average": 7.92,
    "checked": 7
  },
  "Tomas Alfredson": {
    "films": [
      {
        "title": "Let the Right One In",
        "year": 2008,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt1139797/"
      },
      {
        "title": "Four Shades of Brown",
        "year": 2004,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0342636/"
      },
      {
        "title": "Tinker Tailor Soldier Spy",
        "year": 2011,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt1340800/"
      },
      {
        "title": "Bert The Last Virgin",
        "year": 1995,
        "rating": 5.9,
        "source": "https://www.imdb.com/title/tt0112480/"
      },
      {
        "title": "The Snowman",
        "year": 2017,
        "rating": 5.2,
        "source": "https://www.imdb.com/title/tt1758810/"
      }
    ],
    "average": 6.62,
    "checked": 5
  },
  "Kevin Macdonald": {
    "films": [
      {
        "title": "The Last King of Scotland",
        "year": 2006,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0455590/"
      },
      {
        "title": "The Mauritanian",
        "year": 2021,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt4761112/"
      },
      {
        "title": "State of Play",
        "year": 2009,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0473705/"
      },
      {
        "title": "How I Live Now",
        "year": 2013,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt1894476/"
      },
      {
        "title": "Black Sea",
        "year": 2014,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt2261331/"
      }
    ],
    "average": 7,
    "checked": 6
  },
  "Roman Polanski": {
    "films": [
      {
        "title": "The Pianist",
        "year": 2002,
        "rating": 8.5,
        "source": "https://www.imdb.com/title/tt0253474/"
      },
      {
        "title": "Chinatown",
        "year": 1974,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0071315/"
      },
      {
        "title": "Rosemary's Baby",
        "year": 1968,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0063522/"
      },
      {
        "title": "The Tenant",
        "year": 1976,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0074811/"
      },
      {
        "title": "Repulsion",
        "year": 1965,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0059646/"
      }
    ],
    "average": 7.92,
    "checked": 9
  },
  "Francis Ford Coppola": {
    "films": [
      {
        "title": "The Godfather",
        "year": 1972,
        "rating": 9.2,
        "source": "https://www.imdb.com/title/tt0068646/"
      },
      {
        "title": "The Godfather Part II",
        "year": 1974,
        "rating": 9,
        "source": "https://www.imdb.com/title/tt0071562/"
      },
      {
        "title": "Apocalypse Now",
        "year": 1979,
        "rating": 8.4,
        "source": "https://www.imdb.com/title/tt0078788/"
      },
      {
        "title": "The Conversation",
        "year": 1974,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0071360/"
      },
      {
        "title": "The Godfather Part III",
        "year": 1990,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0099674/"
      }
    ],
    "average": 8.36,
    "checked": 7
  },
  "Alfred Hitchcock": {
    "films": [
      {
        "title": "North by Northwest",
        "year": 1959,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt0053125/"
      },
      {
        "title": "Notorious",
        "year": 1946,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0038787/"
      },
      {
        "title": "The 39 Steps",
        "year": 1935,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0026029/"
      }
    ],
    "average": 7.9,
    "checked": 3,
    "archiveOnly": true
  },
  "Carol Reed": {
    "films": [
      {
        "title": "The Third Man",
        "year": 1949,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0041959/"
      }
    ],
    "average": 8.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Sidney Lumet": {
    "films": [
      {
        "title": "Fail Safe",
        "year": 1964,
        "rating": 8.0,
        "source": "https://www.imdb.com/title/tt0058083/"
      }
    ],
    "average": 8.0,
    "checked": 1,
    "archiveOnly": true
  },
  "Stanley Kubrick": {
    "films": [
      {
        "title": "Dr. Strangelove",
        "year": 1964,
        "rating": 8.3,
        "source": "https://www.imdb.com/title/tt0057012/"
      }
    ],
    "average": 8.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Martin Ritt": {
    "films": [
      {
        "title": "The Spy Who Came in from the Cold",
        "year": 1965,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0059749/"
      }
    ],
    "average": 7.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Sidney J. Furie": {
    "films": [
      {
        "title": "The Ipcress File",
        "year": 1965,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0059319/"
      }
    ],
    "average": 7.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Ben Affleck": {
    "films": [
      {
        "title": "Argo",
        "year": 2012,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt1024648/"
      }
    ],
    "average": 7.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Roland Emmerich": {
    "films": [
      {
        "title": "White House Down",
        "year": 2013,
        "rating": 6.3,
        "source": "https://www.imdb.com/title/tt2334879/"
      }
    ],
    "average": 6.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Anthony Russo, Joe Russo": {
    "films": [
      {
        "title": "Captain America: The Winter Soldier",
        "year": 2014,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt1843866/"
      },
      {
        "title": "The Gray Man",
        "year": 2022,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt1649418/"
      }
    ],
    "average": 7.1,
    "checked": 2,
    "archiveOnly": true
  },
  "Gareth Evans": {
    "films": [
      {
        "title": "The Raid 2",
        "year": 2014,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt2265171/"
      }
    ],
    "average": 7.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Chad Stahelski": {
    "films": [
      {
        "title": "John Wick: Chapter 4",
        "year": 2023,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt10366206/"
      },
      {
        "title": "John Wick",
        "year": 2014,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt2911666/"
      }
    ],
    "average": 7.55,
    "checked": 2,
    "archiveOnly": true
  },
  "Denis Villeneuve": {
    "films": [
      {
        "title": "Sicario",
        "year": 2015,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt3397884/"
      }
    ],
    "average": 7.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Christopher McQuarrie": {
    "films": [
      {
        "title": "Mission: Impossible – Fallout",
        "year": 2018,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt4912910/"
      },
      {
        "title": "Mission: Impossible – Dead Reckoning Part One",
        "year": 2023,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt9603212/"
      },
      {
        "title": "Mission: Impossible – Rogue Nation",
        "year": 2015,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt2381249/"
      },
      {
        "title": "Mission: Impossible – The Final Reckoning",
        "year": 2025,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt9603208/"
      }
    ],
    "average": 7.45,
    "checked": 4,
    "archiveOnly": true
  },
  "Gavin Hood": {
    "films": [
      {
        "title": "Eye in the Sky",
        "year": 2015,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt2057392/"
      },
      {
        "title": "Official Secrets",
        "year": 2019,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt5431890/"
      }
    ],
    "average": 7.3,
    "checked": 2,
    "archiveOnly": true
  },
  "Babak Najafi": {
    "films": [
      {
        "title": "London Has Fallen",
        "year": 2016,
        "rating": 5.9,
        "source": "https://www.imdb.com/title/tt3300542/"
      }
    ],
    "average": 5.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Gavin O'Connor": {
    "films": [
      {
        "title": "The Accountant",
        "year": 2016,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt2140479/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Oliver Stone": {
    "films": [
      {
        "title": "Snowden",
        "year": 2016,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt3774114/"
      }
    ],
    "average": 7.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Stefano Sollima": {
    "films": [
      {
        "title": "Sicario: Day of the Soldado",
        "year": 2018,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt5052474/"
      }
    ],
    "average": 7.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Ric Roman Waugh": {
    "films": [
      {
        "title": "Angel Has Fallen",
        "year": 2019,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt6189022/"
      },
      {
        "title": "Shelter",
        "year": 2026,
        "rating": 6.2,
        "source": "https://www.imdb.com/title/tt32357218/"
      }
    ],
    "average": 6.3,
    "checked": 2,
    "archiveOnly": true
  },
  "Scott Z. Burns": {
    "films": [
      {
        "title": "The Report",
        "year": 2019,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt8236336/"
      }
    ],
    "average": 7.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Christopher Nolan": {
    "films": [
      {
        "title": "Tenet",
        "year": 2020,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt6723592/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Dominic Cooke": {
    "films": [
      {
        "title": "The Courier",
        "year": 2020,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt8368512/"
      }
    ],
    "average": 7.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Cary Joji Fukunaga": {
    "films": [
      {
        "title": "No Time to Die",
        "year": 2021,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt2382320/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "David Fincher": {
    "films": [
      {
        "title": "The Killer",
        "year": 2023,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt1136617/"
      }
    ],
    "average": 6.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Alex Garland": {
    "films": [
      {
        "title": "Civil War",
        "year": 2024,
        "rating": 7.0,
        "source": "https://www.imdb.com/title/tt17279496/"
      }
    ],
    "average": 7.0,
    "checked": 1,
    "archiveOnly": true
  },
  "Jeremy Saulnier": {
    "films": [
      {
        "title": "Rebel Ridge",
        "year": 2024,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt11301886/"
      }
    ],
    "average": 6.8,
    "checked": 1,
    "archiveOnly": true
  },
  "Steven Soderbergh": {
    "films": [
      {
        "title": "Black Bag",
        "year": 2025,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt30988739/"
      }
    ],
    "average": 6.7,
    "checked": 1,
    "archiveOnly": true
  },
  "James Hawes": {
    "films": [
      {
        "title": "The Amateur",
        "year": 2025,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0899043/"
      }
    ],
    "average": 6.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Kathryn Bigelow": {
    "films": [
      {
        "title": "A House of Dynamite",
        "year": 2025,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt32376165/"
      }
    ],
    "average": 6.4,
    "checked": 1,
    "archiveOnly": true
  }
};
