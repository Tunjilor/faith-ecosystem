// src/lib/quiz-questions-en.ts
// Checked question bank for the newer English quiz categories. The older ones
// (general, women, parables, seasonal, AI-written) live only in the database.
//
// Works like quiz-questions-es.ts: the quiz copies these rows into the Question
// table by itself (see lib/quiz-bank.ts), so editing this file is all it takes.
// Keep the two files in step when adding or fixing a question.
//
// Row format: [question, correct answer, wrong, wrong, wrong, explanation].
// The position of the correct answer is assigned in code.

type Row = readonly [string, string, string, string, string, string];

const jesus: readonly Row[] = [
  ["Who was king of Judea when Jesus was born?", "Herod the Great", "Herod Agrippa", "Pontius Pilate", "Caesar Augustus", "The wise men came to Jerusalem in the days of King Herod (Matthew 2:1–3)."],
  ["Where did Joseph take Mary and Jesus to escape King Herod?", "Egypt", "Syria", "Babylon", "Greece", "An angel warned Joseph in a dream to flee to Egypt (Matthew 2:13–15)."],
  ["How old was Jesus when his parents found him in the temple among the teachers?", "12", "7", "18", "30", "Everyone who heard him was amazed at his understanding (Luke 2:42–47)."],
  ["In which town did Jesus grow up?", "Nazareth", "Bethlehem", "Capernaum", "Bethany", "Luke calls Nazareth the place where Jesus had been brought up (Luke 4:16)."],
  ["About how old was Jesus when he began his ministry?", "30", "20", "40", "50", "Luke says he was about thirty years old (Luke 3:23)."],
  ["What came down on Jesus at his baptism?", "The Holy Spirit, like a dove", "A tongue of fire", "A crown of light", "A cloud of angels", "A voice from heaven also said, “This is my beloved Son” (Matthew 3:16–17)."],
  ["What did the devil tempt Jesus to turn into bread?", "Stones", "Sand", "Leaves", "Water", "Jesus answered that people do not live by bread alone (Matthew 4:3–4)."],
  ["What did Jesus use to feed the five thousand?", "Five loaves and two fish", "Seven loaves and a few fish", "Two loaves and five fish", "Twelve loaves and one fish", "A boy had five barley loaves and two fish (John 6:9–11). The seven loaves belong to the feeding of the four thousand."],
  ["How many baskets of leftovers were gathered after Jesus fed the five thousand?", "12", "3", "5", "7", "The disciples filled twelve baskets with the pieces (John 6:12–13)."],
  ["Which disciple walked on the water toward Jesus and then began to sink?", "Peter", "John", "Andrew", "Thomas", "Peter became afraid of the wind, and Jesus reached out and caught him (Matthew 14:28–31)."],
  ["What was Jesus doing when a great storm hit the disciples’ boat?", "Sleeping", "Teaching", "Fishing", "Rowing", "He was asleep in the stern. He woke and calmed the wind and the sea (Mark 4:37–39)."],
  ["How did four men get their paralyzed friend to Jesus in a crowded house?", "They lowered him through the roof", "They passed him through a window", "They waited until nightfall", "They asked Peter to clear the way", "They made an opening in the roof above Jesus (Mark 2:3–5)."],
  ["What did a woman who had been ill for twelve years touch to be healed?", "The edge of Jesus’ cloak", "Jesus’ hand", "Jesus’ sandals", "Jesus’ staff", "Jesus told her, “Your faith has made you well” (Luke 8:43–48)."],
  ["Whose daughter did Jesus raise by taking her hand and telling her to get up?", "Jairus’s", "Nicodemus’s", "Zacchaeus’s", "Cornelius’s", "Jairus was a synagogue leader, and his daughter was twelve (Mark 5:22–24, 41–42)."],
  ["Jesus healed ten men with leprosy. How many came back to thank him?", "One", "Two", "Five", "All ten", "The one who returned was a Samaritan (Luke 17:12–19)."],
  ["What was the name of the blind beggar near Jericho who called out, “Son of David, have mercy on me”?", "Bartimaeus", "Lazarus", "Malchus", "Simeon", "Jesus gave him his sight, and he followed Jesus on the road (Mark 10:46–52)."],
  ["What did Jesus put on the eyes of the man who was born blind?", "Mud", "Oil", "Wine", "Ashes", "Jesus then told him to wash in the pool of Siloam (John 9:6–7)."],
  ["In which town did Jesus raise a widow’s only son?", "Nain", "Cana", "Bethsaida", "Jericho", "Jesus met the funeral procession at the town gate (Luke 7:11–15)."],
  ["Whom did Jesus heal of a fever at Peter’s house?", "Peter’s mother-in-law", "Peter’s wife", "Peter’s brother", "Peter’s father", "Jesus touched her hand and the fever left her (Matthew 8:14–15)."],
  ["What was the name of the servant whose ear was cut off when Jesus was arrested?", "Malchus", "Barabbas", "Cleopas", "Rufus", "John gives his name, and Luke says Jesus healed him (John 18:10; Luke 22:50–51)."],
  ["Who came to Jesus at night and heard that a person must be born again?", "Nicodemus", "Joseph of Arimathea", "Zacchaeus", "Jairus", "Nicodemus was a Pharisee and a ruler of the Jews (John 3:1–3)."],
  ["Where did Jesus ask a Samaritan woman for a drink?", "At Jacob’s well", "At the pool of Bethesda", "At the Jordan River", "At the Sea of Galilee", "There he spoke to her about living water (John 4:5–14)."],
  ["Which two men appeared with Jesus at the transfiguration?", "Moses and Elijah", "Abraham and David", "Isaiah and Jeremiah", "Noah and Enoch", "Peter, James, and John saw them talking with Jesus (Matthew 17:1–3)."],
  ["What animal did Jesus ride when he entered Jerusalem?", "A young donkey", "A white horse", "A camel", "An ox", "The Gospels connect this with the prophecy in Zechariah 9:9 (John 12:14–15)."],
  ["Whose tables did Jesus overturn in the temple?", "The money changers’", "The priests’", "The tax collectors’", "The scribes’", "He said that his house should be a house of prayer (Matthew 21:12–13)."],
  ["In John’s Gospel, what did Jesus do for his disciples at the Last Supper?", "He washed their feet", "He gave them new robes", "He gave each one a scroll", "He anointed their heads with oil", "He told them to do the same for one another (John 13:4–5, 14–15)."],
  ["Where did Jesus pray on the night he was arrested?", "Gethsemane", "Golgotha", "Mount Tabor", "The pool of Siloam", "He prayed, “Not as I will, but as you will” (Matthew 26:36–39)."],
  ["Who was made to carry Jesus’ cross?", "Simon of Cyrene", "Joseph of Arimathea", "Simon Peter", "Simon the Zealot", "The soldiers stopped him as he was coming in from the country (Mark 15:21)."],
  ["Who asked Pilate for the body of Jesus and laid it in his own new tomb?", "Joseph of Arimathea", "Simon of Cyrene", "John", "Lazarus", "He wrapped the body in clean linen and closed the tomb with a large stone (Matthew 27:57–60)."],
  ["For how many days did Jesus appear to his followers after his resurrection?", "40", "3", "7", "50", "He appeared to them over forty days and spoke about the kingdom of God (Acts 1:3)."],
];

