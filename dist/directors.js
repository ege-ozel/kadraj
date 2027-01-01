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
        "rating": 8,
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
        "rating": 7,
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
        "rating": 7,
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
        "title": "The Lady Vanishes",
        "year": 1938,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0030341/"
      },
      {
        "title": "The 39 Steps",
        "year": 1935,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0026029/"
      },
      {
        "title": "Foreign Correspondent",
        "year": 1940,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0032484/"
      }
    ],
    "average": 7.76,
    "checked": 8,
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
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0058083/"
      },
      {
        "title": "Dog Day Afternoon",
        "year": 1975,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0072890/"
      },
      {
        "title": "Serpico",
        "year": 1973,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0070666/"
      }
    ],
    "average": 7.9,
    "checked": 3,
    "archiveOnly": true
  },
  "Stanley Kubrick": {
    "films": [
      {
        "title": "Dr. Strangelove",
        "year": 1964,
        "rating": 8.3,
        "source": "https://www.imdb.com/title/tt0057012/"
      },
      {
        "title": "Full Metal Jacket",
        "year": 1987,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt0093058/"
      },
      {
        "title": "The Killing",
        "year": 1956,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0049406/"
      }
    ],
    "average": 8.13,
    "checked": 3,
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
      },
      {
        "title": "The Town",
        "year": 2010,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0840361/"
      }
    ],
    "average": 7.6,
    "checked": 2,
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
      },
      {
        "title": "The Raid: Redemption",
        "year": 2011,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt1899353/"
      }
    ],
    "average": 7.75,
    "checked": 2,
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
      },
      {
        "title": "John Wick: Chapter 2",
        "year": 2017,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt4425200/"
      },
      {
        "title": "John Wick: Chapter 3 – Parabellum",
        "year": 2019,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt6146586/"
      }
    ],
    "average": 7.48,
    "checked": 4,
    "archiveOnly": true
  },
  "Denis Villeneuve": {
    "films": [
      {
        "title": "Prisoners",
        "year": 2013,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt1392214/"
      },
      {
        "title": "Sicario",
        "year": 2015,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt3397884/"
      }
    ],
    "average": 7.95,
    "checked": 2,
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
      },
      {
        "title": "Jack Reacher",
        "year": 2012,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0790724/"
      }
    ],
    "average": 7.36,
    "checked": 6,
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
      },
      {
        "title": "The Accountant 2",
        "year": 2025,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt7068946/"
      }
    ],
    "average": 6.95,
    "checked": 2,
    "archiveOnly": true
  },
  "Oliver Stone": {
    "films": [
      {
        "title": "Platoon",
        "year": 1986,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0091763/"
      },
      {
        "title": "JFK",
        "year": 1991,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0102138/"
      },
      {
        "title": "Snowden",
        "year": 2016,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt3774114/"
      }
    ],
    "average": 7.73,
    "checked": 3,
    "archiveOnly": true
  },
  "Stefano Sollima": {
    "films": [
      {
        "title": "Suburra",
        "year": 2015,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt4025514/"
      },
      {
        "title": "Sicario: Day of the Soldado",
        "year": 2018,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt5052474/"
      }
    ],
    "average": 7.25,
    "checked": 2,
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
      },
      {
        "title": "Kandahar",
        "year": 2023,
        "rating": 6.1,
        "source": "https://www.imdb.com/title/tt5761544/"
      }
    ],
    "average": 6.23,
    "checked": 3,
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
        "title": "Dunkirk",
        "year": 2017,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt5013056/"
      },
      {
        "title": "Tenet",
        "year": 2020,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt6723592/"
      }
    ],
    "average": 7.55,
    "checked": 2,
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
        "title": "Se7en",
        "year": 1995,
        "rating": 8.6,
        "source": "https://www.imdb.com/title/tt0114369/"
      },
      {
        "title": "The Game",
        "year": 1997,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0119174/"
      },
      {
        "title": "Zodiac",
        "year": 2007,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0443706/"
      },
      {
        "title": "Panic Room",
        "year": 2002,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0258000/"
      },
      {
        "title": "The Killer",
        "year": 2023,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt1136617/"
      }
    ],
    "average": 7.52,
    "checked": 5,
    "archiveOnly": true
  },
  "Alex Garland": {
    "films": [
      {
        "title": "Civil War",
        "year": 2024,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt17279496/"
      }
    ],
    "average": 7,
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
      },
      {
        "title": "Haywire",
        "year": 2011,
        "rating": 5.8,
        "source": "https://www.imdb.com/title/tt1506999/"
      }
    ],
    "average": 6.25,
    "checked": 2,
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
        "title": "The Hurt Locker",
        "year": 2008,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0887912/"
      },
      {
        "title": "Zero Dark Thirty",
        "year": 2012,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt1790885/"
      },
      {
        "title": "Point Break",
        "year": 1991,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0102685/"
      },
      {
        "title": "K-19: The Widowmaker",
        "year": 2002,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0267626/"
      },
      {
        "title": "A House of Dynamite",
        "year": 2025,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt32376165/"
      }
    ],
    "average": 7.06,
    "checked": 5,
    "archiveOnly": true
  },
  "Sam Hargrave": {
    "films": [
      {
        "title": "Extraction 2",
        "year": 2023,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt12263384/"
      },
      {
        "title": "Extraction",
        "year": 2020,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt8936646/"
      }
    ],
    "average": 6.9,
    "checked": 2,
    "archiveOnly": true
  },
  "Pierre Morel": {
    "films": [
      {
        "title": "Taken",
        "year": 2008,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0936501/"
      }
    ],
    "average": 7.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Olivier Megaton": {
    "films": [
      {
        "title": "Taken 2",
        "year": 2012,
        "rating": 6.2,
        "source": "https://www.imdb.com/title/tt1397280/"
      },
      {
        "title": "Transporter 3",
        "year": 2008,
        "rating": 6.1,
        "source": "https://www.imdb.com/title/tt1129442/"
      },
      {
        "title": "Taken 3",
        "year": 2014,
        "rating": 6,
        "source": "https://www.imdb.com/title/tt2446042/"
      }
    ],
    "average": 6.1,
    "checked": 3,
    "archiveOnly": true
  },
  "Brian De Palma": {
    "films": [
      {
        "title": "Scarface",
        "year": 1983,
        "rating": 8.3,
        "source": "https://www.imdb.com/title/tt0086250/"
      },
      {
        "title": "Carlito's Way",
        "year": 1993,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0106519/"
      },
      {
        "title": "Mission: Impossible",
        "year": 1996,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0117060/"
      }
    ],
    "average": 7.8,
    "checked": 3,
    "archiveOnly": true
  },
  "J. J. Abrams": {
    "films": [
      {
        "title": "Mission: Impossible III",
        "year": 2006,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0317919/"
      }
    ],
    "average": 6.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Tony Gilroy": {
    "films": [
      {
        "title": "Michael Clayton",
        "year": 2007,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0465538/"
      },
      {
        "title": "The Bourne Legacy",
        "year": 2012,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt1194173/"
      }
    ],
    "average": 6.9,
    "checked": 2,
    "archiveOnly": true
  },
  "Michael Caton-Jones": {
    "films": [
      {
        "title": "The Jackal",
        "year": 1997,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt0119395/"
      }
    ],
    "average": 6.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Terence Young": {
    "films": [
      {
        "title": "From Russia with Love",
        "year": 1963,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0057076/"
      },
      {
        "title": "Dr. No",
        "year": 1962,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0055928/"
      },
      {
        "title": "Thunderball",
        "year": 1965,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0059800/"
      }
    ],
    "average": 7.13,
    "checked": 3,
    "archiveOnly": true
  },
  "Guy Hamilton": {
    "films": [
      {
        "title": "Goldfinger",
        "year": 1964,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0058150/"
      },
      {
        "title": "Live and Let Die",
        "year": 1973,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0070328/"
      },
      {
        "title": "The Man with the Golden Gun",
        "year": 1974,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0071807/"
      },
      {
        "title": "Diamonds Are Forever",
        "year": 1971,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0066995/"
      },
      {
        "title": "Force 10 from Navarone",
        "year": 1978,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt0077572/"
      }
    ],
    "average": 6.78,
    "checked": 5,
    "archiveOnly": true
  },
  "Lewis Gilbert": {
    "films": [
      {
        "title": "The Spy Who Loved Me",
        "year": 1977,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0076752/"
      },
      {
        "title": "You Only Live Twice",
        "year": 1967,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0062512/"
      }
    ],
    "average": 6.9,
    "checked": 2,
    "archiveOnly": true
  },
  "Peter R. Hunt": {
    "films": [
      {
        "title": "On Her Majesty's Secret Service",
        "year": 1969,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0064757/"
      }
    ],
    "average": 6.7,
    "checked": 1,
    "archiveOnly": true
  },
  "John Glen": {
    "films": [
      {
        "title": "For Your Eyes Only",
        "year": 1981,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0082398/"
      },
      {
        "title": "The Living Daylights",
        "year": 1987,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0093428/"
      },
      {
        "title": "Licence to Kill",
        "year": 1989,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0097742/"
      },
      {
        "title": "Octopussy",
        "year": 1983,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0086034/"
      },
      {
        "title": "A View to a Kill",
        "year": 1985,
        "rating": 6.3,
        "source": "https://www.imdb.com/title/tt0090264/"
      }
    ],
    "average": 6.58,
    "checked": 5,
    "archiveOnly": true
  },
  "Michael Apted": {
    "films": [
      {
        "title": "The World Is Not Enough",
        "year": 1999,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt0143145/"
      }
    ],
    "average": 6.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Lee Tamahori": {
    "films": [
      {
        "title": "Die Another Day",
        "year": 2002,
        "rating": 6.1,
        "source": "https://www.imdb.com/title/tt0246460/"
      }
    ],
    "average": 6.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Marc Forster": {
    "films": [
      {
        "title": "Quantum of Solace",
        "year": 2008,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0830515/"
      }
    ],
    "average": 6.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Irvin Kershner": {
    "films": [
      {
        "title": "Never Say Never Again",
        "year": 1983,
        "rating": 6.1,
        "source": "https://www.imdb.com/title/tt0086006/"
      }
    ],
    "average": 6.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Jan de Bont": {
    "films": [
      {
        "title": "Speed",
        "year": 1994,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0111257/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Louis Leterrier, Corey Yuen": {
    "films": [
      {
        "title": "The Transporter",
        "year": 2002,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0293662/"
      }
    ],
    "average": 6.8,
    "checked": 1,
    "archiveOnly": true
  },
  "Louis Leterrier": {
    "films": [
      {
        "title": "Transporter 2",
        "year": 2005,
        "rating": 6.3,
        "source": "https://www.imdb.com/title/tt0388482/"
      }
    ],
    "average": 6.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Peter Collinson": {
    "films": [
      {
        "title": "The Italian Job",
        "year": 1969,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0064505/"
      }
    ],
    "average": 7.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Fernando Meirelles": {
    "films": [
      {
        "title": "The Constant Gardener",
        "year": 2005,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0387131/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Rod Lurie": {
    "films": [
      {
        "title": "The Last Castle",
        "year": 2001,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0272020/"
      },
      {
        "title": "The Contender",
        "year": 2000,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0208874/"
      },
      {
        "title": "The Outpost",
        "year": 2019,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt3833480/"
      }
    ],
    "average": 6.93,
    "checked": 3,
    "archiveOnly": true
  },
  "Robert De Niro": {
    "films": [
      {
        "title": "The Good Shepherd",
        "year": 2006,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0343737/"
      }
    ],
    "average": 6.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Florian Henckel von Donnersmarck": {
    "films": [
      {
        "title": "The Lives of Others",
        "year": 2006,
        "rating": 8.4,
        "source": "https://www.imdb.com/title/tt0405094/"
      }
    ],
    "average": 8.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Anton Corbijn": {
    "films": [
      {
        "title": "A Most Wanted Man",
        "year": 2014,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt1972571/"
      },
      {
        "title": "The American",
        "year": 2010,
        "rating": 6.3,
        "source": "https://www.imdb.com/title/tt1440728/"
      }
    ],
    "average": 6.5,
    "checked": 2,
    "archiveOnly": true
  },
  "John Madden": {
    "films": [
      {
        "title": "The Debt",
        "year": 2010,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt1226753/"
      },
      {
        "title": "Operation Mincemeat",
        "year": 2021,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt1879016/"
      }
    ],
    "average": 6.7,
    "checked": 2,
    "archiveOnly": true
  },
  "John Boorman": {
    "films": [
      {
        "title": "The Tailor of Panama",
        "year": 2001,
        "rating": 6.1,
        "source": "https://www.imdb.com/title/tt0236784/"
      }
    ],
    "average": 6.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Fred Schepisi": {
    "films": [
      {
        "title": "The Russia House",
        "year": 1990,
        "rating": 6.1,
        "source": "https://www.imdb.com/title/tt0100530/"
      }
    ],
    "average": 6.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Michael Brandt": {
    "films": [
      {
        "title": "The Double",
        "year": 2011,
        "rating": 5.9,
        "source": "https://www.imdb.com/title/tt1646980/"
      }
    ],
    "average": 5.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Jeffrey Nachmanoff": {
    "films": [
      {
        "title": "Traitor",
        "year": 2008,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0988047/"
      }
    ],
    "average": 6.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Billy Ray": {
    "films": [
      {
        "title": "Breach",
        "year": 2007,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0401997/"
      }
    ],
    "average": 7,
    "checked": 1,
    "archiveOnly": true
  },
  "Christian Duguay": {
    "films": [
      {
        "title": "The Assignment",
        "year": 1997,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0118647/"
      }
    ],
    "average": 6.8,
    "checked": 1,
    "archiveOnly": true
  },
  "John Schlesinger": {
    "films": [
      {
        "title": "Marathon Man",
        "year": 1976,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0074860/"
      },
      {
        "title": "The Falcon and the Snowman",
        "year": 1985,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0087231/"
      }
    ],
    "average": 7.1,
    "checked": 2,
    "archiveOnly": true
  },
  "Sam Peckinpah": {
    "films": [
      {
        "title": "The Getaway",
        "year": 1972,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0068638/"
      },
      {
        "title": "The Osterman Weekend",
        "year": 1983,
        "rating": 5.8,
        "source": "https://www.imdb.com/title/tt0086058/"
      }
    ],
    "average": 6.55,
    "checked": 2,
    "archiveOnly": true
  },
  "Franklin J. Schaffner": {
    "films": [
      {
        "title": "The Boys from Brazil",
        "year": 1978,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0077269/"
      }
    ],
    "average": 7,
    "checked": 1,
    "archiveOnly": true
  },
  "James Bridges": {
    "films": [
      {
        "title": "The China Syndrome",
        "year": 1979,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0078966/"
      }
    ],
    "average": 7.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Costa-Gavras": {
    "films": [
      {
        "title": "Z",
        "year": 1969,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0065234/"
      },
      {
        "title": "Missing",
        "year": 1982,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0084335/"
      }
    ],
    "average": 7.9,
    "checked": 2,
    "archiveOnly": true
  },
  "Gillo Pontecorvo": {
    "films": [
      {
        "title": "The Battle of Algiers",
        "year": 1966,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0058946/"
      }
    ],
    "average": 8.1,
    "checked": 1,
    "archiveOnly": true
  },
  "John Mackenzie": {
    "films": [
      {
        "title": "The Fourth Protocol",
        "year": 1987,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0093044/"
      }
    ],
    "average": 6.5,
    "checked": 1,
    "archiveOnly": true
  },
  "George Roy Hill": {
    "films": [
      {
        "title": "The Little Drummer Girl",
        "year": 1984,
        "rating": 6.1,
        "source": "https://www.imdb.com/title/tt0087629/"
      }
    ],
    "average": 6.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Yoon Jong-bin": {
    "films": [
      {
        "title": "The Spy Gone North",
        "year": 2018,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt8290698/"
      }
    ],
    "average": 7.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Woo Min-ho": {
    "films": [
      {
        "title": "The Man Standing Next",
        "year": 2020,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt11358398/"
      }
    ],
    "average": 7,
    "checked": 1,
    "archiveOnly": true
  },
  "Lee Jung-jae": {
    "films": [
      {
        "title": "Hunt",
        "year": 2022,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt6931658/"
      }
    ],
    "average": 6.7,
    "checked": 1,
    "archiveOnly": true
  },
  "J. C. Chandor": {
    "films": [
      {
        "title": "A Most Violent Year",
        "year": 2014,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt2937898/"
      }
    ],
    "average": 6.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Henri Verneuil": {
    "films": [
      {
        "title": "Mille milliards de dollars",
        "year": 1982,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0082749/"
      }
    ],
    "average": 7,
    "checked": 1,
    "archiveOnly": true
  },
  "George Clooney": {
    "films": [
      {
        "title": "The Ides of March",
        "year": 2011,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt1124035/"
      }
    ],
    "average": 7.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Larysa Kondracki": {
    "films": [
      {
        "title": "The Whistleblower",
        "year": 2010,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0896872/"
      }
    ],
    "average": 7.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Clark Johnson": {
    "films": [
      {
        "title": "The Sentinel",
        "year": 2006,
        "rating": 6.1,
        "source": "https://www.imdb.com/title/tt0443632/"
      }
    ],
    "average": 6.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Peter Berg": {
    "films": [
      {
        "title": "Lone Survivor",
        "year": 2013,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt1091191/"
      },
      {
        "title": "The Kingdom",
        "year": 2007,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0431197/"
      }
    ],
    "average": 7.2,
    "checked": 2,
    "archiveOnly": true
  },
  "Clint Eastwood": {
    "films": [
      {
        "title": "American Sniper",
        "year": 2014,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt2179136/"
      },
      {
        "title": "Absolute Power",
        "year": 1997,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0118548/"
      }
    ],
    "average": 7,
    "checked": 2,
    "archiveOnly": true
  },
  "Nicolai Fuglsig": {
    "films": [
      {
        "title": "12 Strong",
        "year": 2018,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt1413492/"
      }
    ],
    "average": 6.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Mike McCoy, Scott Waugh": {
    "films": [
      {
        "title": "Act of Valor",
        "year": 2012,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt1591479/"
      }
    ],
    "average": 6.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Guy Ritchie": {
    "films": [
      {
        "title": "Snatch",
        "year": 2000,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt0208092/"
      },
      {
        "title": "Lock, Stock and Two Smoking Barrels",
        "year": 1998,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0120735/"
      },
      {
        "title": "The Gentlemen",
        "year": 2019,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt8367814/"
      },
      {
        "title": "Guy Ritchie's The Covenant",
        "year": 2023,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt4873118/"
      },
      {
        "title": "RocknRolla",
        "year": 2008,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt1032755/"
      }
    ],
    "average": 7.76,
    "checked": 8,
    "archiveOnly": true
  },
  "John Dahl": {
    "films": [
      {
        "title": "The Great Raid",
        "year": 2005,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt0326905/"
      }
    ],
    "average": 6.6,
    "checked": 1,
    "archiveOnly": true
  },
  "John Moore": {
    "films": [
      {
        "title": "Behind Enemy Lines",
        "year": 2001,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt0159273/"
      }
    ],
    "average": 6.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Richie Smyth": {
    "films": [
      {
        "title": "The Siege of Jadotville",
        "year": 2016,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt3922798/"
      }
    ],
    "average": 7.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Brian G. Hutton": {
    "films": [
      {
        "title": "Where Eagles Dare",
        "year": 1968,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0065207/"
      },
      {
        "title": "Kelly's Heroes",
        "year": 1970,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0065938/"
      }
    ],
    "average": 7.6,
    "checked": 2,
    "archiveOnly": true
  },
  "J. Lee Thompson": {
    "films": [
      {
        "title": "The Guns of Navarone",
        "year": 1961,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0054953/"
      }
    ],
    "average": 7.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Robert Aldrich": {
    "films": [
      {
        "title": "The Dirty Dozen",
        "year": 1967,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0061578/"
      }
    ],
    "average": 7.7,
    "checked": 1,
    "archiveOnly": true
  },
  "David Lean": {
    "films": [
      {
        "title": "The Bridge on the River Kwai",
        "year": 1957,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0050212/"
      }
    ],
    "average": 8.1,
    "checked": 1,
    "archiveOnly": true
  },
  "John Sturges": {
    "films": [
      {
        "title": "The Great Escape",
        "year": 1963,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt0057115/"
      },
      {
        "title": "The Eagle Has Landed",
        "year": 1976,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0074452/"
      }
    ],
    "average": 7.55,
    "checked": 2,
    "archiveOnly": true
  },
  "Andrew V. McLaglen": {
    "films": [
      {
        "title": "The Wild Geese",
        "year": 1978,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0078492/"
      }
    ],
    "average": 6.8,
    "checked": 1,
    "archiveOnly": true
  },
  "John Irvin": {
    "films": [
      {
        "title": "The Dogs of War",
        "year": 1980,
        "rating": 6.3,
        "source": "https://www.imdb.com/title/tt0080641/"
      }
    ],
    "average": 6.3,
    "checked": 1,
    "archiveOnly": true
  },
  "David O. Russell": {
    "films": [
      {
        "title": "Three Kings",
        "year": 1999,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0120188/"
      }
    ],
    "average": 7.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Jean-Jacques Annaud": {
    "films": [
      {
        "title": "Enemy at the Gates",
        "year": 2001,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0215750/"
      }
    ],
    "average": 7.5,
    "checked": 1,
    "archiveOnly": true
  },
  "David Ayer": {
    "films": [
      {
        "title": "End of Watch",
        "year": 2012,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt1855199/"
      },
      {
        "title": "Fury",
        "year": 2014,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt2713180/"
      },
      {
        "title": "Street Kings",
        "year": 2008,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0421073/"
      },
      {
        "title": "The Beekeeper",
        "year": 2024,
        "rating": 6.3,
        "source": "https://www.imdb.com/title/tt15314262/"
      }
    ],
    "average": 7.08,
    "checked": 4,
    "archiveOnly": true
  },
  "Terrence Malick": {
    "films": [
      {
        "title": "The Thin Red Line",
        "year": 1998,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0120863/"
      }
    ],
    "average": 7.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Richard Attenborough": {
    "films": [
      {
        "title": "A Bridge Too Far",
        "year": 1977,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0075784/"
      }
    ],
    "average": 7.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Richard Fleischer, Kinji Fukasaku, Toshio Masuda": {
    "films": [
      {
        "title": "Tora! Tora! Tora!",
        "year": 1970,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0066473/"
      }
    ],
    "average": 7.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Ken Annakin, Andrew Marton, Bernhard Wicki": {
    "films": [
      {
        "title": "The Longest Day",
        "year": 1962,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0056197/"
      }
    ],
    "average": 7.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Edward Dmytryk": {
    "films": [
      {
        "title": "The Caine Mutiny",
        "year": 1954,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0046816/"
      }
    ],
    "average": 7.6,
    "checked": 1,
    "archiveOnly": true
  },
  "James B. Harris": {
    "films": [
      {
        "title": "The Bedford Incident",
        "year": 1965,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0058962/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Dick Powell": {
    "films": [
      {
        "title": "The Enemy Below",
        "year": 1957,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0050356/"
      }
    ],
    "average": 7.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Robert Wise": {
    "films": [
      {
        "title": "Run Silent, Run Deep",
        "year": 1958,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0052151/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Martin Scorsese": {
    "films": [
      {
        "title": "Goodfellas",
        "year": 1990,
        "rating": 8.7,
        "source": "https://www.imdb.com/title/tt0099685/"
      },
      {
        "title": "The Departed",
        "year": 2006,
        "rating": 8.5,
        "source": "https://www.imdb.com/title/tt0407887/"
      },
      {
        "title": "Casino",
        "year": 1995,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt0112641/"
      }
    ],
    "average": 8.47,
    "checked": 3,
    "archiveOnly": true
  },
  "Curtis Hanson": {
    "films": [
      {
        "title": "L.A. Confidential",
        "year": 1997,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt0119488/"
      }
    ],
    "average": 8.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Bryan Singer": {
    "films": [
      {
        "title": "The Usual Suspects",
        "year": 1995,
        "rating": 8.5,
        "source": "https://www.imdb.com/title/tt0114814/"
      },
      {
        "title": "Valkyrie",
        "year": 2008,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0985699/"
      }
    ],
    "average": 7.8,
    "checked": 2,
    "archiveOnly": true
  },
  "Joel Coen, Ethan Coen": {
    "films": [
      {
        "title": "No Country for Old Men",
        "year": 2007,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt0477348/"
      }
    ],
    "average": 8.2,
    "checked": 1,
    "archiveOnly": true
  },
  "William Friedkin": {
    "films": [
      {
        "title": "The French Connection",
        "year": 1971,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0067116/"
      },
      {
        "title": "To Live and Die in L.A.",
        "year": 1985,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0090180/"
      }
    ],
    "average": 7.45,
    "checked": 2,
    "archiveOnly": true
  },
  "Peter Yates": {
    "films": [
      {
        "title": "Bullitt",
        "year": 1968,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0062765/"
      },
      {
        "title": "The Friends of Eddie Coyle",
        "year": 1973,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0070077/"
      }
    ],
    "average": 7.4,
    "checked": 2,
    "archiveOnly": true
  },
  "Spike Lee": {
    "films": [
      {
        "title": "Inside Man",
        "year": 2006,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0454848/"
      }
    ],
    "average": 7.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Joel Schumacher": {
    "films": [
      {
        "title": "Phone Booth",
        "year": 2002,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0183649/"
      },
      {
        "title": "The Client",
        "year": 1994,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0109446/"
      }
    ],
    "average": 6.9,
    "checked": 2,
    "archiveOnly": true
  },
  "Florent-Emilio Siri": {
    "films": [
      {
        "title": "Hostage",
        "year": 2005,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0340163/"
      }
    ],
    "average": 6.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Asger Leth": {
    "films": [
      {
        "title": "Man on a Ledge",
        "year": 2012,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt1568338/"
      }
    ],
    "average": 6.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Dominic Sena": {
    "films": [
      {
        "title": "Swordfish",
        "year": 2001,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0244244/"
      }
    ],
    "average": 6.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Joseph Sargent": {
    "films": [
      {
        "title": "The Taking of Pelham One Two Three",
        "year": 1974,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0072251/"
      }
    ],
    "average": 7.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Paul Haggis": {
    "films": [
      {
        "title": "The Next Three Days",
        "year": 2010,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt1458175/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Neil Jordan": {
    "films": [
      {
        "title": "The Brave One",
        "year": 2007,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0476964/"
      }
    ],
    "average": 6.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Christian Gudegast": {
    "films": [
      {
        "title": "Den of Thieves",
        "year": 2018,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt1259528/"
      },
      {
        "title": "Den of Thieves 2: Pantera",
        "year": 2025,
        "rating": 6.3,
        "source": "https://www.imdb.com/title/tt8008948/"
      }
    ],
    "average": 6.65,
    "checked": 2,
    "archiveOnly": true
  },
  "Joe Carnahan": {
    "films": [
      {
        "title": "Narc",
        "year": 2002,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0272207/"
      },
      {
        "title": "The A-Team",
        "year": 2010,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0429493/"
      },
      {
        "title": "The Grey",
        "year": 2011,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt1601913/"
      },
      {
        "title": "The Rip",
        "year": 2026,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt32642706/"
      },
      {
        "title": "Smokin' Aces",
        "year": 2006,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt0475394/"
      }
    ],
    "average": 6.76,
    "checked": 5,
    "archiveOnly": true
  },
  "Timo Tjahjanto": {
    "films": [
      {
        "title": "The Night Comes for Us",
        "year": 2018,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt6116856/"
      },
      {
        "title": "Nobody 2",
        "year": 2025,
        "rating": 6.3,
        "source": "https://www.imdb.com/title/tt28996126/"
      }
    ],
    "average": 6.6,
    "checked": 2,
    "archiveOnly": true
  },
  "Kimo Stamboel, Timo Tjahjanto": {
    "films": [
      {
        "title": "Headshot",
        "year": 2016,
        "rating": 6.3,
        "source": "https://www.imdb.com/title/tt5147214/"
      }
    ],
    "average": 6.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Nikhil Nagesh Bhat": {
    "films": [
      {
        "title": "Kill",
        "year": 2023,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt28259207/"
      }
    ],
    "average": 7.4,
    "checked": 1,
    "archiveOnly": true
  },
  "S. S. Rajamouli": {
    "films": [
      {
        "title": "RRR",
        "year": 2022,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt8178634/"
      }
    ],
    "average": 7.8,
    "checked": 1,
    "archiveOnly": true
  },
  "Wilson Yip": {
    "films": [
      {
        "title": "SPL: Kill Zone",
        "year": 2005,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0478024/"
      },
      {
        "title": "Flash Point",
        "year": 2007,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0992911/"
      }
    ],
    "average": 6.8,
    "checked": 2,
    "archiveOnly": true
  },
  "Jackie Chan": {
    "films": [
      {
        "title": "Police Story",
        "year": 1985,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0089374/"
      }
    ],
    "average": 7.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Andrew Lau, Alan Mak": {
    "films": [
      {
        "title": "Infernal Affairs",
        "year": 2002,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0338564/"
      },
      {
        "title": "Infernal Affairs II",
        "year": 2003,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0369060/"
      },
      {
        "title": "Infernal Affairs III",
        "year": 2003,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0374339/"
      }
    ],
    "average": 7.33,
    "checked": 3,
    "archiveOnly": true
  },
  "Johnnie To": {
    "films": [
      {
        "title": "Election 2",
        "year": 2006,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0491244/"
      },
      {
        "title": "Exiled",
        "year": 2006,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0796212/"
      },
      {
        "title": "Election",
        "year": 2005,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0434008/"
      },
      {
        "title": "Drug War",
        "year": 2012,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt2165735/"
      }
    ],
    "average": 7.18,
    "checked": 4,
    "archiveOnly": true
  },
  "Na Hong-jin": {
    "films": [
      {
        "title": "The Chaser",
        "year": 2008,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt1190539/"
      },
      {
        "title": "The Yellow Sea",
        "year": 2010,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt1230385/"
      }
    ],
    "average": 7.5,
    "checked": 2,
    "archiveOnly": true
  },
  "Bong Joon-ho": {
    "films": [
      {
        "title": "Memories of Murder",
        "year": 2003,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0353969/"
      }
    ],
    "average": 8.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Park Hoon-jung": {
    "films": [
      {
        "title": "New World",
        "year": 2013,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt2625030/"
      }
    ],
    "average": 7.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Kang Yoon-sung": {
    "films": [
      {
        "title": "The Outlaws",
        "year": 2017,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt7468056/"
      }
    ],
    "average": 7.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Lee Sang-yong": {
    "films": [
      {
        "title": "The Roundup",
        "year": 2022,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt15838850/"
      },
      {
        "title": "The Roundup: No Way Out",
        "year": 2023,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt21364552/"
      }
    ],
    "average": 6.8,
    "checked": 2,
    "archiveOnly": true
  },
  "Heo Myeong-haeng": {
    "films": [
      {
        "title": "The Roundup: Punishment",
        "year": 2024,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt27811040/"
      }
    ],
    "average": 6.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Ilya Naishuller": {
    "films": [
      {
        "title": "Nobody",
        "year": 2021,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt7888964/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "David Leitch": {
    "films": [
      {
        "title": "Bullet Train",
        "year": 2022,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt12593682/"
      },
      {
        "title": "Atomic Blonde",
        "year": 2017,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt2406566/"
      }
    ],
    "average": 7,
    "checked": 2,
    "archiveOnly": true
  },
  "Francis Lawrence": {
    "films": [
      {
        "title": "Red Sparrow",
        "year": 2018,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt2873282/"
      }
    ],
    "average": 6.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Luc Besson": {
    "films": [
      {
        "title": "Léon: The Professional",
        "year": 1994,
        "rating": 8.5,
        "source": "https://www.imdb.com/title/tt0110413/"
      },
      {
        "title": "Nikita",
        "year": 1990,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0100263/"
      },
      {
        "title": "Anna",
        "year": 2019,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt7456310/"
      }
    ],
    "average": 7.47,
    "checked": 3,
    "archiveOnly": true
  },
  "Sean Ellis": {
    "films": [
      {
        "title": "Anthropoid",
        "year": 2016,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt4190530/"
      }
    ],
    "average": 7.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Chris Weitz": {
    "films": [
      {
        "title": "Operation Finale",
        "year": 2018,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt5208252/"
      }
    ],
    "average": 6.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Christian Schwochow": {
    "films": [
      {
        "title": "Munich: The Edge of War",
        "year": 2021,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt7475578/"
      }
    ],
    "average": 6.8,
    "checked": 1,
    "archiveOnly": true
  },
  "Richard Donner": {
    "films": [
      {
        "title": "Lethal Weapon",
        "year": 1987,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0093409/"
      },
      {
        "title": "Lethal Weapon 2",
        "year": 1989,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0097733/"
      },
      {
        "title": "Lethal Weapon 3",
        "year": 1992,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0104714/"
      },
      {
        "title": "Conspiracy Theory",
        "year": 1997,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0118883/"
      },
      {
        "title": "Lethal Weapon 4",
        "year": 1998,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt0122151/"
      }
    ],
    "average": 6.98,
    "checked": 6,
    "archiveOnly": true
  },
  "Mark Pellington": {
    "films": [
      {
        "title": "Arlington Road",
        "year": 1999,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0137363/"
      }
    ],
    "average": 7.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Dwight H. Little": {
    "films": [
      {
        "title": "Murder at 1600",
        "year": 1997,
        "rating": 6.1,
        "source": "https://www.imdb.com/title/tt0119731/"
      }
    ],
    "average": 6.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Simon West": {
    "films": [
      {
        "title": "Con Air",
        "year": 1997,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0118880/"
      },
      {
        "title": "The Expendables 2",
        "year": 2012,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt1764651/"
      },
      {
        "title": "The General's Daughter",
        "year": 1999,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt0144214/"
      }
    ],
    "average": 6.63,
    "checked": 3,
    "archiveOnly": true
  },
  "Rob Reiner": {
    "films": [
      {
        "title": "A Few Good Men",
        "year": 1992,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0104257/"
      }
    ],
    "average": 7.8,
    "checked": 1,
    "archiveOnly": true
  },
  "Gregory Hoblit": {
    "films": [
      {
        "title": "Fracture",
        "year": 2007,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0488120/"
      }
    ],
    "average": 7.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Brad Furman": {
    "films": [
      {
        "title": "The Lincoln Lawyer",
        "year": 2011,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt1189340/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Jules Dassin": {
    "films": [
      {
        "title": "Rififi",
        "year": 1955,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0048021/"
      }
    ],
    "average": 8.1,
    "checked": 1,
    "archiveOnly": true
  },
  "John Huston": {
    "films": [
      {
        "title": "The Asphalt Jungle",
        "year": 1950,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0042208/"
      }
    ],
    "average": 7.8,
    "checked": 1,
    "archiveOnly": true
  },
  "Orson Welles": {
    "films": [
      {
        "title": "Touch of Evil",
        "year": 1958,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0052311/"
      }
    ],
    "average": 7.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Walter Hill": {
    "films": [
      {
        "title": "The Driver",
        "year": 1978,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0077474/"
      }
    ],
    "average": 7.1,
    "checked": 1,
    "archiveOnly": true
  },
  "David Cronenberg": {
    "films": [
      {
        "title": "Eastern Promises",
        "year": 2007,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0765443/"
      },
      {
        "title": "A History of Violence",
        "year": 2005,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0399146/"
      }
    ],
    "average": 7.5,
    "checked": 2,
    "archiveOnly": true
  },
  "Jacques Audiard": {
    "films": [
      {
        "title": "A Prophet",
        "year": 2009,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt1337412/"
      }
    ],
    "average": 7.8,
    "checked": 1,
    "archiveOnly": true
  },
  "Matteo Garrone": {
    "films": [
      {
        "title": "Gomorrah",
        "year": 2008,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0929425/"
      }
    ],
    "average": 7,
    "checked": 1,
    "archiveOnly": true
  },
  "José Padilha": {
    "films": [
      {
        "title": "Elite Squad",
        "year": 2007,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0861739/"
      },
      {
        "title": "Elite Squad: The Enemy Within",
        "year": 2010,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt1555149/"
      }
    ],
    "average": 8,
    "checked": 2,
    "archiveOnly": true
  },
  "Fernando Meirelles, Kátia Lund": {
    "films": [
      {
        "title": "City of God",
        "year": 2002,
        "rating": 8.6,
        "source": "https://www.imdb.com/title/tt0317248/"
      }
    ],
    "average": 8.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Guillaume Canet": {
    "films": [
      {
        "title": "Tell No One",
        "year": 2006,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0362225/"
      }
    ],
    "average": 7.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Taylor Sheridan": {
    "films": [
      {
        "title": "Wind River",
        "year": 2017,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt5362988/"
      }
    ],
    "average": 7.7,
    "checked": 1,
    "archiveOnly": true
  },
  "David Mackenzie": {
    "films": [
      {
        "title": "Hell or High Water",
        "year": 2016,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt2582782/"
      }
    ],
    "average": 7.6,
    "checked": 1,
    "archiveOnly": true
  },
  "J.C. Chandor": {
    "films": [
      {
        "title": "Triple Frontier",
        "year": 2019,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt1488606/"
      }
    ],
    "average": 6.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Tarik Saleh": {
    "films": [
      {
        "title": "The Contractor",
        "year": 2022,
        "rating": 5.8,
        "source": "https://www.imdb.com/title/tt10323676/"
      }
    ],
    "average": 5.8,
    "checked": 1,
    "archiveOnly": true
  },
  "Daniel Espinosa": {
    "films": [
      {
        "title": "Safe House",
        "year": 2012,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt1599348/"
      }
    ],
    "average": 6.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Boaz Yakin": {
    "films": [
      {
        "title": "Safe",
        "year": 2012,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt1656190/"
      }
    ],
    "average": 6.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Jaume Collet-Serra": {
    "films": [
      {
        "title": "Non-Stop",
        "year": 2014,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt2024469/"
      },
      {
        "title": "Unknown",
        "year": 2011,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt1401152/"
      },
      {
        "title": "Run All Night",
        "year": 2015,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt2199571/"
      },
      {
        "title": "The Commuter",
        "year": 2018,
        "rating": 6.3,
        "source": "https://www.imdb.com/title/tt1590193/"
      }
    ],
    "average": 6.65,
    "checked": 4,
    "archiveOnly": true
  },
  "Jean-François Richet": {
    "films": [
      {
        "title": "Blood Father",
        "year": 2016,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt3647498/"
      }
    ],
    "average": 6.4,
    "checked": 1,
    "archiveOnly": true
  },
  "James Cameron": {
    "films": [
      {
        "title": "True Lies",
        "year": 1994,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0111503/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Ted Kotcheff": {
    "films": [
      {
        "title": "First Blood",
        "year": 1982,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0083944/"
      }
    ],
    "average": 7.7,
    "checked": 1,
    "archiveOnly": true
  },
  "George P. Cosmatos": {
    "films": [
      {
        "title": "Rambo: First Blood Part II",
        "year": 1985,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0089880/"
      }
    ],
    "average": 6.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Peter MacDonald": {
    "films": [
      {
        "title": "Rambo III",
        "year": 1988,
        "rating": 5.8,
        "source": "https://www.imdb.com/title/tt0095956/"
      }
    ],
    "average": 5.8,
    "checked": 1,
    "archiveOnly": true
  },
  "Sylvester Stallone": {
    "films": [
      {
        "title": "Rambo",
        "year": 2008,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0462499/"
      },
      {
        "title": "The Expendables",
        "year": 2010,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt1320253/"
      }
    ],
    "average": 6.7,
    "checked": 2,
    "archiveOnly": true
  },
  "Mark L. Lester": {
    "films": [
      {
        "title": "Commando",
        "year": 1985,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0088944/"
      }
    ],
    "average": 6.8,
    "checked": 1,
    "archiveOnly": true
  },
  "Juan José Campanella": {
    "films": [
      {
        "title": "The Secret in Their Eyes",
        "year": 2009,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt1305806/"
      }
    ],
    "average": 8.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Uli Edel": {
    "films": [
      {
        "title": "The Baader Meinhof Complex",
        "year": 2008,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0765432/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Lana Wachowski, Lilly Wachowski": {
    "films": [
      {
        "title": "The Matrix",
        "year": 1999,
        "rating": 8.7,
        "source": "https://www.imdb.com/title/tt0133093/"
      }
    ],
    "average": 8.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Spike Jonze": {
    "films": [
      {
        "title": "Her",
        "year": 2013,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt1798709/"
      }
    ],
    "average": 7.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Andrew Niccol": {
    "films": [
      {
        "title": "Gattaca",
        "year": 1997,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0119177/"
      }
    ],
    "average": 7.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Robert Zemeckis": {
    "films": [
      {
        "title": "Back to the Future",
        "year": 1985,
        "rating": 8.5,
        "source": "https://www.imdb.com/title/tt0088763/"
      },
      {
        "title": "Back to the Future Part II",
        "year": 1989,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0096874/"
      },
      {
        "title": "Back to the Future Part III",
        "year": 1990,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0099088/"
      },
      {
        "title": "Contact",
        "year": 1997,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0118884/"
      }
    ],
    "average": 7.83,
    "checked": 4,
    "archiveOnly": true
  },
  "Duncan Jones": {
    "films": [
      {
        "title": "Moon",
        "year": 2009,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt1182345/"
      },
      {
        "title": "Source Code",
        "year": 2011,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0945513/"
      }
    ],
    "average": 7.65,
    "checked": 2,
    "archiveOnly": true
  },
  "Danny Boyle": {
    "films": [
      {
        "title": "Sunshine",
        "year": 2007,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0448134/"
      }
    ],
    "average": 7.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Neill Blomkamp": {
    "films": [
      {
        "title": "District 9",
        "year": 2009,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt1136608/"
      }
    ],
    "average": 7.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Alfonso Cuarón": {
    "films": [
      {
        "title": "Children of Men",
        "year": 2006,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0206634/"
      }
    ],
    "average": 7.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Richard Linklater": {
    "films": [
      {
        "title": "A Scanner Darkly",
        "year": 2006,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0405296/"
      }
    ],
    "average": 7.0,
    "checked": 1,
    "archiveOnly": true
  },
  "Michel Gondry": {
    "films": [
      {
        "title": "Eternal Sunshine of the Spotless Mind",
        "year": 2004,
        "rating": 8.3,
        "source": "https://www.imdb.com/title/tt0338013/"
      }
    ],
    "average": 8.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Terry Gilliam": {
    "films": [
      {
        "title": "12 Monkeys",
        "year": 1995,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0114746/"
      },
      {
        "title": "Brazil",
        "year": 1985,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0088846/"
      }
    ],
    "average": 7.85,
    "checked": 2,
    "archiveOnly": true
  },
  "Andrei Tarkovsky": {
    "films": [
      {
        "title": "Stalker",
        "year": 1979,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0079944/"
      },
      {
        "title": "Solaris",
        "year": 1972,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0069293/"
      }
    ],
    "average": 7.95,
    "checked": 2,
    "archiveOnly": true
  },
  "Michael Radford": {
    "films": [
      {
        "title": "Nineteen Eighty-Four",
        "year": 1984,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0087803/"
      }
    ],
    "average": 7.0,
    "checked": 1,
    "archiveOnly": true
  },
  "George Lucas": {
    "films": [
      {
        "title": "Star Wars: Episode IV - A New Hope",
        "year": 1977,
        "rating": 8.5,
        "source": "https://www.imdb.com/title/tt0076759/"
      },
      {
        "title": "Star Wars: Episode III - Revenge of the Sith",
        "year": 2005,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0121766/"
      },
      {
        "title": "THX 1138",
        "year": 1971,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt0066434/"
      }
    ],
    "average": 7.6,
    "checked": 3,
    "archiveOnly": true
  },
  "Fritz Lang": {
    "films": [
      {
        "title": "Metropolis",
        "year": 1927,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt0017136/"
      }
    ],
    "average": 8.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Fred M. Wilcox": {
    "films": [
      {
        "title": "Forbidden Planet",
        "year": 1956,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0049223/"
      }
    ],
    "average": 7.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Byron Haskin": {
    "films": [
      {
        "title": "The War of the Worlds",
        "year": 1953,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0046534/"
      }
    ],
    "average": 7.0,
    "checked": 1,
    "archiveOnly": true
  },
  "Rupert Wyatt": {
    "films": [
      {
        "title": "Rise of the Planet of the Apes",
        "year": 2011,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt1318514/"
      }
    ],
    "average": 7.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Matt Reeves": {
    "films": [
      {
        "title": "Dawn of the Planet of the Apes",
        "year": 2014,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt2103281/"
      },
      {
        "title": "War for the Planet of the Apes",
        "year": 2017,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt3450958/"
      }
    ],
    "average": 7.5,
    "checked": 2,
    "archiveOnly": true
  },
  "Paul Verhoeven": {
    "films": [
      {
        "title": "RoboCop",
        "year": 1987,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0093870/"
      },
      {
        "title": "Total Recall",
        "year": 1990,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0100802/"
      },
      {
        "title": "Starship Troopers",
        "year": 1997,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0120201/"
      }
    ],
    "average": 7.47,
    "checked": 3,
    "archiveOnly": true
  },
  "John Carpenter": {
    "films": [
      {
        "title": "The Thing",
        "year": 1982,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt0084787/"
      },
      {
        "title": "They Live",
        "year": 1988,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0096256/"
      }
    ],
    "average": 7.7,
    "checked": 2,
    "archiveOnly": true
  },
  "Alex Proyas": {
    "films": [
      {
        "title": "Dark City",
        "year": 1998,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0118929/"
      },
      {
        "title": "I, Robot",
        "year": 2004,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0343818/"
      }
    ],
    "average": 7.3,
    "checked": 2,
    "archiveOnly": true
  },
  "Katsuhiro Ōtomo": {
    "films": [
      {
        "title": "Akira",
        "year": 1988,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0094625/"
      }
    ],
    "average": 8.0,
    "checked": 1,
    "archiveOnly": true
  },
  "Mamoru Oshii": {
    "films": [
      {
        "title": "Ghost in the Shell",
        "year": 1995,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0301344/"
      }
    ],
    "average": 7.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Satoshi Kon": {
    "films": [
      {
        "title": "Paprika",
        "year": 2006,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0851578/"
      }
    ],
    "average": 7.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Hayao Miyazaki": {
    "films": [
      {
        "title": "Nausicaä of the Valley of the Wind",
        "year": 1984,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0087544/"
      }
    ],
    "average": 8.0,
    "checked": 1,
    "archiveOnly": true
  },
  "Andrew Stanton": {
    "films": [
      {
        "title": "WALL·E",
        "year": 2008,
        "rating": 8.4,
        "source": "https://www.imdb.com/title/tt0910970/"
      }
    ],
    "average": 8.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Richard Marquand": {
    "films": [
      {
        "title": "Star Wars: Episode VI - Return of the Jedi",
        "year": 1983,
        "rating": 8.3,
        "source": "https://www.imdb.com/title/tt0086190/"
      }
    ],
    "average": 8.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Gareth Edwards": {
    "films": [
      {
        "title": "Rogue One: A Star Wars Story",
        "year": 2016,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt3748528/"
      },
      {
        "title": "The Creator",
        "year": 2023,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt11858890/"
      }
    ],
    "average": 7.25,
    "checked": 2,
    "archiveOnly": true
  },
  "Nicholas Meyer": {
    "films": [
      {
        "title": "Star Trek II: The Wrath of Khan",
        "year": 1982,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0084726/"
      }
    ],
    "average": 7.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Jonathan Frakes": {
    "films": [
      {
        "title": "Star Trek: First Contact",
        "year": 1996,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0117731/"
      }
    ],
    "average": 7.6,
    "checked": 1,
    "archiveOnly": true
  },
  "J.J. Abrams": {
    "films": [
      {
        "title": "Star Trek",
        "year": 2009,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0796366/"
      },
      {
        "title": "Super 8",
        "year": 2011,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt1650062/"
      }
    ],
    "average": 7.45,
    "checked": 2,
    "archiveOnly": true
  },
  "John Krasinski": {
    "films": [
      {
        "title": "A Quiet Place",
        "year": 2018,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt6644200/"
      }
    ],
    "average": 7.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Jordan Peele": {
    "films": [
      {
        "title": "Nope",
        "year": 2022,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt10954984/"
      }
    ],
    "average": 6.8,
    "checked": 1,
    "archiveOnly": true
  },
  "Jonathan Glazer": {
    "films": [
      {
        "title": "Under the Skin",
        "year": 2013,
        "rating": 6.3,
        "source": "https://www.imdb.com/title/tt1441395/"
      }
    ],
    "average": 6.3,
    "checked": 1,
    "archiveOnly": true
  },
  "James Ward Byrkit": {
    "films": [
      {
        "title": "Coherence",
        "year": 2013,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt2866360/"
      }
    ],
    "average": 7.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Shane Carruth": {
    "films": [
      {
        "title": "Primer",
        "year": 2004,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0390384/"
      }
    ],
    "average": 6.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Michael Spierig, Peter Spierig": {
    "films": [
      {
        "title": "Predestination",
        "year": 2014,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt2397535/"
      }
    ],
    "average": 7.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Rian Johnson": {
    "films": [
      {
        "title": "Looper",
        "year": 2012,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt1276104/"
      }
    ],
    "average": 7.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Nacho Vigalondo": {
    "films": [
      {
        "title": "Timecrimes",
        "year": 2007,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0480669/"
      }
    ],
    "average": 7.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Leigh Whannell": {
    "films": [
      {
        "title": "Upgrade",
        "year": 2018,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt6499752/"
      }
    ],
    "average": 7.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Neil Burger": {
    "films": [
      {
        "title": "Limitless",
        "year": 2011,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt1219289/"
      }
    ],
    "average": 7.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Eric Bress, J. Mackye Gruber": {
    "films": [
      {
        "title": "The Butterfly Effect",
        "year": 2004,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0289879/"
      }
    ],
    "average": 7.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Richard Kelly": {
    "films": [
      {
        "title": "Donnie Darko",
        "year": 2001,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0246578/"
      }
    ],
    "average": 8.0,
    "checked": 1,
    "archiveOnly": true
  },
  "Richard Schenkman": {
    "films": [
      {
        "title": "The Man from Earth",
        "year": 2007,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0756683/"
      }
    ],
    "average": 7.8,
    "checked": 1,
    "archiveOnly": true
  },
  "Brandon Cronenberg": {
    "films": [
      {
        "title": "Possessor",
        "year": 2020,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt5918982/"
      }
    ],
    "average": 6.5,
    "checked": 1,
    "archiveOnly": true
  },
  "James Gray": {
    "films": [
      {
        "title": "Ad Astra",
        "year": 2019,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt2935510/"
      }
    ],
    "average": 6.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Sebastián Cordero": {
    "films": [
      {
        "title": "Europa Report",
        "year": 2013,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt2051879/"
      }
    ],
    "average": 6.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Douglas Trumbull": {
    "films": [
      {
        "title": "Silent Running",
        "year": 1972,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt0067756/"
      }
    ],
    "average": 6.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Paul W.S. Anderson": {
    "films": [
      {
        "title": "Event Horizon",
        "year": 1997,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt0119081/"
      }
    ],
    "average": 6.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Joseph Kosinski": {
    "films": [
      {
        "title": "Oblivion",
        "year": 2013,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt1483013/"
      }
    ],
    "average": 7.0,
    "checked": 1,
    "archiveOnly": true
  },
  "Richard Fleischer": {
    "films": [
      {
        "title": "Soylent Green",
        "year": 1973,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0070723/"
      }
    ],
    "average": 7.0,
    "checked": 1,
    "archiveOnly": true
  },
  "Michael Anderson": {
    "films": [
      {
        "title": "Logan's Run",
        "year": 1976,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0074812/"
      }
    ],
    "average": 6.8,
    "checked": 1,
    "archiveOnly": true
  },
  "Philip Kaufman": {
    "films": [
      {
        "title": "Invasion of the Body Snatchers",
        "year": 1978,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0077745/"
      }
    ],
    "average": 7.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Don Siegel": {
    "films": [
      {
        "title": "Invasion of the Body Snatchers",
        "year": 1956,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0049366/"
      }
    ],
    "average": 7.7,
    "checked": 1,
    "archiveOnly": true
  },
  "George Pal": {
    "films": [
      {
        "title": "The Time Machine",
        "year": 1960,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0054387/"
      }
    ],
    "average": 7.5,
    "checked": 1,
    "archiveOnly": true
  },
  "René Laloux": {
    "films": [
      {
        "title": "Fantastic Planet",
        "year": 1973,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0070544/"
      }
    ],
    "average": 7.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Tom Tykwer, Lana Wachowski, Lilly Wachowski": {
    "films": [
      {
        "title": "Cloud Atlas",
        "year": 2012,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt1371111/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Edgar Wright": {
    "films": [
      {
        "title": "The World's End",
        "year": 2013,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt1213663/"
      }
    ],
    "average": 6.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Chris Columbus": {
    "films": [
      {
        "title": "Bicentennial Man",
        "year": 1999,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0182789/"
      }
    ],
    "average": 6.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Mark Romanek": {
    "films": [
      {
        "title": "Never Let Me Go",
        "year": 2010,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt1334260/"
      }
    ],
    "average": 7.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Gavin Rothery": {
    "films": [
      {
        "title": "Archive",
        "year": 2020,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt6882604/"
      }
    ],
    "average": 6.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Grant Sputore": {
    "films": [
      {
        "title": "I Am Mother",
        "year": 2019,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt6292852/"
      }
    ],
    "average": 6.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Andrew Patterson": {
    "films": [
      {
        "title": "The Vast of Night",
        "year": 2019,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt6803046/"
      }
    ],
    "average": 6.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Christopher Caldwell, Zeek Earl": {
    "films": [
      {
        "title": "Prospect",
        "year": 2018,
        "rating": 6.3,
        "source": "https://www.imdb.com/title/tt7946422/"
      }
    ],
    "average": 6.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Mike Cahill": {
    "films": [
      {
        "title": "Another Earth",
        "year": 2011,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt1549572/"
      }
    ],
    "average": 6.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Pete Travis": {
    "films": [
      {
        "title": "Dredd",
        "year": 2012,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt1343727/"
      }
    ],
    "average": 7.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Joss Whedon": {
    "films": [
      {
        "title": "Serenity",
        "year": 2005,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0379786/"
      }
    ],
    "average": 7.8,
    "checked": 1,
    "archiveOnly": true
  },
  "Garth Jennings": {
    "films": [
      {
        "title": "The Hitchhiker's Guide to the Galaxy",
        "year": 2005,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0371724/"
      }
    ],
    "average": 6.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Fede Alvarez": {
    "films": [
      {
        "title": "Alien: Romulus",
        "year": 2024,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt18412256/"
      }
    ],
    "average": 7.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Gary Ross": {
    "films": [
      {
        "title": "The Hunger Games",
        "year": 2012,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt1392170/"
      }
    ],
    "average": 7.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Franklin Ritch": {
    "films": [
      {
        "title": "The Artifice Girl",
        "year": 2022,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt20859464/"
      }
    ],
    "average": 6.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Jake Schreier": {
    "films": [
      {
        "title": "Robot & Frank",
        "year": 2012,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt1990314/"
      }
    ],
    "average": 7.0,
    "checked": 1,
    "archiveOnly": true
  },
  "Kogonada": {
    "films": [
      {
        "title": "After Yang",
        "year": 2021,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt8633464/"
      }
    ],
    "average": 6.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Michael Almereyda": {
    "films": [
      {
        "title": "Marjorie Prime",
        "year": 2017,
        "rating": 6.3,
        "source": "https://www.imdb.com/title/tt4978710/"
      }
    ],
    "average": 6.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Josef Rusnak": {
    "films": [
      {
        "title": "The Thirteenth Floor",
        "year": 1999,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0139809/"
      }
    ],
    "average": 7.0,
    "checked": 1,
    "archiveOnly": true
  },
  "Alexandre Aja": {
    "films": [
      {
        "title": "Oxygen",
        "year": 2021,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt6341832/"
      }
    ],
    "average": 6.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Galder Gaztelu-Urrutia": {
    "films": [
      {
        "title": "The Platform",
        "year": 2019,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt8228288/"
      }
    ],
    "average": 7.0,
    "checked": 1,
    "archiveOnly": true
  },
  "Vincenzo Natali": {
    "films": [
      {
        "title": "Cube",
        "year": 1997,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0123755/"
      }
    ],
    "average": 7.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Michael Crichton": {
    "films": [
      {
        "title": "Westworld",
        "year": 1973,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0070909/"
      }
    ],
    "average": 6.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Ingmar Bergman": {
    "films": [
      {
        "title": "The Seventh Seal",
        "year": 1957,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0050976/"
      },
      {
        "title": "Wild Strawberries",
        "year": 1957,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0050986/"
      },
      {
        "title": "Autumn Sonata",
        "year": 1978,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0077711/"
      },
      {
        "title": "Winter Light",
        "year": 1963,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0057358/"
      },
      {
        "title": "Persona",
        "year": 1966,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0060827/"
      }
    ],
    "average": 8.06,
    "checked": 8,
    "archiveOnly": true
  },
  "Gaspar Noé": {
    "films": [
      {
        "title": "Vortex",
        "year": 2021,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt14821150/"
      },
      {
        "title": "Irreversible",
        "year": 2002,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0290673/"
      },
      {
        "title": "I Stand Alone",
        "year": 1998,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0157016/"
      },
      {
        "title": "Enter the Void",
        "year": 2009,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt1191111/"
      },
      {
        "title": "Climax",
        "year": 2018,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt8359848/"
      }
    ],
    "average": 7.2,
    "checked": 6,
    "archiveOnly": true
  },
  "Michael Haneke": {
    "films": [
      {
        "title": "Amour",
        "year": 2012,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt1602620/"
      },
      {
        "title": "The White Ribbon",
        "year": 2009,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt1149362/"
      },
      {
        "title": "The Seventh Continent",
        "year": 1989,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0098327/"
      },
      {
        "title": "Funny Games",
        "year": 1997,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0119167/"
      },
      {
        "title": "The Piano Teacher",
        "year": 2001,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0254686/"
      }
    ],
    "average": 7.66,
    "checked": 11,
    "archiveOnly": true
  },
  "Zeki Demirkubuz": {
    "films": [
      {
        "title": "Masumiyet",
        "year": 1997,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0128332/"
      },
      {
        "title": "Kader",
        "year": 2006,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0875595/"
      },
      {
        "title": "Yazgı",
        "year": 2001,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0287803/"
      },
      {
        "title": "Üçüncü Sayfa",
        "year": 1999,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0208606/"
      },
      {
        "title": "Yeraltı",
        "year": 2012,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt1961675/"
      }
    ],
    "average": 7.48,
    "checked": 10,
    "archiveOnly": true
  },
  "Nuri Bilge Ceylan": {
    "films": [
      {
        "title": "Kış Uykusu",
        "year": 2014,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt2758880/"
      },
      {
        "title": "Ahlat Ağacı",
        "year": 2018,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt6628102/"
      },
      {
        "title": "Bir Zamanlar Anadolu'da",
        "year": 2011,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt1827487/"
      },
      {
        "title": "Kuru Otlar Üstüne",
        "year": 2023,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt13231544/"
      },
      {
        "title": "Uzak",
        "year": 2002,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0346094/"
      }
    ],
    "average": 7.8,
    "checked": 9,
    "archiveOnly": true
  },
  "Şerif Gören, Yılmaz Güney": {
    "films": [
      {
        "title": "Yol",
        "year": 1982,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0084934/"
      }
    ],
    "average": 7.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Zeki Ökten": {
    "films": [
      {
        "title": "Sürü",
        "year": 1978,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0078355/"
      }
    ],
    "average": 8.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Yılmaz Güney": {
    "films": [
      {
        "title": "Umut",
        "year": 1970,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0066500/"
      }
    ],
    "average": 7.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Marco Bellocchio": {
    "films": [
      {
        "title": "Fists in the Pocket",
        "year": 1965,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0059619/"
      },
      {
        "title": "Il traditore",
        "year": 2019,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt7736478/"
      }
    ],
    "average": 7.3,
    "checked": 2,
    "archiveOnly": true
  },
  "Krzysztof Kieślowski": {
    "films": [
      {
        "title": "Three Colors: Red",
        "year": 1994,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0111495/"
      },
      {
        "title": "Three Colors: Blue",
        "year": 1993,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0108394/"
      },
      {
        "title": "The Double Life of Véronique",
        "year": 1991,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0101765/"
      },
      {
        "title": "Three Colors: White",
        "year": 1994,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0111507/"
      }
    ],
    "average": 7.75,
    "checked": 4,
    "archiveOnly": true
  },
  "David Lynch": {
    "films": [
      {
        "title": "Mulholland Drive",
        "year": 2001,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0166924/"
      },
      {
        "title": "Blue Velvet",
        "year": 1986,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0090756/"
      },
      {
        "title": "Lost Highway",
        "year": 1997,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0116922/"
      },
      {
        "title": "Eraserhead",
        "year": 1977,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0074486/"
      },
      {
        "title": "Inland Empire",
        "year": 2006,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0460829/"
      }
    ],
    "average": 7.44,
    "checked": 6,
    "archiveOnly": true
  },
  "Lars von Trier": {
    "films": [
      {
        "title": "Dogville",
        "year": 2003,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0276919/"
      },
      {
        "title": "Dancer in the Dark",
        "year": 2000,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0168629/"
      },
      {
        "title": "Breaking the Waves",
        "year": 1996,
        "rating": 7.8,
        "source": "https://www.imdb.com/title/tt0115751/"
      },
      {
        "title": "Melancholia",
        "year": 2011,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt1527186/"
      },
      {
        "title": "Antichrist",
        "year": 2009,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0870984/"
      }
    ],
    "average": 7.46,
    "checked": 5,
    "archiveOnly": true
  },
  "Béla Tarr, Ágnes Hranitzky": {
    "films": [
      {
        "title": "Werckmeister Harmonies",
        "year": 2000,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt0249241/"
      },
      {
        "title": "The Turin Horse",
        "year": 2011,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt1316540/"
      }
    ],
    "average": 7.8,
    "checked": 2,
    "archiveOnly": true
  },
  "Béla Tarr": {
    "films": [
      {
        "title": "Satantango",
        "year": 1994,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0111341/"
      }
    ],
    "average": 8.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Robert Bresson": {
    "films": [
      {
        "title": "Au Hasard Balthazar",
        "year": 1966,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0060138/"
      },
      {
        "title": "Pickpocket",
        "year": 1959,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0053168/"
      },
      {
        "title": "L'Argent",
        "year": 1983,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0085180/"
      }
    ],
    "average": 7.5,
    "checked": 3,
    "archiveOnly": true
  },
  "Federico Fellini": {
    "films": [
      {
        "title": "La Dolce Vita",
        "year": 1960,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0053779/"
      },
      {
        "title": "8½",
        "year": 1963,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0056801/"
      }
    ],
    "average": 8.0,
    "checked": 2,
    "archiveOnly": true
  },
  "Michelangelo Antonioni": {
    "films": [
      {
        "title": "L'Avventura",
        "year": 1960,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0053619/"
      },
      {
        "title": "Red Desert",
        "year": 1964,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0058003/"
      },
      {
        "title": "Blow-Up",
        "year": 1966,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt0060176/"
      }
    ],
    "average": 7.5,
    "checked": 3,
    "archiveOnly": true
  },
  "Paul Thomas Anderson": {
    "films": [
      {
        "title": "There Will Be Blood",
        "year": 2007,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt0469494/"
      },
      {
        "title": "The Master",
        "year": 2012,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt1560747/"
      }
    ],
    "average": 7.65,
    "checked": 2,
    "archiveOnly": true
  },
  "Darren Aronofsky": {
    "films": [
      {
        "title": "Requiem for a Dream",
        "year": 2000,
        "rating": 8.3,
        "source": "https://www.imdb.com/title/tt0180093/"
      },
      {
        "title": "Black Swan",
        "year": 2010,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0947798/"
      }
    ],
    "average": 8.15,
    "checked": 2,
    "archiveOnly": true
  },
  "Park Chan-wook": {
    "films": [
      {
        "title": "Oldboy",
        "year": 2003,
        "rating": 8.3,
        "source": "https://www.imdb.com/title/tt0364569/"
      },
      {
        "title": "The Handmaiden",
        "year": 2016,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt4016934/"
      }
    ],
    "average": 8.2,
    "checked": 2,
    "archiveOnly": true
  },
  "Lee Chang-dong": {
    "films": [
      {
        "title": "Burning",
        "year": 2018,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt7282468/"
      }
    ],
    "average": 7.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Asghar Farhadi": {
    "films": [
      {
        "title": "A Separation",
        "year": 2011,
        "rating": 8.3,
        "source": "https://www.imdb.com/title/tt1832382/"
      }
    ],
    "average": 8.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Abbas Kiarostami": {
    "films": [
      {
        "title": "Close-Up",
        "year": 1990,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt0100234/"
      },
      {
        "title": "Taste of Cherry",
        "year": 1997,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0120265/"
      }
    ],
    "average": 7.95,
    "checked": 2,
    "archiveOnly": true
  },
  "Elem Klimov": {
    "films": [
      {
        "title": "Come and See",
        "year": 1985,
        "rating": 8.3,
        "source": "https://www.imdb.com/title/tt0091251/"
      }
    ],
    "average": 8.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Charlie Kaufman": {
    "films": [
      {
        "title": "Synecdoche, New York",
        "year": 2008,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt0383028/"
      }
    ],
    "average": 7.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Yorgos Lanthimos": {
    "films": [
      {
        "title": "Poor Things",
        "year": 2023,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt14230458/"
      },
      {
        "title": "Dogtooth",
        "year": 2009,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt1379182/"
      },
      {
        "title": "The Lobster",
        "year": 2015,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt3464902/"
      }
    ],
    "average": 7.3,
    "checked": 3,
    "archiveOnly": true
  },
  "Robert Eggers": {
    "films": [
      {
        "title": "The Lighthouse",
        "year": 2019,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt7984734/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Wim Wenders": {
    "films": [
      {
        "title": "Perfect Days",
        "year": 2023,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt27503384/"
      }
    ],
    "average": 7.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Ryūsuke Hamaguchi": {
    "films": [
      {
        "title": "Drive My Car",
        "year": 2021,
        "rating": 7.5,
        "source": "https://www.imdb.com/title/tt14039582/"
      }
    ],
    "average": 7.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Hirokazu Kore-eda": {
    "films": [
      {
        "title": "Shoplifters",
        "year": 2018,
        "rating": 7.9,
        "source": "https://www.imdb.com/title/tt8075192/"
      }
    ],
    "average": 7.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Yasujirō Ozu": {
    "films": [
      {
        "title": "Tokyo Story",
        "year": 1953,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0046438/"
      }
    ],
    "average": 8.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Akira Kurosawa": {
    "films": [
      {
        "title": "Ikiru",
        "year": 1952,
        "rating": 8.3,
        "source": "https://www.imdb.com/title/tt0044741/"
      },
      {
        "title": "Rashomon",
        "year": 1950,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt0042876/"
      }
    ],
    "average": 8.2,
    "checked": 2,
    "archiveOnly": true
  },
  "Masaki Kobayashi": {
    "films": [
      {
        "title": "Harakiri",
        "year": 1962,
        "rating": 8.6,
        "source": "https://www.imdb.com/title/tt0056058/"
      }
    ],
    "average": 8.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Hiroshi Teshigahara": {
    "films": [
      {
        "title": "Woman in the Dunes",
        "year": 1964,
        "rating": 8.4,
        "source": "https://www.imdb.com/title/tt0058625/"
      }
    ],
    "average": 8.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Thomas Vinterberg": {
    "films": [
      {
        "title": "The Hunt",
        "year": 2012,
        "rating": 8.3,
        "source": "https://www.imdb.com/title/tt2106476/"
      },
      {
        "title": "Festen",
        "year": 1998,
        "rating": 8,
        "source": "https://www.imdb.com/title/tt0154420/"
      }
    ],
    "average": 8.15,
    "checked": 2,
    "archiveOnly": true
  },
  "Steven Lisberger": {
    "films": [
      {
        "title": "Tron",
        "year": 1982,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0084827/"
      }
    ],
    "average": 6.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Dan Trachtenberg": {
    "films": [
      {
        "title": "10 Cloverfield Lane",
        "year": 2016,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt1179933/"
      },
      {
        "title": "Prey",
        "year": 2022,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt11866324/"
      }
    ],
    "average": 7.15,
    "checked": 2,
    "archiveOnly": true
  },
  "George Miller": {
    "films": [
      {
        "title": "Mad Max: Fury Road",
        "year": 2015,
        "rating": 8.1,
        "source": "https://www.imdb.com/title/tt1392190/"
      },
      {
        "title": "Mad Max 2",
        "year": 1981,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0082694/"
      },
      {
        "title": "Furiosa: A Mad Max Saga",
        "year": 2024,
        "rating": 7.4,
        "source": "https://www.imdb.com/title/tt12037194/"
      },
      {
        "title": "Mad Max",
        "year": 1979,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0079501/"
      }
    ],
    "average": 7.48,
    "checked": 4,
    "archiveOnly": true
  },
  "Barry Sonnenfeld": {
    "films": [
      {
        "title": "Men in Black",
        "year": 1997,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0119654/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Daniel Kwan, Daniel Scheinert": {
    "films": [
      {
        "title": "Everything Everywhere All at Once",
        "year": 2022,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt6710474/"
      }
    ],
    "average": 7.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Coralie Fargeat": {
    "films": [
      {
        "title": "The Substance",
        "year": 2024,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt17526714/"
      }
    ],
    "average": 7.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Phil Lord, Christopher Miller": {
    "films": [
      {
        "title": "Project Hail Mary",
        "year": 2026,
        "rating": 8.2,
        "source": "https://www.imdb.com/title/tt12042730/"
      }
    ],
    "average": 8.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Ishirō Honda": {
    "films": [
      {
        "title": "Godzilla",
        "year": 1954,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0047034/"
      }
    ],
    "average": 7.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Hideaki Anno, Shinji Higuchi": {
    "films": [
      {
        "title": "Shin Godzilla",
        "year": 2016,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt4262980/"
      }
    ],
    "average": 6.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Takashi Yamazaki": {
    "films": [
      {
        "title": "Godzilla Minus One",
        "year": 2023,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt23289160/"
      }
    ],
    "average": 7.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Guillermo del Toro": {
    "films": [
      {
        "title": "Pacific Rim",
        "year": 2013,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt1663662/"
      }
    ],
    "average": 6.9,
    "checked": 1,
    "archiveOnly": true
  },
  "Robert Rodriguez": {
    "films": [
      {
        "title": "Alita: Battle Angel",
        "year": 2019,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0437086/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "John Hillcoat": {
    "films": [
      {
        "title": "The Road",
        "year": 2009,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0898367/"
      }
    ],
    "average": 7.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Juan Carlos Fresnadillo": {
    "films": [
      {
        "title": "28 Weeks Later",
        "year": 2007,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt0463854/"
      }
    ],
    "average": 6.8,
    "checked": 1,
    "archiveOnly": true
  },
  "François Truffaut": {
    "films": [
      {
        "title": "Fahrenheit 451",
        "year": 1966,
        "rating": 7.2,
        "source": "https://www.imdb.com/title/tt0060390/"
      }
    ],
    "average": 7.2,
    "checked": 1,
    "archiveOnly": true
  },
  "Nicolas Roeg": {
    "films": [
      {
        "title": "The Man Who Fell to Earth",
        "year": 1976,
        "rating": 6.5,
        "source": "https://www.imdb.com/title/tt0074851/"
      }
    ],
    "average": 6.5,
    "checked": 1,
    "archiveOnly": true
  },
  "Shin'ya Tsukamoto": {
    "films": [
      {
        "title": "Tetsuo: The Iron Man",
        "year": 1989,
        "rating": 6.9,
        "source": "https://www.imdb.com/title/tt0096251/"
      }
    ],
    "average": 6.9,
    "checked": 1,
    "archiveOnly": true
  },
  "James Whale": {
    "films": [
      {
        "title": "Frankenstein",
        "year": 1931,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0021884/"
      },
      {
        "title": "Bride of Frankenstein",
        "year": 1935,
        "rating": 7.7,
        "source": "https://www.imdb.com/title/tt0026138/"
      },
      {
        "title": "The Invisible Man",
        "year": 1933,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0024184/"
      }
    ],
    "average": 7.67,
    "checked": 3,
    "archiveOnly": true
  },
  "Jack Arnold": {
    "films": [
      {
        "title": "The Incredible Shrinking Man",
        "year": 1957,
        "rating": 7.6,
        "source": "https://www.imdb.com/title/tt0050539/"
      }
    ],
    "average": 7.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Christian Nyby": {
    "films": [
      {
        "title": "The Thing from Another World",
        "year": 1951,
        "rating": 7,
        "source": "https://www.imdb.com/title/tt0044121/"
      }
    ],
    "average": 7.0,
    "checked": 1,
    "archiveOnly": true
  },
  "William Cameron Menzies": {
    "films": [
      {
        "title": "Things to Come",
        "year": 1936,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt0028358/"
      }
    ],
    "average": 6.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Leonard Nimoy": {
    "films": [
      {
        "title": "Star Trek IV: The Voyage Home",
        "year": 1986,
        "rating": 7.3,
        "source": "https://www.imdb.com/title/tt0092007/"
      }
    ],
    "average": 7.3,
    "checked": 1,
    "archiveOnly": true
  },
  "Tim Burton": {
    "films": [
      {
        "title": "Mars Attacks!",
        "year": 1996,
        "rating": 6.4,
        "source": "https://www.imdb.com/title/tt0116996/"
      }
    ],
    "average": 6.4,
    "checked": 1,
    "archiveOnly": true
  },
  "Mel Brooks": {
    "films": [
      {
        "title": "Spaceballs",
        "year": 1987,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0094012/"
      }
    ],
    "average": 7.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Paul Michael Glaser": {
    "films": [
      {
        "title": "The Running Man",
        "year": 1987,
        "rating": 6.6,
        "source": "https://www.imdb.com/title/tt0093894/"
      }
    ],
    "average": 6.6,
    "checked": 1,
    "archiveOnly": true
  },
  "Wes Ball": {
    "films": [
      {
        "title": "Kingdom of the Planet of the Apes",
        "year": 2024,
        "rating": 6.8,
        "source": "https://www.imdb.com/title/tt11389872/"
      }
    ],
    "average": 6.8,
    "checked": 1,
    "archiveOnly": true
  },
  "John Badham": {
    "films": [
      {
        "title": "WarGames",
        "year": 1983,
        "rating": 7.1,
        "source": "https://www.imdb.com/title/tt0086567/"
      }
    ],
    "average": 7.1,
    "checked": 1,
    "archiveOnly": true
  },
  "Peter Hyams": {
    "films": [
      {
        "title": "2010: The Year We Make Contact",
        "year": 1984,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0086837/"
      }
    ],
    "average": 6.7,
    "checked": 1,
    "archiveOnly": true
  },
  "Nick Castle": {
    "films": [
      {
        "title": "The Last Starfighter",
        "year": 1984,
        "rating": 6.7,
        "source": "https://www.imdb.com/title/tt0087597/"
      }
    ],
    "average": 6.7,
    "checked": 1,
    "archiveOnly": true
  }
};
