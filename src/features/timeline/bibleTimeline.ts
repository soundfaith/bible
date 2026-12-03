export type TimelineResource = {
  type: "youtube";
  title: string;
  description: string;
  youtubeId: string;
  duration?: string;
};

export type TimelineStory = {
  title: string;
  summary: string;
  references: string[];
  resources?: TimelineResource[];
};

export type TimelinePeriod = {
  id: string;
  title: string;
  overview: string;
  teaser: string;
  stories: TimelineStory[];
  scene: string;
  artPrompt: string;
};

export const bibleTimeline: TimelinePeriod[] = [
  {
    id: "a-world-awakened",
    title: "Beginnings",
    overview: "Creation, human freedom, violence, judgment, and a renewed beginning frame the opening chapters of Scripture.",
    teaser: "A good world begins, fractures, and receives a promise of hope.",
    scene: "creation",
    artPrompt: "First light rises over deep water and newly emerging land.",
    stories: [
      { title: "Creation", summary: "God brings the heavens, earth, and every living thing into being, blessing creation and entrusting it to humankind.", references: ["Genesis 1:1-31", "Genesis 2:1-3"] },
      { title: "Adam and Eve", summary: "God forms the first humans, gives them a garden home, and creates them for life together in his presence.", references: ["Genesis 2:4-25"] },
      { title: "The Fall and Promise of Hope", summary: "Distrust leads the humans to cross a boundary, and shame and estrangement enter their lives; in the midst of judgment, God speaks of lasting conflict between the serpent and the woman and her offspring.", references: ["Genesis 3:1-15"] },
      { title: "Leaving the Garden", summary: "The first humans leave Eden, carrying the consequences of their choice into a world of toil and separation.", references: ["Genesis 3:16-24"] },
      { title: "Cain and Abel", summary: "Jealousy turns into violence between brothers; God confronts Cain and marks him for protection.", references: ["Genesis 4:1-16"] },
      { title: "Noah and the Flood", summary: "Noah and his family pass through the flood, and God makes a covenant never again to destroy all life by flood.", references: ["Genesis 6:13-22", "Genesis 7:17-24", "Genesis 8:1-5", "Genesis 8:15-22", "Genesis 9:8-17"] },
      {
        title: "The Tower of Babel",
        summary: "Humanity seeks a name and a city reaching the heavens; God confuses their language and scatters them across the earth.",
        references: ["Genesis 11:1-9"],
        resources: [
          {
            type: "youtube",
            title: "Why Babel Still Matters",
            description: "The story of Babel is ultimately a story about identity. Humanity seeks to \"make a name\" for itself through power, achievement, and self-sufficiency. In contrast, God calls Abraham to trust Him for meaning, purpose, and significance. This brief reflection explores why the choice between Babel and trust in God remains just as relevant today.",
            youtubeId: "Spmx3l-fRbE",
            duration: "8 min",
          },
        ],
      },
    ],
  },
  {
    id: "a-promise-takes-root",
    title: "Family of the Promise",
    overview: "God's promise travels through Abraham and Sarah, Isaac, Jacob, and Joseph, becoming the story of a family that will grow into a people.",
    teaser: "A family carries God's promise through conflict, famine, and reconciliation.",
    scene: "family",
    artPrompt: "A family caravan journeys beneath a star-filled desert sky; a well and a richly colored coat recall the generations.",
    stories: [
      { title: "Abraham's Call", summary: "Abram leaves his country at God's call, carrying a promise that through him all families of the earth will be blessed.", references: ["Genesis 12:1-9"] },
      { title: "Abraham and Sarah Trust the Promise", summary: "God promises Sarah a son; despite their old age and Sarah's laughter, Isaac is born as God has said.", references: ["Genesis 17:15-19", "Genesis 18:9-15", "Genesis 21:1-7"] },
      { title: "The Binding of Isaac", summary: "Abraham's trust is tested on the mountain, where God provides a ram and Isaac's life is spared.", references: ["Genesis 22:1-14"] },
      { title: "Isaac and Rebekah", summary: "A journey to find Isaac a wife leads to Rebekah, whose welcome at the well begins the next generation of the family.", references: ["Genesis 24:10-27", "Genesis 24:58-67"] },
      { title: "Jacob and Esau", summary: "Twin brothers contend over birthright and blessing; Jacob leaves home fearing the anger of the brother he has wronged.", references: ["Genesis 25:27-34", "Genesis 27:1-29", "Genesis 27:41-45"] },
      { title: "Jacob Becomes Israel", summary: "On his way home, Jacob wrestles through the night, receives a new name, and prepares to meet Esau.", references: ["Genesis 32:22-32", "Genesis 33:1-11"] },
      { title: "Joseph Is Sold by His Brothers", summary: "Joseph's dreams and favored coat stir his brothers' envy; they sell him and deceive their father.", references: ["Genesis 37:3-11", "Genesis 37:18-36"] },
      { title: "Joseph Rises in Egypt", summary: "After slavery and imprisonment, Joseph interprets Pharaoh's dreams and is entrusted with preparing Egypt for famine.", references: ["Genesis 39:19-23", "Genesis 41:14-40", "Genesis 41:46-49"] },
      { title: "Jacob's Family Goes to Egypt", summary: "Joseph reveals himself and forgives his brothers; Jacob's household moves to Egypt to survive the famine.", references: ["Genesis 45:1-15", "Genesis 46:1-7"] },
    ],
  },
  {
    id: "freedom-and-belonging",
    title: "Freedom and Covenant",
    overview: "God hears an enslaved people, brings them out of Egypt, and forms them through a covenant at Sinai.",
    teaser: "Deliverance from Egypt leads to covenant and a shared life.",
    scene: "exodus",
    artPrompt: "A dry path opens between towering sea walls; a staff, Passover doorway, and covenant tablets signal the journey.",
    stories: [
      { title: "Israel Oppressed", summary: "A new Pharaoh subjects Israel to forced labor, but the people's cries reach God.", references: ["Exodus 1:8-14", "Exodus 2:23-25"] },
      { title: "Moses Is Called", summary: "At a bush burning without being consumed, God calls Moses to lead the people out and reveals his name.", references: ["Exodus 3:1-15"] },
      { title: "Passover and Deliverance", summary: "Israel keeps the Passover, the firstborn of Egypt die, and Pharaoh finally sends the people away.", references: ["Exodus 12:1-14", "Exodus 12:21-32"] },
      { title: "The Sea Crossing", summary: "Trapped between Pharaoh's army and the sea, Israel crosses on dry ground as the waters close behind them.", references: ["Exodus 14:10-31"] },
      { title: "The Covenant at Sinai", summary: "God calls Israel a treasured people and gives the commandments for their life together.", references: ["Exodus 19:3-8", "Exodus 20:1-17"] },
      { title: "The Golden Calf", summary: "The people turn to an idol; Moses intercedes, and God renews the covenant with Israel.", references: ["Exodus 32:1-14", "Exodus 33:12-17", "Exodus 34:4-10"] },
    ],
  },
  {
    id: "a-kingdom-under-question",
    title: "Desert Formation",
    overview: "Between Egypt and the land, Israel learns daily dependence, struggles with fear, and hears Moses' final invitation to choose life.",
    teaser: "Manna, testing, and Moses' last words shape a generation on the way.",
    scene: "wilderness",
    artPrompt: "A desert camp gathers around a water jar, manna, and a bronze serpent beneath an expansive wilderness sky.",
    stories: [
      { title: "Manna and Quail", summary: "Hungry in the wilderness, Israel receives quail in the evening and bread-like manna each morning.", references: ["Exodus 16:2-18"] },
      { title: "The Spies and the People's Fear", summary: "The scouts report on Canaan; the people lose heart and refuse to trust God's promise, bringing years of wandering.", references: ["Numbers 13:25-33", "Numbers 14:1-10", "Numbers 14:20-24", "Numbers 14:26-35"] },
      { title: "Water from the Rock", summary: "Near the end of the wilderness years, the people have no water; Moses strikes the rock and water flows, though the moment also marks a turning point for him.", references: ["Numbers 20:1-13"] },
      { title: "The Bronze Serpent", summary: "After another crisis in the wilderness, Moses raises a bronze serpent so that those who look toward it may live.", references: ["Numbers 21:4-9"] },
      { title: "Moses' Final Words and Death", summary: "Moses sets before the people the choice between life and death, sees the promised land, and dies; Joshua will lead them onward.", references: ["Deuteronomy 30:15-20", "Deuteronomy 34:1-8"] },
    ],
  },
  {
    id: "voices-for-the-road-home",
    title: "Life in the Land",
    overview: "Joshua leads Israel across the Jordan; a new generation settles in the land, lives through the time of the judges, and moves toward a monarchy.",
    teaser: "A river crossing opens into a land, a cycle of judges, and Ruth's loyalty.",
    scene: "land",
    artPrompt: "A river crossing opens toward walled towns, a stone marker, and fields ready for harvest.",
    stories: [
      { title: "Crossing the Jordan", summary: "The people cross the Jordan on dry ground as the ark leads the way, echoing their earlier passage through the sea.", references: ["Joshua 3:14-17", "Joshua 4:1-9"] },
      { title: "Jericho's Walls", summary: "Israel circles Jericho as instructed; the walls fall, and Rahab and her household are spared.", references: ["Joshua 6:12-20", "Joshua 6:22-25"] },
      { title: "Joshua's Farewell", summary: "As his life draws to a close, Joshua urges Israel to serve the Lord and renews the covenant with the people.", references: ["Joshua 24:14-24"] },
      { title: "The Judges and the Cycle", summary: "Israel repeatedly turns away, suffers oppression, cries out, and is rescued; Gideon is one of the leaders God calls.", references: ["Judges 2:6-19", "Judges 6:11-24", "Judges 7:19-22"] },
      { title: "Ruth's Loyalty", summary: "Ruth stays with Naomi, finds a home with Boaz, and becomes part of the family line of David.", references: ["Ruth 1:6-18", "Ruth 2:8-13", "Ruth 4:9-17"] },
      { title: "Samuel Hears God", summary: "The boy Samuel learns to answer God's call and grows into a prophet who will guide Israel toward its first king.", references: ["1 Samuel 3:1-20"] },
    ],
  },
  {
    id: "good-news-in-a-small-town",
    title: "The House of David",
    overview: "Saul becomes Israel's first king; David unites the tribes and receives God's promise, and Solomon builds the temple in Jerusalem.",
    teaser: "Saul, David, and Solomon shape a kingdom centered on Jerusalem.",
    scene: "kingdom",
    artPrompt: "Jerusalem rises on a ridge with a temple silhouette, a sling, and a royal crown against copper evening light.",
    stories: [
      { title: "Saul Becomes King", summary: "Israel asks for a king; Samuel warns the people, and Saul is presented as their first ruler.", references: ["1 Samuel 8:4-22", "1 Samuel 10:17-24"] },
      { title: "David and Goliath", summary: "The young David faces the Philistine champion with a sling, trusting that the battle belongs to God.", references: ["1 Samuel 16:1-13", "1 Samuel 17:32-51"] },
      { title: "David, Jerusalem, and God's Promise", summary: "David becomes king over Israel, brings the ark to Jerusalem, and receives God's promise of a lasting house.", references: ["2 Samuel 5:1-10", "2 Samuel 6:12-19", "2 Samuel 7:8-16"] },
      { title: "Solomon Asks for Wisdom", summary: "Solomon asks God for wisdom to govern the people with understanding.", references: ["1 Kings 3:5-14"] },
      { title: "Solomon Builds the Temple", summary: "Solomon builds the house of God in Jerusalem, giving the kingdom a lasting center of worship.", references: ["1 Kings 6:1-14"] },
      { title: "Solomon Dedicates the Temple", summary: "Solomon dedicates the temple and asks God to hear the prayers offered there, including those of foreigners.", references: ["1 Kings 8:22-30", "1 Kings 8:41-43"] },
      { title: "Solomon Turns from the Covenant", summary: "Solomon's later unfaithfulness leads God to announce that most of the kingdom will be torn from his house.", references: ["1 Kings 11:1-13"] },
    ],
  },
  {
    id: "love-given-to-the-end",
    title: "Two Kingdoms",
    overview: "After Solomon, the kingdom splits; prophets challenge injustice and idolatry as the northern kingdom falls and Judah's last kings face warning.",
    teaser: "A divided people hear prophetic calls before conquest reaches both kingdoms.",
    scene: "kingdoms",
    artPrompt: "Two hilltop kingdoms face one another across a ravine, with prophetic scrolls and distant Assyrian walls.",
    stories: [
      { title: "The Kingdom Divides", summary: "Rehoboam refuses to lighten the people's burden, and the northern tribes break away under Jeroboam.", references: ["1 Kings 12:12-24"] },
      { title: "Elijah on Mount Carmel", summary: "Elijah challenges the prophets of Baal before the people; fire answers, and Israel confesses the Lord as God.", references: ["1 Kings 18:17-40"] },
      { title: "Prophets Call Israel Back", summary: "Amos warns the northern kingdom that worship without justice is empty, while Hosea portrays God's persistent call to an unfaithful people.", references: ["Amos 5:10-15", "Hosea 11:1-9"] },
      { title: "Israel Falls to Assyria", summary: "Samaria falls and the northern kingdom is carried into exile after repeatedly turning away from God.", references: ["2 Kings 17:5-18"] },
      { title: "Hezekiah Prays for Jerusalem", summary: "When Assyria threatens Jerusalem, Hezekiah hears the threat, turns to God, and the city is delivered.", references: ["2 Kings 18:28-35", "2 Kings 19:1-7", "2 Kings 19:14-19", "2 Kings 19:32-37"] },
      { title: "Josiah Renews the Covenant", summary: "A scroll is found in the temple; Josiah hears its words, gathers the people, and renews the covenant.", references: ["2 Kings 22:8-20", "2 Kings 23:1-3", "2 Kings 23:21-25"] },
      { title: "Jeremiah Warns Judah", summary: "Jeremiah calls Judah to turn back before Jerusalem and the temple are destroyed.", references: ["Jeremiah 7:1-15"] },
      { title: "Jerusalem Falls to Babylon", summary: "Babylon breaches Jerusalem's walls, burns the temple, and carries many people into exile.", references: ["2 Kings 25:1-12"] },
    ],
  },
  {
    id: "morning-beyond-the-stone",
    title: "Exile and Faithfulness",
    overview: "Far from Jerusalem, the people grieve, struggle to remain faithful, and receive visions that speak of a future restoration.",
    teaser: "Songs, courage, and visions keep hope alive far from home.",
    scene: "exile",
    artPrompt: "A river in Babylon reflects distant walls while a harp, scroll, and royal signet evoke lives far from home.",
    stories: [
      { title: "Tobit and Sarah in the Assyrian Diaspora", summary: "Set among Israelites deported by Assyria generations before the Babylonian exile, Tobit and Sarah pray in distress; God sends Raphael to guide Tobias, and the family is restored to joy.", references: ["Tobit 3:7-17", "Tobit 6:1-9", "Tobit 8:4-9", "Tobit 11:7-15"] },
      { title: "Daniel Remains Faithful", summary: "Daniel and his companions remain faithful in a foreign court; later, Daniel continues to pray despite a royal decree and survives the lions' den.", references: ["Daniel 1:8-20", "Daniel 6:10-23"] },
      { title: "A Song beside Babylon's Rivers", summary: "The exiles remember Jerusalem with grief and refuse to forget the city they have lost.", references: ["Psalms 137:1-6"] },
      { title: "Ezekiel's Valley of Bones", summary: "Ezekiel sees dry bones come together and live, a sign that God can restore a people who feel beyond hope.", references: ["Ezekiel 37:1-14"] },
    ],
  },
  {
    id: "a-welcome-without-borders",
    title: "Homecoming and Renewal",
    overview: "Persian rule opens a way home; the temple and city are rebuilt, the law is heard again, and the community waits for renewal.",
    teaser: "The return brings a rebuilt temple, a renewed community, and hope for God's messenger.",
    scene: "return",
    artPrompt: "Temple stones and Jerusalem's wall rise in morning light as workers gather around a scroll.",
    stories: [
      { title: "The Return Begins", summary: "Cyrus of Persia permits the exiles to return and rebuild the house of God in Jerusalem.", references: ["Ezra 1:1-8"] },
      { title: "The Temple Is Rebuilt", summary: "The returned community restores worship, lays the temple's foundation, hears Haggai's call, and completes the house of God.", references: ["Ezra 3:1-13", "Haggai 1:1-15", "Ezra 6:14-16"] },
      { title: "Esther Risks Her Life for Her People", summary: "In the Persian court, Esther risks approaching the king; the threat against her people is overturned and their deliverance is celebrated.", references: ["Esther (Greek) 4:1-5,7-17", "Esther (Greek) 7:1-10", "Esther (Greek) 8:3-17", "Esther (Greek) 9:20-22"] },
      { title: "Ezra Returns Devoted to the Law", summary: "Ezra returns from Persia, committed to study the Law of the Lord, live it, and teach it in Israel.", references: ["Ezra 7:6-10", "Ezra 7:25-26"] },
      { title: "Nehemiah Rebuilds Jerusalem", summary: "Nehemiah calls the people to rebuild Jerusalem's broken walls despite opposition, and the work is completed.", references: ["Nehemiah 2:11-18", "Nehemiah 6:15-16"] },
      { title: "Ezra Reads the Law Aloud", summary: "Ezra reads the Law to the gathered community; the people listen, understand, and are urged to celebrate.", references: ["Nehemiah 8:1-12"] },
      { title: "Hope for God's Messenger", summary: "Malachi speaks of a messenger who will prepare the way and of a refining presence among the people.", references: ["Malachi 3:1-4"] },
    ],
  },
  {
    id: "the-maccabean-resistance",
    title: "Resistance and Hope",
    overview: "Under Greek and Seleucid rule, a crisis of faith becomes a revolt, a witness of martyrdom, and the rededication of the temple.",
    teaser: "Faithful resistance restores worship and prepares the way to the time of Jesus.",
    scene: "maccabees",
    artPrompt: "A rededicated temple lamp shines above a scroll and a family standing firm beneath a foreign ruler's shadow.",
    stories: [
      { title: "A Crisis of Faith", summary: "Greek rule reaches Jerusalem, and Antiochus tries to suppress Jewish worship and the covenant law.", references: ["1 Maccabees 1:10-15", "1 Maccabees 1:41-64"] },
      { title: "Mattathias and the Revolt", summary: "Mattathias refuses the king's commands and leads those faithful to the covenant into the hills.", references: ["1 Maccabees 2:1-28"] },
      { title: "The Seven Brothers Choose Faith", summary: "A mother and her sons endure torture rather than abandon God's law, bearing witness to hope beyond death.", references: ["2 Maccabees 7:1-14", "2 Maccabees 7:20-23"] },
      { title: "The Temple Is Rededicated", summary: "Judas Maccabeus and his companions purify the sanctuary and dedicate the altar anew.", references: ["1 Maccabees 4:36-59"] },
    ],
  },
  {
    id: "learning-to-be-one-body",
    title: "Jesus: Life, Death, and Resurrection",
    overview: "Jesus is born, announces God's reign, gathers disciples, gives his life in Jerusalem, and rises from the dead.",
    teaser: "From the first announcement to the empty tomb, Jesus' story reshapes the world.",
    scene: "galilee",
    artPrompt: "A village teacher, fishing nets, a small lamp, and a road toward Jerusalem suggest the public life of Jesus.",
    stories: [
      { title: "The Annunciation", summary: "The angel Gabriel tells Mary she will bear Jesus, and she receives the calling with trust.", references: ["Luke 1:26-38"] },
      { title: "The Birth and Presentation of Jesus", summary: "Jesus is born in Bethlehem; shepherds find him, and Simeon recognizes the child as God's promised salvation.", references: ["Luke 2:1-20", "Luke 2:22-35"] },
      { title: "Jesus Is Baptized", summary: "As Jesus prays after his baptism, the heavens open and a voice names him God's beloved Son.", references: ["Luke 3:15-22"] },
      { title: "Good News for the Poor", summary: "In Nazareth, Jesus reads Isaiah's promise of good news and declares that the Scripture is fulfilled; the crowd rejects him.", references: ["Luke 4:14-30"] },
      { title: "The First Disciples", summary: "After a remarkable catch of fish, Simon Peter and his companions leave their nets to follow Jesus.", references: ["Luke 5:1-11"] },
      { title: "A Paralytic Is Healed", summary: "Friends lower a paralyzed man through a roof; Jesus forgives him and restores his ability to walk.", references: ["Luke 5:17-26"] },
      { title: "The Transfiguration", summary: "On a mountain, Jesus' appearance changes and Moses and Elijah appear; the disciples hear that they should listen to him.", references: ["Luke 9:28-36"] },
      { title: "The Parable of the Lost Son", summary: "A father welcomes home the son who wasted his inheritance, revealing the joy of mercy and restoration.", references: ["Luke 15:11-32"] },
      { title: "Jesus Enters Jerusalem", summary: "Jesus rides into Jerusalem as the crowds praise God, marking the beginning of the final days of his ministry.", references: ["Luke 19:28-40"] },
      { title: "The Last Supper", summary: "At the Passover meal Jesus gives bread and a cup to his disciples and asks them to remember him.", references: ["Luke 22:14-23"] },
      { title: "Gethsemane", summary: "Jesus prays on the Mount of Olives, submitting to the Father's will as his disciples struggle to stay awake.", references: ["Luke 22:39-46"] },
      { title: "Trial and Crucifixion", summary: "Jesus is condemned and crucified; at his death the centurion praises God and calls him righteous.", references: ["Luke 22:66-71", "Luke 23:1-25", "Luke 23:32-49"] },
      { title: "Burial and the Empty Tomb", summary: "Joseph places Jesus in a tomb; at dawn the women find it empty and hear that Jesus is risen.", references: ["Luke 23:50-56", "Luke 24:1-12"] },
      { title: "The Road to Emmaus", summary: "The risen Jesus walks with two disciples and opens the Scriptures to them; they recognize him in the breaking of bread.", references: ["Luke 24:13-35"] },
      { title: "Jesus Appears and Ascends", summary: "Jesus comes to the gathered disciples, sends them as witnesses, and is taken up into heaven.", references: ["Luke 24:36-53"] },
    ],
  },
  {
    id: "the-story-in-our-hands",
    title: "The Church in Mission",
    overview: "The Spirit gathers a multilingual community in Jerusalem; its witness moves through Judea and beyond, across peoples and cities, to Rome.",
    teaser: "A Spirit-filled community carries the good news across borders and seas.",
    scene: "mission",
    artPrompt: "A shared table, Pentecost flame, open scroll, and a small ship point toward the Church's continuing mission.",
    stories: [
      { title: "Pentecost", summary: "The Spirit comes upon Jesus' followers; Peter proclaims the risen Jesus, and many are baptized.", references: ["Acts 2:1-13", "Acts 2:36-41"] },
      { title: "A Shared Life", summary: "The first believers learn together, pray, break bread, and share their possessions so that no one is left in need.", references: ["Acts 2:42-47"] },
      { title: "Stephen's Witness", summary: "Stephen bears witness before the council and is killed, becoming the first recorded martyr of the early Church.", references: ["Acts 7:54-60"] },
      { title: "The Witness Spreads through Judea and Samaria", summary: "Persecution scatters believers from Jerusalem; Philip proclaims the good news in Samaria and to an Ethiopian official.", references: ["Acts 8:1-4", "Acts 8:5-8", "Acts 8:26-36,38-40"] },
      { title: "Saul Becomes a Witness", summary: "On the road to Damascus, Saul encounters Jesus; Ananias welcomes him, and the persecutor begins to proclaim the faith.", references: ["Acts 9:1-22"] },
      { title: "Peter and the Gentiles", summary: "After a vision, Peter proclaims that God shows no partiality, and the Holy Spirit comes upon Gentiles who hear the message.", references: ["Acts 10:1-23", "Acts 10:34-48"] },
      { title: "The Council at Jerusalem", summary: "The apostles and elders discern whether Gentile believers must become Jews and affirm God's welcome among them.", references: ["Acts 15:6-29"] },
      { title: "Paul's Mission Spreads West", summary: "Paul and Barnabas carry the good news through the eastern Mediterranean, strengthening new communities before the mission turns toward Europe.", references: ["Acts 13:1-12", "Acts 14:8-23"] },
      { title: "Paul Proclaims Christ in Athens", summary: "In Athens, Paul begins from what his listeners know and announces the Creator who calls all people to turn toward the risen Jesus.", references: ["Acts 17:16-34"] },
      { title: "The Good News Reaches Rome", summary: "Paul's mission crosses into Macedonia, and under guard in Rome he proclaims God's kingdom openly, with no one stopping him.", references: ["Acts 16:6-15", "Acts 28:23-31"] },
    ],
  },
];