const heroes: readonly Row[] = [
  ["Who built the ark that survived the flood?", "Noah", "Abraham", "Enoch", "Methuselah", "Noah did everything God commanded him (Genesis 6:13–22)."],
  ["Whom did God tell to leave his country, promising to make him a great nation?", "Abraham", "Lot", "Isaac", "Esau", "He was still called Abram when God called him (Genesis 12:1–3)."],
  ["Who wrestled with a man until daybreak and was given the name Israel?", "Jacob", "Esau", "Joseph", "Judah", "Jacob would not let go until he was blessed (Genesis 32:24–28)."],
  ["What did Jacob give Joseph that showed he was his favorite son?", "A special robe", "A gold ring", "A sword", "A large flock", "His brothers saw it and hated him (Genesis 37:3–4)."],
  ["Whose dream about seven fat cows and seven thin cows did Joseph explain?", "Pharaoh’s", "Potiphar’s", "Nebuchadnezzar’s", "Abimelech’s", "Joseph said seven years of plenty would come, then seven of famine (Genesis 41:17–30)."],
  ["From what did God call to Moses at Mount Horeb?", "A burning bush", "A whirlwind", "A bright star", "A split rock", "The bush was on fire but did not burn up (Exodus 3:1–4)."],
  ["Who spoke to the people on behalf of Moses?", "Aaron, his brother", "Joshua, his assistant", "Jethro, his father-in-law", "Caleb, the spy", "Moses said he was slow of speech, so God sent Aaron to help him (Exodus 4:10–16)."],
  ["Who held up Moses’ hands during the battle against the Amalekites?", "Aaron and Hur", "Joshua and Caleb", "Nadab and Abihu", "Eldad and Medad", "Israel was winning as long as Moses’ hands were raised (Exodus 17:10–13)."],
  ["Who led Israel into the promised land after Moses died?", "Joshua", "Caleb", "Aaron", "Samuel", "God told him to be strong and courageous (Joshua 1:1–9)."],
  ["Which two spies believed Israel could enter the promised land?", "Joshua and Caleb", "Aaron and Hur", "Gideon and Barak", "Eldad and Medad", "The other ten spread fear among the people (Numbers 13:30–14:9)."],
  ["On which day did the walls of Jericho fall, after Israel had marched around the city?", "The seventh", "The third", "The twelfth", "The fortieth", "On the seventh day they went around seven times, and the people shouted (Joshua 6:3–5, 15–20)."],
  ["Which judge defeated the Midianites with only three hundred men?", "Gideon", "Samson", "Jephthah", "Ehud", "God reduced his army so Israel would know who had saved them (Judges 7:2–7)."],
  ["What did Gideon lay on the ground to ask God for a sign?", "A fleece", "A sword", "A staff", "A clay jar", "First the fleece was wet and the ground dry, then the other way around (Judges 6:36–40)."],
  ["What did Samson say would take away his strength?", "Shaving his head", "Losing his armor", "Leaving his country", "Breaking his staff", "He had been set apart to God as a Nazirite since birth (Judges 16:17)."],
  ["Which boy heard God call his name at night and first thought it was Eli?", "Samuel", "David", "Solomon", "Josiah", "Eli taught him to answer, “Speak, for your servant is listening” (1 Samuel 3:3–10)."],
  ["What did David use to bring down Goliath?", "A sling and a stone", "A bow and arrow", "A spear", "King Saul’s sword", "David had refused Saul’s armor because he was not used to it (1 Samuel 17:38–50)."],
  ["Which son of King Saul was David’s loyal friend?", "Jonathan", "Absalom", "Abner", "Joab", "Jonathan loved David as himself and made a covenant with him (1 Samuel 18:1–4)."],
  ["What did Solomon ask God for when he became king?", "An understanding heart", "A long life", "Great riches", "Victory over his enemies", "God was pleased and gave him wisdom, and riches and honor too (1 Kings 3:9–13)."],
  ["On which mountain did Elijah face the prophets of Baal?", "Mount Carmel", "Mount Sinai", "Mount Nebo", "Mount Zion", "Fire from the Lord burned up Elijah’s offering (1 Kings 18:19–39)."],
  ["What birds brought food to Elijah by the brook Cherith?", "Ravens", "Doves", "Eagles", "Quail", "They brought him bread and meat morning and evening (1 Kings 17:2–6)."],
  ["Who was taken up to heaven in a whirlwind?", "Elijah", "Elisha", "Moses", "Isaiah", "A chariot and horses of fire separated him from Elisha (2 Kings 2:11)."],
  ["Who asked for a double portion of Elijah’s spirit?", "Elisha", "Gehazi", "Obadiah", "Nathan", "Elisha then took up the cloak that had fallen from Elijah (2 Kings 2:9–14)."],
  ["Which army commander was healed after washing seven times in the Jordan?", "Naaman", "Sisera", "Joab", "Nebuzaradan", "He was angry at first, but his servants persuaded him to obey Elisha (2 Kings 5:9–14)."],
  ["Why was Daniel thrown into the lions’ den?", "He kept praying to God", "He refused the king’s food", "He broke a statue", "He tried to escape", "A new law banned prayer to anyone but the king for thirty days (Daniel 6:7–16)."],
  ["Who were thrown into the fiery furnace for refusing to worship a golden statue?", "Shadrach, Meshach, and Abednego", "Shem, Ham, and Japheth", "Gershon, Kohath, and Merari", "Eliphaz, Bildad, and Zophar", "The king saw a fourth figure walking with them in the fire (Daniel 3:19–27)."],
  ["Who led the rebuilding of Jerusalem’s walls after the exile?", "Nehemiah", "Zerubbabel", "Haggai", "Hezekiah", "The work was finished in fifty-two days (Nehemiah 2:17–18; 6:15)."],
  ["What was Nehemiah’s job in the Persian king’s court?", "Cupbearer", "Baker", "Gatekeeper", "Musician", "The king noticed his sadness and let him go to Jerusalem (Nehemiah 1:11–2:6)."],
  ["Which prophet saw the Lord on a throne and said, “Here I am. Send me!”?", "Isaiah", "Jeremiah", "Amos", "Jonah", "A seraph had touched his lips with a burning coal (Isaiah 6:1–8)."],
  ["Which prophet was lowered into a muddy cistern because of his message?", "Jeremiah", "Isaiah", "Hosea", "Micah", "A court official named Ebed-Melech had him pulled out (Jeremiah 38:6–13)."],
  ["Which cousin raised Esther and urged her to speak to the king?", "Mordecai", "Haman", "Hegai", "Ezra", "He told her she might have become queen for such a time as this (Esther 2:7; 4:13–14)."],
];

