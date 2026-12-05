// Built-in passage library. Used when the user picks a category, and as the
// fallback when the AI is unavailable. One passage per difficulty per category.
// Keep text plain ASCII so every character can be typed.

export const PASSAGE_CATEGORIES = [
  {
    value: 'technology',
    label: 'Technology',
    passages: [
      {
        difficulty: 'simple',
        text: 'A phone in your hand can do more than the big computers of the past. It can take a photo, play a song, show you a map and help you talk to a friend far away. All of this works because of small parts inside that follow simple rules very fast. When you tap the screen, the phone reads where your finger is and decides what to do next. Apps are just sets of rules written by people. Some apps help you learn, some help you work and some are only for fun. The best way to use tech is to make it work for you. Turn off the sounds you do not need, keep your files neat and take a break from the screen when your eyes feel tired. A good tool should save you time, not take it away. If you learn how your phone and computer work, you will feel calm and in control when something goes wrong. Ask questions, try new things and do not be afraid to make small mistakes while you learn.',
      },
      {
        difficulty: 'normal',
        text: 'The internet began as a small research network that linked a handful of universities. Today it connects billions of devices, from laptops and phones to watches, cars and even kitchen appliances. Every time you open a website, your device sends a request across a chain of routers that pass the message along until it reaches the right server. The server replies with the page, and the whole trip usually takes less than a second. What makes this possible is a set of shared rules called protocols. They decide how data is split into packets, how each packet finds its way, and how the pieces are put back together at the other end. Because these rules are open, anyone can build a new service on top of them. That openness is the reason the web grew so quickly. It also means we share responsibility for keeping it safe. Strong passwords, regular updates and a little caution before clicking unknown links go a long way toward protecting both you and the people you connect with.',
      },
      {
        difficulty: 'advanced',
        text: 'In 1965, Gordon Moore noticed that the number of transistors on a chip was doubling roughly every two years. That observation, later called "Moore\'s law", held for decades: a chip from 1971 had about 2,300 transistors, while modern processors carry more than 50 billion. Why does this matter? More transistors mean more work per second, lower power per task and cheaper devices for everyone. However, the trend is slowing; transistors are now only a few nanometres wide (smaller than many viruses), and physics sets hard limits on how far they can shrink. Engineers are responding in several ways: stacking chips in 3D layers, designing special processors for tasks like graphics or AI, and exploring new materials such as gallium nitride. Software matters too. A well-written program can run 10x or even 100x faster than a careless one on the same hardware. So the next leap may not come from smaller parts at all; it may come from smarter code, better design and a clearer idea of which problems are worth solving.',
      },
    ],
  },
  {
    value: 'science',
    label: 'Science',
    passages: [
      {
        difficulty: 'simple',
        text: 'Look up at the sky on a clear night and you will see many stars. Each one is a sun, and some are much bigger than ours. They look small only because they are so far away. Light from a star can take a long time to reach us, so when you look at the sky you are seeing the past. Our own sun is a star too. It gives us light and heat, and without it there would be no life on Earth. The Earth turns once each day, which is why the sun seems to rise in the east and set in the west. It also goes around the sun once each year, and that trip gives us the seasons. The moon goes around the Earth and has no light of its own. It shines because the sun lights it up. Science starts with a simple act: you look closely, you ask why, and you test your idea. Anyone can do it. All you need is a curious mind and the patience to keep asking good questions.',
      },
      {
        difficulty: 'normal',
        text: 'Every living thing is made of cells, and inside almost every cell is a long molecule called DNA. You can think of DNA as a set of instructions written in a simple four letter code. The order of those letters tells the cell which proteins to build, and proteins do most of the work in the body. They carry oxygen in the blood, help muscles move and fight off germs. When a cell divides, it copies its DNA so that each new cell gets a full set of instructions. Sometimes small changes slip in during copying. Most of these changes do nothing, a few cause problems, and once in a while one turns out to be useful. Over many generations, useful changes can spread through a population. This slow process explains how life has adapted to deserts, oceans, cold mountains and hot springs. Scientists can now read DNA quickly and cheaply, which helps doctors find the cause of rare diseases and helps farmers grow crops that need less water.',
      },
      {
        difficulty: 'advanced',
        text: 'Light travels at about 299,792 kilometres per second; nothing with mass can match it. At that speed, light from the Moon reaches us in roughly 1.3 seconds, sunlight takes about 8 minutes, and light from the nearest star (Proxima Centauri) needs over 4 years. This delay is not just a fun fact: it shapes how we explore space. A command sent to a rover on Mars can take anywhere from 3 to 22 minutes to arrive, depending on where both planets are in their orbits. As a result, rovers must make many decisions on their own: Is that rock safe to drive over? Should the arm stop moving? Engineers write careful software, test it for months, and send updates only when they are sure. Einstein showed in 1905 that the speed of light is the same for every observer, which leads to strange results; time runs slightly slower for fast-moving clocks. GPS satellites must correct for this effect (about 38 microseconds per day), or your map would drift by several kilometres daily.',
      },
    ],
  },
  {
    value: 'nature',
    label: 'Nature',
    passages: [
      {
        difficulty: 'simple',
        text: 'A forest is full of life if you stop and look. Tall trees reach up to the light, and small plants grow in the shade below. Birds build nests in the high branches, and tiny bugs live under the leaves on the ground. When a leaf falls, it does not go to waste. Worms and other small life break it down, and it turns into rich soil that feeds new plants. Rain falls on the trees and runs into streams, and those streams join to make rivers. Deer, foxes and rabbits come to drink, each at their own time of day. Trees also clean the air we breathe. They take in the air we let out and give back the air we need. A walk in the woods can make you feel calm and help you think. Listen to the wind in the leaves, watch the light move on the ground and notice how every part of the forest needs every other part. Nature works best as a team, and we are part of that team too.',
      },
      {
        difficulty: 'normal',
        text: 'The ocean covers more than two thirds of the planet, yet much of it remains unexplored. Near the surface, sunlight feeds tiny drifting plants called phytoplankton. They are too small to see on their own, but together they produce a large share of the oxygen we breathe. Small fish eat the plankton, larger fish eat the small ones, and so the food chain climbs all the way up to sharks and whales. Deeper down, the light fades and the water grows cold and dark. Even there, life finds a way. Some creatures make their own light to attract prey or find a mate, and others live near hot vents on the sea floor, feeding on chemicals instead of sunlight. Coral reefs, often called the rainforests of the sea, shelter a quarter of all marine species while covering only a tiny part of the ocean floor. Warmer water, pollution and overfishing put these places at risk, but protected areas have shown that reefs and fish can recover when given a chance.',
      },
      {
        difficulty: 'advanced',
        text: 'Mount Everest stands about 8,849 metres above sea level, yet it is still growing; the Indian plate pushes north into Asia at roughly 4 to 5 centimetres per year. That slow collision, which began around 50 million years ago, built the entire Himalayan range. Why are fossils of sea creatures found near the summit? Because the rocks at the top were once the floor of an ancient ocean (the Tethys Sea), lifted kilometres into the sky. Mountains also shape weather: moist air rising over the slopes cools, forms clouds and drops rain on one side, while the far side stays dry. This "rain shadow" explains why the Tibetan Plateau is so arid compared with the green valleys of the south. Glaciers in the range store enormous amounts of water; they feed rivers such as the Ganga, the Indus and the Brahmaputra, which together support hundreds of millions of people. As temperatures rise, many glaciers are shrinking; scientists track them with satellites, field stations and simple stakes driven into the ice.',
      },
    ],
  },
  {
    value: 'sports',
    label: 'Sports',
    passages: [
      {
        difficulty: 'simple',
        text: 'Cricket is a game of skill, but it is also a game of patience. A batter may wait a long time for the right ball, and a bowler may try the same plan over and over until it works. A good team does not give up when things go wrong. If the first few players are out early, the next ones must stay calm and build the score one run at a time. Fielders must keep their eyes on the ball and be ready to dive or run at any moment. A single catch can change the whole game. Kids play cricket in streets, parks and school grounds with a bat, a ball and a few friends. They use a wall or a stack of bricks as the stumps and make up their own rules. Some of the best players started just like that. What makes the game special is that anyone can play it and everyone can enjoy it. Win or lose, a fair game played with heart is always worth the time spent on the field.',
      },
      {
        difficulty: 'normal',
        text: 'Long distance running looks simple: put one foot in front of the other and keep going. In practice, it is a careful balance of training, rest and planning. Most runners build their weekly distance slowly, adding no more than a small amount each week so the body has time to adapt. Easy runs make up the bulk of training, because they build endurance without too much strain. Once or twice a week, faster sessions teach the heart and legs to handle a quicker pace. Rest days are just as important. Muscles grow stronger while they recover, not while they are being pushed. Food and water play a big part too. Before a long race, runners eat familiar meals and drink steadily, and during the race they take small sips rather than large gulps. The mental side may matter most of all. Breaking a long race into smaller parts, focusing on the next kilometre instead of the finish line, helps many runners stay calm when the legs start to feel heavy.',
      },
      {
        difficulty: 'advanced',
        text: 'The modern Olympic Games began in Athens in 1896 with about 241 athletes from 14 nations; by Paris 2024, more than 10,000 athletes from over 200 teams took part. The ancient games (first recorded in 776 BC) had only a single event at the start: a sprint of roughly 192 metres called the "stadion". Today the programme includes 32 sports, from athletics and swimming to skateboarding and breaking. How do athletes keep improving? Better coaching, nutrition and equipment all help; so does data. A sprinter\'s start can be measured to the nearest 0.001 seconds, and swimmers study video frame by frame to trim a few hundredths from each turn. Records still fall, but more slowly than before; the men\'s 100 m record dropped from 10.6 s in 1912 to 9.58 s in 2009. Some argue we are nearing human limits; others point out that people said the same thing before the first sub-4-minute mile in 1954. Either way, the games remain a test of preparation, nerve and timing.',
      },
    ],
  },
  {
    value: 'history',
    label: 'History',
    passages: [
      {
        difficulty: 'simple',
        text: 'Long ago, there were no books as we know them. People told stories out loud and passed them from parents to children. Later, people learned to write on clay, stone, leaves and cloth. Each book had to be copied by hand, so books were rare and only a few people could read them. Then a new way to print was made with metal letters that could be moved and used again. A page could be set up once and printed many times. Soon books were cheaper, and more people learned to read. Ideas could now move from town to town and from land to land much faster than before. Schools grew, and so did the number of people who could share what they knew. Today we can read on a screen and find a book in a few seconds, but the idea is the same. Writing lets us keep what we learn and share it with people we will never meet. Each time you read, you are talking with someone from another time and place.',
      },
      {
        difficulty: 'normal',
        text: 'The Silk Road was not a single road but a vast web of trade routes that linked China with Central Asia, India, Persia and the Mediterranean. For more than a thousand years, merchants carried silk, spices, tea, paper and precious stones across deserts and mountains, often travelling in long camel caravans for safety. Few traders covered the whole distance. Instead, goods passed from hand to hand, changing owners in busy market towns along the way. These towns grew rich and became meeting places for people of many languages and beliefs. Along with goods, the routes carried ideas. Paper making, new farming methods, music, medicine and religions spread in every direction. Travellers wrote accounts of distant cities that amazed readers back home. The routes also carried less welcome things, including disease. When sea travel became faster and cheaper, the overland routes slowly declined, but the idea behind them lives on. Trade has always been about more than buying and selling. It is how the world learns from itself.',
      },
      {
        difficulty: 'advanced',
        text: 'On 15 August 1947, India became independent after nearly 200 years of British rule; the moment followed decades of struggle by millions of people. Movements such as the Non-Cooperation Movement (1920), the Salt March (1930) and Quit India (1942) showed that peaceful mass protest could shake a powerful empire. Why did the salt protest matter so much? Salt was taxed by the colonial government, and everyone needed it; walking about 390 km to the sea at Dandi and making salt by hand turned a simple act into a national symbol. Independence also brought deep pain: Partition divided the land into two nations, displaced roughly 15 million people and cost many lives. The new republic then faced huge tasks: writing a constitution, uniting more than 500 princely states and building schools, roads and dams. The Constitution, adopted on 26 November 1949 and in force from 26 January 1950, remains one of the longest in the world; it guarantees equality, freedom of speech and the right to vote for every adult citizen.',
      },
    ],
  },
  {
    value: 'health',
    label: 'Health',
    passages: [
      {
        difficulty: 'simple',
        text: 'Good habits are built one small step at a time. You do not need to change your whole life in a day. Start with one thing, like a short walk after dinner or a glass of water when you wake up. Do it each day until it feels easy, and then add one more small habit. Sleep is one of the best things you can do for your body and mind. Try to go to bed and wake up at the same time each day, even on weekends. Put your phone away a little while before you sleep so your mind can rest. Eat more fruit and green food, and try not to skip meals. Move your body in a way you enjoy, such as dancing, cycling, playing a game or just walking with a friend. Take deep, slow breaths when you feel stressed. Talk to someone you trust when something is on your mind. Health is not about being perfect. It is about doing a little better than yesterday and being kind to yourself along the way.',
      },
      {
        difficulty: 'normal',
        text: 'Many of us spend hours each day sitting at a desk, and our bodies are not built for it. Long periods of sitting can lead to stiff shoulders, a sore back and tired eyes. The good news is that small changes make a real difference. Set up your screen so the top edge is close to eye level, keep your feet flat on the floor and let your arms rest at a comfortable angle while you type. Every half hour or so, stand up, stretch and walk for a minute or two. A simple rule for your eyes is to look at something far away for a few seconds every twenty minutes. Drinking water through the day helps you stay alert, and it also gives you a natural reason to get up. Short breaks do not waste time. Studies suggest they improve focus, so the work you do after a break is often better than the work you would have done without it. Over weeks and months, these habits add up to more energy, less pain and a clearer mind.',
      },
      {
        difficulty: 'advanced',
        text: 'How much sleep do adults really need? Most health bodies recommend 7 to 9 hours per night; teenagers need more (around 8 to 10 hours). Sleep is not one steady state: the brain cycles through light sleep, deep sleep and REM (rapid eye movement) sleep roughly every 90 minutes, about 4 to 6 times a night. Deep sleep helps the body repair muscles and supports the immune system; REM sleep is linked to memory, learning and mood. What happens when we cut back? After just one night of 4 to 5 hours, reaction times slow noticeably; some studies compare 17 to 19 hours awake to having a blood alcohol level of about 0.05%. Over months, short sleep is linked to higher risks of weight gain, heart disease and low mood. A few simple rules help: keep a fixed wake-up time (even on Sundays), get daylight in the morning, limit caffeine after 2 p.m., and keep the bedroom cool, dark and quiet. If you cannot sleep after 20 minutes, get up, read something calm, and try again later.',
      },
    ],
  },
]