const psalmsProverbs: readonly Row[] = [
  ["In Psalm 23, beside what does the shepherd lead his sheep?", "Still waters", "A great sea", "A mountain path", "A city gate", "The psalm also speaks of green pastures (Psalm 23:2)."],
  ["In Psalm 23, where is a table prepared for me?", "In the presence of my enemies", "In the king’s palace", "On the mountaintop", "In the desert", "The verse continues, “My cup runs over” (Psalm 23:5)."],
  ["Which is the longest psalm?", "Psalm 119", "Psalm 23", "Psalm 78", "Psalm 150", "It has 176 verses, most of them about God’s word."],
  ["Which is the shortest psalm?", "Psalm 117", "Psalm 1", "Psalm 100", "Psalm 134", "It has only two verses and invites all nations to praise the Lord."],
  ["How many psalms are in the book of Psalms in most Bibles?", "150", "100", "119", "176", "They are traditionally divided into five books. Some Orthodox Bibles include one more."],
  ["In Psalm 1, what is a person who delights in God’s law compared to?", "A tree planted by streams of water", "A lamp on a stand", "A city on a hill", "An eagle in the sky", "Its leaf does not wither (Psalm 1:2–3)."],
  ["In Psalm 1, what are the wicked compared to?", "Chaff driven by the wind", "Thorns by the road", "Dry bones", "Broken jars", "Chaff is the light husk that blows away when grain is threshed (Psalm 1:4)."],
  ["According to Psalm 19, what declares the glory of God?", "The heavens", "The mountains", "The rivers", "The kings of the earth", "The psalm says the skies show the work of his hands (Psalm 19:1)."],
  ["In Psalm 119, God’s word is a lamp to my…", "Feet", "Eyes", "Hands", "Heart", "The verse adds that it is a light for my path (Psalm 119:105)."],
  ["Complete the words of Psalm 46: “Be still, and know that…”", "I am God", "I am near", "help is coming", "morning will come", "The same psalm calls God our refuge and strength (Psalm 46:1, 10)."],
  ["According to its title, Psalm 51 was written after David’s sin involving whom?", "Bathsheba", "Abigail", "Michal", "Jonathan", "The prophet Nathan had confronted him (Psalm 51; 2 Samuel 12)."],
  ["In Psalm 51, what does David ask God to create in him?", "A clean heart", "A strong arm", "A new name", "A wise tongue", "He also asks for a right spirit (Psalm 51:10)."],
  ["In Psalm 91, with what does God cover those who trust him?", "His feathers", "His cloak", "His hands", "A cloud", "The image is of a bird sheltering its young under its wings (Psalm 91:4)."],
  ["According to Psalm 121, where does my help come from?", "The Lord, who made heaven and earth", "The king and his armies", "The priests of the temple", "The wise men of the city", "The psalm says that God neither slumbers nor sleeps (Psalm 121:2–4)."],
  ["In Psalm 137, by the rivers of which place did the exiles sit and weep?", "Babylon", "Nineveh", "Damascus", "Rome", "They wept when they remembered Zion (Psalm 137:1)."],
  ["Which psalm begins with the words Jesus cried out on the cross, “My God, my God, why have you forsaken me?”", "Psalm 22", "Psalm 2", "Psalm 51", "Psalm 110", "Matthew and Mark both record this cry (Matthew 27:46; Mark 15:34)."],
  ["In Psalm 139, where does the writer say God knit him together?", "In his mother’s womb", "In a garden", "In the temple", "In a dream", "He praises God because he is wonderfully made (Psalm 139:13–14)."],
  ["In Psalm 103, how far has God removed our sins from us?", "As far as the east is from the west", "As far as the north is from the south", "As far as the sea is from the shore", "As far as the night is from the day", "The next verse compares God to a father who has compassion (Psalm 103:12–13)."],
  ["Complete the last verse of Psalms: “Let everything that has… praise the Lord.”", "breath", "strength", "a voice", "faith", "Psalm 150 calls for praise with trumpets, harps, strings, and cymbals (Psalm 150:6)."],
  ["According to its title, who prayed Psalm 90?", "Moses", "David", "Solomon", "Asaph", "Its title calls it a prayer of Moses, the man of God."],
  ["Which king is named at the beginning of the book of Proverbs?", "Solomon", "David", "Hezekiah", "Josiah", "The book opens with the proverbs of Solomon, son of David (Proverbs 1:1)."],
  ["According to Proverbs, what is the beginning of wisdom?", "The fear of the Lord", "Old age", "Many friends", "Great wealth", "Here fear means reverence and respect for God (Proverbs 9:10)."],
  ["Proverbs 3 says to trust in the Lord and not to lean on what?", "Your own understanding", "Your riches", "Your neighbors", "Your strength", "It promises that he will make your paths straight (Proverbs 3:5–6)."],
  ["Which creature does Proverbs tell the lazy person to learn from?", "The ant", "The bee", "The ox", "The eagle", "It stores its food in summer without anyone ordering it to (Proverbs 6:6–8)."],
  ["According to Proverbs 15, what turns away anger?", "A gentle answer", "A long silence", "A quick decision", "A loud voice", "The same verse warns that a harsh word stirs up anger (Proverbs 15:1)."],
  ["According to Proverbs 16, what goes before destruction?", "Pride", "Hunger", "Laughter", "Poverty", "The verse adds that a proud spirit goes before a fall (Proverbs 16:18)."],
  ["According to Proverbs 22, what is worth more than great riches?", "A good name", "A large house", "A strong army", "A long journey", "It speaks of a good reputation and the esteem of others (Proverbs 22:1)."],
  ["Proverbs says that as iron sharpens iron, …", "one person sharpens another", "fire sharpens gold", "words sharpen swords", "hunger sharpens the wise", "Good friends help each other grow (Proverbs 27:17)."],
  ["Whom does the poem at the end of Proverbs 31 praise?", "A capable, noble wife", "A brave soldier", "A generous king", "A faithful priest", "She works hard, helps the poor, and speaks with wisdom (Proverbs 31:10–31)."],
  ["In Proverbs 18, what is the name of the Lord compared to?", "A strong tower", "A deep river", "A bright star", "A narrow gate", "The righteous run to it and are safe (Proverbs 18:10)."],
];

export const QUIZ_ROWS_EN = {
  jesus,
  heroes,
  "psalms-proverbs": psalmsProverbs,
} as const;
