/* SPEAKING PRACTICE: all prompts and talk topics.
   This is the only file teachers need to edit. Keep the commas and quotes as they are.

   REACT sets: each prompt has
     type   : "finish" (finish the sentence), "question" (say the question), "react" (react to what you hear),
              "choose" (choose and explain), "role" (role-play)
     ctx    : short line shown on screen before the prompt (optional)
     say    : what the voice says (shown as text after the first listen)
     models : good example answers (the first ones are recorded)
   TALK cards: topic, helping questions, sentence starters.
   After you change "say" or "models", the recordings are out of date: the page then uses the device voice for
   that prompt until new recordings are made. */

window.SPEAKING = {
  times: { A1: { talk: 20, prep: 30 }, A2: { talk: 30, prep: 30 }, B1: { talk: 45, prep: 45 }, B2: { talk: 60, prep: 60 } },
  think: 10,
  pause: ["A1"],   // levels where students may pause a talk and continue (add "A2" if you like)

  react: {
    A1: [
      { id: "a1-1", title: "Me and my things", grammar: "Present simple, have got", prompts: [
        { type: "finish", say: "My favourite colour is...", models: ["My favourite colour is blue.", "My favourite colour is green, because I like trees."] },
        { type: "finish", say: "In my school bag, I have got...", models: ["In my school bag, I have got two books and a pencil case.", "In my school bag, I have got a water bottle and a sandwich."] },
        { type: "question", say: "I'm twelve.", models: ["How old are you?"] },
        { type: "question", say: "My favourite subject is art.", models: ["What is your favourite subject?", "What subject do you like?"] },
        { type: "finish", say: "On Saturdays, I usually...", models: ["On Saturdays, I usually play football.", "On Saturdays, I usually watch films with my family."] },
        { type: "react", ctx: "Your friend says:", say: "Look! I've got a new bike!", models: ["Wow, it's great! What colour is it?", "Cool! Can I see it?"] },
        { type: "question", say: "It's at eight o'clock.", models: ["What time is the film?", "When does school start?"] },
        { type: "finish", say: "I get up at...", models: ["I get up at seven o'clock.", "I get up at half past six on school days."] }
      ]},
      { id: "a1-2", title: "Food and free time", grammar: "like + -ing, can", prompts: [
        { type: "finish", say: "My favourite food is...", models: ["My favourite food is pizza.", "My favourite food is pancakes, because they are sweet."] },
        { type: "finish", say: "I like playing... but I don't like...", models: ["I like playing computer games, but I don't like running.", "I like playing tennis, but I don't like swimming."] },
        { type: "question", say: "Yes, I can. I can swim very well.", models: ["Can you swim?"] },
        { type: "question", say: "No, I don't. I don't like fish.", models: ["Do you like fish?"] },
        { type: "react", ctx: "Your friend says:", say: "I'm hungry!", models: ["Here, have an apple.", "Me too! Let's eat a sandwich."] },
        { type: "finish", say: "After school, I often...", models: ["After school, I often play with my dog.", "After school, I often do my homework and then I read."] },
        { type: "question", say: "I play the guitar.", models: ["What instrument do you play?", "Do you play an instrument?"] },
        { type: "react", ctx: "Your friend asks:", say: "Do you want to play football with me?", models: ["Yes, please! When?", "Sorry, I can't. I've got a piano lesson."] }
      ]},
      { id: "a1-3", title: "Animals and places", grammar: "There is / there are, can", prompts: [
        { type: "finish", say: "My favourite animal is... because...", models: ["My favourite animal is a dolphin, because it is clever.", "My favourite animal is a cat, because it is soft and cute."] },
        { type: "question", say: "It's got four legs and a long neck.", models: ["What does a giraffe look like?", "What animal is it?"] },
        { type: "finish", say: "In a park, there are...", models: ["In a park, there are trees and benches.", "In a park, there are lots of children and dogs."] },
        { type: "finish", say: "A bird can... but it can't...", models: ["A bird can fly, but it can't swim.", "A bird can sing, but it can't read."] },
        { type: "question", say: "It's next to the library.", models: ["Where is the café?", "Where is the bus stop?"] },
        { type: "react", ctx: "Your friend says:", say: "There's a spider on your bag!", models: ["Oh no! Can you take it off, please?", "That's OK. I like spiders."] },
        { type: "finish", say: "In my dream town, there is...", models: ["In my dream town, there is a big swimming pool.", "In my dream town, there is a zoo and a skate park."] },
        { type: "question", say: "There are three.", models: ["How many cats are there?", "How many books are there?"] }
      ]},
      { id: "a1-4", title: "What are they doing?", grammar: "Present continuous", prompts: [
        { type: "finish", ctx: "Tom is in the kitchen with eggs and a pan.", say: "Tom is...", models: ["Tom is cooking eggs.", "Tom is making breakfast."] },
        { type: "finish", ctx: "Anna is in the pool.", say: "Anna is...", models: ["Anna is swimming."] },
        { type: "question", say: "I'm reading a comic.", models: ["What are you doing?", "What are you reading?"] },
        { type: "react", ctx: "Your friend calls you and says:", say: "Hi! What are you doing?", models: ["I'm watching TV. And you?", "I'm doing my homework."] },
        { type: "finish", ctx: "It's raining. Look out of the window.", say: "People are...", models: ["People are walking with umbrellas.", "People are running home."] },
        { type: "question", say: "No, he isn't. He's sleeping.", models: ["Is he playing?", "Is your brother watching TV?"] },
        { type: "finish", ctx: "It's Saturday morning in the park.", say: "Some children are...", models: ["Some children are playing football.", "Some children are riding bikes."] },
        { type: "react", ctx: "Your friend says:", say: "Shh! The baby is sleeping.", models: ["Oh, sorry! I can be quiet.", "OK, let's play in the garden."] }
      ]}
    ],
    A2: [
      { id: "a2-1", title: "Last weekend", grammar: "Past simple", prompts: [
        { type: "finish", say: "Last weekend, I...", models: ["Last weekend, I went to the cinema with my friends.", "Last weekend, I visited my grandparents and we played cards."] },
        { type: "question", say: "I went to the cinema with my cousin.", models: ["What did you do yesterday?", "Where did you go last weekend?"] },
        { type: "question", say: "It was great! The weather was really sunny.", models: ["How was your trip?", "How was your holiday?"] },
        { type: "react", ctx: "Your friend says:", say: "Oh no, I can't find my phone!", models: ["Oh no! Where did you last see it?", "Don't worry. Let me call it, then we can hear it."] },
        { type: "finish", say: "When I was seven, I...", models: ["When I was seven, I learned to ride a bike.", "When I was seven, I had a red scooter."] },
        { type: "question", say: "No, I didn't. I stayed at home.", models: ["Did you go out yesterday?", "Did you go to the party?"] },
        { type: "react", ctx: "Your friend says:", say: "I won the drawing competition!", models: ["Congratulations! That's fantastic!", "Well done! What did you draw?"] },
        { type: "finish", say: "The best day of my holiday was when...", models: ["The best day of my holiday was when we swam in the sea.", "The best day of my holiday was when we climbed a mountain."] }
      ]},
      { id: "a2-2", title: "Plans and the future", grammar: "Going to, present continuous for plans", prompts: [
        { type: "finish", say: "This weekend, I'm going to...", models: ["This weekend, I'm going to play basketball.", "This weekend, I'm going to visit my aunt in Brno."] },
        { type: "question", say: "I'm going to be a vet.", models: ["What are you going to be?", "What job do you want to do?"] },
        { type: "react", ctx: "Your friend asks:", say: "Are you free on Friday afternoon?", models: ["Yes, I am. Why?", "Sorry, I'm not. I'm going to the dentist."] },
        { type: "finish", say: "Next summer, my family is going to...", models: ["Next summer, my family is going to travel to Croatia.", "Next summer, my family is going to stay at the cottage."] },
        { type: "question", say: "We're meeting at the bus stop at ten.", models: ["Where are we meeting?", "What time are we meeting?"] },
        { type: "role", ctx: "You are at the cinema. The person at the desk says:", say: "Hello. Which film would you like to see?", models: ["Two tickets for the seven o'clock film, please.", "Can I have one ticket for the new cartoon, please?"] },
        { type: "react", ctx: "Your friend says:", say: "It's going to rain this afternoon.", models: ["Oh no! Let's take an umbrella.", "Then let's play a board game at home."] },
        { type: "finish", say: "After school today, I'm going to...", models: ["After school today, I'm going to do my homework.", "After school today, I'm going to walk my dog."] }
      ]},
      { id: "a2-3", title: "Comparing things", grammar: "Comparatives and superlatives", prompts: [
        { type: "choose", say: "Summer or winter? Which is better and why?", models: ["Summer is better, because it's warmer and we have holidays.", "Winter is better, because I love skiing."] },
        { type: "finish", say: "A cheetah is faster than...", models: ["A cheetah is faster than a horse.", "A cheetah is faster than a car in town."] },
        { type: "question", say: "The Nile is the longest river in the world.", models: ["What is the longest river in the world?", "Which river is the longest?"] },
        { type: "finish", say: "The best thing about weekends is...", models: ["The best thing about weekends is sleeping late.", "The best thing about weekends is no homework."] },
        { type: "react", ctx: "Your friend says:", say: "Maths is the most difficult subject!", models: ["I don't agree. I think English is more difficult.", "Yes, it's hard, but I can help you."] },
        { type: "choose", say: "Books or films? Which do you like more?", models: ["I like films more, because they're more exciting.", "I like books more, because I can read them anywhere."] },
        { type: "finish", say: "My town is smaller than Prague, but...", models: ["My town is smaller than Prague, but it's quieter.", "My town is smaller than Prague, but it's greener."] },
        { type: "question", say: "Mount Everest. It's almost nine kilometres high.", models: ["What is the highest mountain in the world?"] }
      ]},
      { id: "a2-4", title: "Out and about", grammar: "Can / could for requests, everyday phrases", prompts: [
        { type: "role", ctx: "You are in a café. The waiter says:", say: "Hi there! What can I get you?", models: ["Can I have a hot chocolate, please?", "A cheese sandwich and an orange juice, please."] },
        { type: "role", ctx: "You are lost in London. You ask a person:", say: "Yes? Can I help you?", models: ["Excuse me, where is the station, please?", "Yes, please. How can I get to the museum?"] },
        { type: "role", ctx: "You are in a clothes shop. The shop assistant says:", say: "Do you want to try it on?", models: ["Yes, please. Where are the changing rooms?", "No, thank you. How much is it?"] },
        { type: "react", ctx: "Your teacher says:", say: "You're late again!", models: ["I'm sorry. I missed the bus.", "Sorry. I'm going to get up earlier tomorrow."] },
        { type: "question", say: "It's twelve pounds fifty.", models: ["How much is it?", "How much are the tickets?"] },
        { type: "role", ctx: "You are at the station. The ticket seller says:", say: "Single or return?", models: ["A return ticket to Oxford, please.", "Single, please."] },
        { type: "react", ctx: "A friend's mum says:", say: "Would you like some more cake?", models: ["Yes, please. It's delicious!", "No, thank you. I'm full."] },
        { type: "question", say: "Go straight on and turn left at the bank.", models: ["How do I get to the park?", "Where is the post office?"] }
      ]}
    ],
    B1: [
      { id: "b1-1", title: "Experiences", grammar: "Present perfect, past simple", prompts: [
        { type: "question", say: "I've been learning the guitar for two years.", models: ["How long have you been learning the guitar?", "How long have you played the guitar?"] },
        { type: "finish", say: "I've never... but I'd love to.", models: ["I've never been on a plane, but I'd love to.", "I've never seen the sea in winter, but I'd love to."] },
        { type: "question", say: "Yes, twice. The first time was in Italy.", models: ["Have you ever been abroad?", "Have you ever eaten real Italian pizza?"] },
        { type: "react", ctx: "Your friend says:", say: "I've just finished my project!", models: ["Well done! How long did it take you?", "Great! Can I have a look?"] },
        { type: "finish", say: "The most exciting thing I've ever done is...", models: ["The most exciting thing I've ever done is a rafting trip.", "The most exciting thing I've ever done is singing on a stage."] },
        { type: "question", say: "Since September.", models: ["How long have you been at this school?", "How long have you had your dog?"] },
        { type: "react", ctx: "Your friend says:", say: "I didn't get into the school team.", models: ["I'm sorry to hear that. You can try again next year.", "That's a shame. Let's practise together."] },
        { type: "choose", say: "Is it better to travel by train or by plane? Why?", models: ["I prefer trains, because you can look out of the window and they're better for the planet.", "Planes are better for long trips, because they're much faster."] }
      ]},
      { id: "b1-2", title: "Opinions", grammar: "Giving reasons, should", prompts: [
        { type: "choose", say: "Cats or dogs? Say which and why.", models: ["I prefer dogs, because they are friendly and you can take them for walks.", "Cats, because they're independent and easy to look after."] },
        { type: "react", ctx: "Your friend says:", say: "I think school should start at ten o'clock.", models: ["I agree! We'd be less tired.", "I'm not sure. Then we'd finish too late."] },
        { type: "finish", say: "Young people should... because...", models: ["Young people should do more sport, because it's good for their health.", "Young people should read more, because it helps them think."] },
        { type: "choose", say: "Living in a city or in the countryside? Which is better?", models: ["The city is better for teenagers, because there's more to do.", "The countryside, because it's quieter and the air is cleaner."] },
        { type: "react", ctx: "Your friend says:", say: "Computer games are a waste of time.", models: ["Not always. Some games help you learn and think fast.", "Maybe, if you play all day. But a little is fine."] },
        { type: "finish", say: "One thing I would change about my town is...", models: ["One thing I would change about my town is the number of cycle paths.", "One thing I would change about my town is the park. It needs more trees."] },
        { type: "choose", say: "Is it better to have one best friend or lots of friends?", models: ["One best friend, because you can tell them everything.", "Lots of friends, because you never feel lonely."] },
        { type: "react", ctx: "Your friend says:", say: "I'm thinking of giving up the piano.", models: ["Really? Why? You're so good at it!", "If you don't enjoy it, maybe you should try something new."] }
      ]},
      { id: "b1-3", title: "If...", grammar: "First and second conditional", prompts: [
        { type: "finish", say: "If it rains tomorrow, we'll...", models: ["If it rains tomorrow, we'll stay at home and watch a film.", "If it rains tomorrow, we'll go to the museum."] },
        { type: "finish", say: "If I could fly, I would...", models: ["If I could fly, I would visit Japan for lunch.", "If I could fly, I would never be late for school."] },
        { type: "question", say: "I'd buy a house for my family.", models: ["What would you do if you won a million?", "What would you buy if you were rich?"] },
        { type: "react", ctx: "Your friend says:", say: "If I don't pass the test, my parents will be angry.", models: ["Don't worry. Let's study together this evening.", "You'll be fine. You've practised a lot."] },
        { type: "finish", say: "If I were a teacher for one day, I would...", models: ["If I were a teacher for one day, I would take the class outside.", "If I were a teacher for one day, I would give no homework."] },
        { type: "question", say: "I'd go to Australia to see the kangaroos.", models: ["Where would you go if you could go anywhere?"] },
        { type: "finish", say: "If you eat too many sweets,...", models: ["If you eat too many sweets, you'll get a stomach ache.", "If you eat too many sweets, your teeth will hurt."] },
        { type: "choose", say: "If you could have one superpower, what would it be and why?", models: ["I'd choose being invisible, so I could go anywhere.", "I'd like to speak every language, so I could talk to everyone."] }
      ]},
      { id: "b1-4", title: "Problems and advice", grammar: "Should, could, why don't you", prompts: [
        { type: "react", ctx: "Your friend says:", say: "I can't sleep before tests.", models: ["Why don't you read a book before bed instead of using your phone?", "You should go to bed earlier and not drink cola in the evening."] },
        { type: "react", ctx: "Your friend says:", say: "I forgot my lunch at home.", models: ["Don't worry, you can have half of my sandwich.", "You could buy something in the canteen."] },
        { type: "react", ctx: "Your friend says:", say: "My little brother keeps breaking my things.", models: ["You could put your things on a high shelf.", "Why don't you talk to your parents about it?"] },
        { type: "role", ctx: "You call a sports centre. The receptionist says:", say: "Good afternoon, Sports Centre. How can I help?", models: ["Hello, I'd like to book a tennis court for Saturday morning.", "Hi, could you tell me what time the pool opens?"] },
        { type: "react", ctx: "Your friend says:", say: "I want to learn to cook, but I don't know where to start.", models: ["You could start with easy things, like pancakes.", "Why don't you watch some videos and cook with your mum or dad?"] },
        { type: "role", ctx: "You bought headphones, but they don't work. The shop assistant says:", say: "Hello, what seems to be the problem?", models: ["I bought these headphones yesterday, but they don't work. Could I change them?", "These don't work. Can I have my money back, please?"] },
        { type: "react", ctx: "Your friend says:", say: "Everyone in my class has a smartwatch except me.", models: ["That doesn't matter. You don't need one to be cool.", "You could save your pocket money if you really want one."] },
        { type: "react", ctx: "Your friend says:", say: "I said something silly and now my friend is upset.", models: ["You should say sorry. Good friends understand.", "Why don't you send her a nice message?"] }
      ]}
    ],
    B2: [
      { id: "b2-1", title: "Debate", grammar: "Opinions, linking words", prompts: [
        { type: "choose", say: "Should homework be banned? Give one reason.", models: ["I don't think it should be banned completely, because a little practice helps you remember, but it shouldn't take all evening.", "Yes, because students need time to rest and do hobbies."] },
        { type: "react", ctx: "A classmate says:", say: "Social media does more harm than good.", models: ["I partly agree. It can make people anxious, but it also helps us stay in touch.", "I don't think so. It depends on how you use it."] },
        { type: "choose", say: "Should mobile phones be allowed in class?", models: ["Only for learning. Otherwise they're too distracting.", "No, because even when they're silent, people keep checking them."] },
        { type: "finish", say: "The main advantage of online learning is..., whereas the main disadvantage is...", models: ["The main advantage of online learning is flexibility, whereas the main disadvantage is that you miss your friends.", "The main advantage of online learning is that you can work at your own speed, whereas the main disadvantage is that it's easy to get distracted."] },
        { type: "react", ctx: "A classmate says:", say: "Zoos should be closed.", models: ["I see your point, but good zoos protect endangered animals.", "I agree, unless they're really helping animals survive."] },
        { type: "choose", say: "Is it better to be famous or to be rich? Explain.", models: ["Rich, definitely. Fame means you lose your privacy.", "Neither, really, but fame lets you help others if you use it well."] },
        { type: "finish", say: "Although many people think teenagers are lazy,...", models: ["Although many people think teenagers are lazy, most of us have school, hobbies and jobs at home.", "Although many people think teenagers are lazy, we're often just tired from studying."] },
        { type: "react", ctx: "A classmate says:", say: "Everyone should learn to code at school.", models: ["It's a useful skill, but not everyone wants to work with computers.", "Absolutely. It teaches you to think logically."] }
      ]},
      { id: "b2-2", title: "Imagine and wish", grammar: "Second and third conditional, wish", prompts: [
        { type: "finish", say: "If I had been born a hundred years ago, I would...", models: ["If I had been born a hundred years ago, I would have walked to school.", "If I had been born a hundred years ago, I would never have used a phone."] },
        { type: "react", ctx: "A classmate says:", say: "If I had more time, I would learn Japanese.", models: ["That sounds great! Maybe you could start with ten minutes a day.", "Why don't you try an app on the bus?"] },
        { type: "finish", say: "I wish I could...", models: ["I wish I could play the piano.", "I wish I could travel back in time to see the dinosaurs."] },
        { type: "question", say: "I would have taken the train instead.", models: ["What would you have done if you had missed the plane?"] },
        { type: "finish", say: "If I hadn't started learning English,...", models: ["If I hadn't started learning English, I wouldn't understand my favourite songs.", "If I hadn't started learning English, I couldn't talk to people when I travel."] },
        { type: "react", ctx: "Your friend says:", say: "I wish I hadn't eaten all that ice cream.", models: ["Oh dear! Would you like some water?", "Well, it's too late now. Next time, share it with me!"] },
        { type: "choose", say: "If you could meet any person from history, who would it be and why?", models: ["Marie Curie, because I'd like to ask her how she kept going.", "Leonardo da Vinci, because he was interested in everything."] },
        { type: "finish", say: "The world would be a better place if...", models: ["The world would be a better place if people listened to each other more.", "The world would be a better place if we wasted less food."] }
      ]},
      { id: "b2-3", title: "What happened?", grammar: "Past tenses, past perfect, reporting", prompts: [
        { type: "question", say: "It was built more than four thousand years ago.", models: ["How old is Stonehenge?", "When was Stonehenge built?"] },
        { type: "finish", say: "When I got to the station, the train had already...", models: ["When I got to the station, the train had already left.", "When I got to the station, the train had already gone, so I took a bus."] },
        { type: "react", ctx: "Your friend says:", say: "Guess what! My cousin was chosen for the national team!", models: ["No way! That's amazing! When did she find out?", "Wow, you must be really proud of her."] },
        { type: "question", say: "She told me she was going to move to Canada.", models: ["What did your friend tell you?", "What did she say?"] },
        { type: "finish", say: "I was walking home when suddenly...", models: ["I was walking home when suddenly a dog ran out of a garden.", "I was walking home when suddenly it started to snow."] },
        { type: "react", ctx: "Your friend says:", say: "I'd been waiting for an hour before I realised the shop was closed.", models: ["Oh no! Didn't anyone tell you?", "What a waste of time! You must have been so annoyed."] },
        { type: "choose", say: "Tell me about a time something went wrong, but it ended well. You can make it up.", models: ["Once we got lost on a hike, but we found a wonderful lake.", "Our car broke down on holiday, but a kind farmer helped us."] },
        { type: "finish", say: "The teacher asked us whether...", models: ["The teacher asked us whether we had finished the task.", "The teacher asked us whether we wanted to go on a trip."] }
      ]},
      { id: "b2-4", title: "Tricky situations", grammar: "Polite language, modals", prompts: [
        { type: "role", ctx: "You ordered a vegetarian meal, but you got chicken. The waiter says:", say: "Is everything all right with your meal?", models: ["I'm sorry, but I ordered the vegetarian option. Could you change it, please?", "Actually, there seems to be a mistake. I asked for the vegetable curry."] },
        { type: "react", ctx: "A classmate says:", say: "Could you lend me your notes? I was ill last week.", models: ["Of course. I'll bring them tomorrow.", "Sure, but I need them back by Friday for the test."] },
        { type: "role", ctx: "Your neighbour is playing loud music at night. You knock and they say:", say: "Oh, hi. What's up?", models: ["Sorry to bother you, but could you turn the music down a bit? I've got an exam tomorrow.", "Hi! Would you mind making it a bit quieter? I can't sleep."] },
        { type: "react", ctx: "Your friend says:", say: "You must have forgotten my birthday!", models: ["Oh no, I'm so sorry! Let me make it up to you.", "I didn't forget! Your present is coming tomorrow."] },
        { type: "role", ctx: "At the airport, the check-in assistant says:", say: "I'm afraid your bag is two kilos over the limit.", models: ["Oh! Could I take some things out and carry them?", "How much would it cost to pay for the extra weight?"] },
        { type: "react", ctx: "A friend says:", say: "Can you keep a secret?", models: ["Of course, as long as nobody is in danger.", "Sure. What is it?"] },
        { type: "role", ctx: "A tourist stops you in Prague and says:", say: "Excuse me, could you recommend somewhere to eat near here?", models: ["Sure! There's a nice place just round the corner that serves Czech food.", "Of course. If you go down this street, there's a great café on the left."] },
        { type: "react", ctx: "Your friend says:", say: "You shouldn't have told everyone about my test results.", models: ["You're right. I'm really sorry. It won't happen again.", "I'm sorry, I didn't realise it was private."] }
      ]}
    ]
  },

  /* DESCRIBE: picture tasks. pic = a file in the pictures folder (without .svg). B2 can compare two pictures (pics). */
  describe: {
    A1: [
      { pic: "park", title: "In the Park", help: ["What can you see?", "What colour is it?", "What is the weather like?"], start: ["In this picture I can see...", "There is a... There are...", "It's sunny."] },
      { pic: "beach", title: "At the Beach", help: ["How many people are there?", "What is in the sea?", "What is the weather like?"], start: ["There are... people.", "In the sea there is...", "It's hot and sunny."] },
      { pic: "kitchen", title: "In the Kitchen", help: ["Who can you see?", "What is the cat doing?", "What else can you see?"], start: ["I can see a man and a girl.", "The cat is...", "There is a..."] },
      { pic: "classroom", title: "In the Classroom", help: ["What is on the board?", "What is the teacher doing?", "What is the boy doing?"], start: ["On the board there is...", "The teacher is...", "One boy is sleeping!"] },
      { pic: "snow", title: "In the Mountains", help: ["What is the weather like?", "What can you see?", "What are the children wearing?"], start: ["It's snowing.", "There is a snowman.", "The children are wearing hats."] },
      { pic: "rain", title: "A Rainy Day", help: ["What is the weather like?", "What colour is the bus?", "What is the girl doing?"], start: ["It's raining.", "The bus is...", "The girl is..."] }
    ],
    A2: [
      { pic: "park_busy", title: "In the Park", help: ["Where are the people?", "What are they doing?", "Would you like to be there? Why?"], start: ["The picture shows...", "On the left, a boy is...", "In the middle..."] },
      { pic: "market_busy", title: "At the Market", help: ["What can people buy?", "What is the woman doing?", "Who is riding a bike?"], start: ["This is a market in a town.", "People are buying...", "On the right, a man is..."] },
      { pic: "station_busy", title: "At the Station", help: ["What can you see on the board?", "Why is the woman running?", "What is the man with the red case doing?"], start: ["The people are at a station.", "The train to Oxford is...", "I think the woman is late."] },
      { pic: "rain_busy", title: "A Rainy Day", help: ["What is the weather like?", "Which people have got umbrellas?", "What is the girl in yellow doing?"], start: ["It's a rainy day in town.", "Two people have got umbrellas.", "The girl is jumping in a puddle."] },
      { pic: "kitchen_busy", title: "In the Kitchen", help: ["What are they making?", "What time is it?", "What is the weather like outside?"], start: ["I think they are making...", "The clock says...", "Outside it's..."] },
      { pic: "snow_busy", title: "In the Mountains", help: ["What are the children doing?", "Where is the house?", "Do you like winter? Why?"], start: ["The children are...", "Behind them there is...", "I like winter because..."] }
    ],
    B1: [
      { pic: "airport", title: "At the Airport", help: ["Where is it? What can you see?", "What is happening in different parts of the picture?", "How are the people feeling? How do you know?", "What do you think will happen next?"], start: ["In this picture I can see...", "It looks like... because...", "On the left / On the right...", "I think he/she feels... because...", "Before this, maybe..."] },
      { pic: "party", title: "At a Party", help: ["What can you see and what is happening?", "What is the atmosphere like?", "Is anything going wrong?", "What do you think will happen in a few minutes?"], start: ["In this picture I can see...", "It looks like... because...", "On the left / On the right...", "I think he/she feels... because...", "Before this, maybe..."] },
      { pic: "museum", title: "In the Museum", help: ["Where are they? What can you see?", "What are the different people doing?", "How do they feel? How do you know?", "What would you do here?"], start: ["In this picture I can see...", "It looks like... because...", "On the left / On the right...", "I think he/she feels... because...", "Before this, maybe..."] },
      { pic: "cafe", title: "At a Café", help: ["Describe the place and the people.", "What is happening in different parts of the picture?", "How do the people feel?", "What happened just before this moment?"], start: ["In this picture I can see...", "It looks like... because...", "On the left / On the right...", "I think he/she feels... because...", "Before this, maybe..."] },
      { pic: "station_busy", title: "At the Station", help: ["Describe the people and what they are doing.", "How do you think they feel? Why?", "What might happen next?"], start: ["In the foreground there's...", "She looks as if she's...", "Maybe..."] },
      { pic: "classroom_busy", title: "In the Classroom", help: ["Describe the room.", "What is each student doing?", "How do they feel? Why?"], start: ["The picture shows a classroom with...", "The girl in the middle seems...", "One of them might..."] },
      { pic: "market_busy", title: "At the Market", help: ["Describe the place.", "What are people buying or doing?", "Is this a good place to spend Saturday? Why?"], start: ["It looks like a town square on a sunny day.", "Some people are...", "I'd enjoy it because..."] },
      { pic: "beach_busy", title: "At the Beach", help: ["Describe the people and the weather.", "What is happening in different parts of the picture?", "What would you do there?"], start: ["It's a hot summer day.", "On the left..., while on the right...", "If I were there, I'd..."] },
      { pic: "rain_busy", title: "A Rainy Day", help: ["Describe the weather and the street.", "How do different people react to the rain?", "Do you like rainy days?"], start: ["It's pouring with rain.", "While some people..., others...", "Personally, I..."] },
      { pic: "snow_busy", title: "In the Mountains", help: ["Describe the place.", "What are people doing?", "Does anybody need help? What do you suggest people do?", "What are the good and bad sides of a winter holiday?"], start: ["The picture shows a snowy mountain area.", "Some people are skiing, while...", "The best thing about winter holidays is..."] }
    ],
    B2: [
      { pic: "festival", title: "At a Festival", help: ["What can you see? Where could this be?", "Describe the atmosphere.", "How are the people feeling? Is everybody happy?", "What might happen next?", "What are the pros and cons of events like this?"], start: ["The picture shows...", "Judging by..., I'd say this is...", "He/She must be feeling... because...", "It looks as if...", "I imagine that earlier..., and later..."] },
      { pic: "moving", title: "Outside a House", help: ["What is happening in the picture?", "How do the different people feel?", "What do you think happened before this moment?", "What will happen next?", "How does it feel to start somewhere new?"], start: ["The picture shows...", "Judging by..., I'd say this is...", "He/She must be feeling... because...", "It looks as if...", "I imagine that earlier..., and later..."] },
      { pic: "airport", title: "At the Airport", do: "Guess what is going on in the picture. Who are the people? What happened before, and what will happen next? Say why you think so.", help: ["Choose three people. Who are they and where are they going?", "What might have happened before?", "How are they feeling?", "How will the day end for them?"], start: ["The woman on the right might be...", "The man on the chairs must have...", "I imagine that...", "By the evening, they will probably..."] },
      { pics: ["party", "festival"], title: "Compare: At a Party / At a Festival", help: ["Compare the places, people and atmosphere.", "What could go wrong in each situation?", "Which would you prefer and why?"], start: ["Both pictures show..., but...", "Whereas the first picture..., the second...", "Personally, I'd rather..., because..."] },
      { pics: ["park_busy", "rain_busy_real"], title: "Compare: In the Park / A Rainy Day", help: ["How are the pictures similar and different?", "How does the weather change what people do?", "Which day would you prefer and why?"], start: ["Both pictures show people outdoors, but...", "Whereas in the first picture..., in the second...", "Given the choice, I'd..."] },
      { pics: ["beach_busy_real", "snow_busy_real"], title: "Compare: At the Beach / In the Mountains", help: ["Compare the places and activities.", "What are the advantages of each?", "Which holiday is better for a family?"], start: ["The first picture shows..., while the second...", "One advantage of... is...", "On balance, I think..."] },
      { pics: ["market_busy_real", "station_busy_real"], title: "Compare: At the Market / At the Station", help: ["Compare the atmosphere in the two places.", "How might the people be feeling?", "Do you like busy places?"], start: ["Both places are busy, but the atmosphere is...", "The people at the market seem..., whereas...", "I'm the kind of person who..."] },
      { pics: ["kitchen_busy", "classroom_busy_real"], title: "Compare: In the Kitchen / In the Classroom", help: ["What are people doing in each picture?", "What is the best way to learn a practical skill?", "What should schools teach more of?"], start: ["In the first picture..., whereas in the second...", "I'd say the best way is...", "Schools should definitely teach..."] },
      { pic: "station_busy_real", title: "At the Station", do: "Guess what is going on in the picture. Who are the people? What happened before, and what will happen next? Say why you think so.", help: ["Who are these people? Where are they going?", "What might have happened before?", "What will happen next?"], start: ["The man on the left could be...", "She must have..., because...", "I imagine that..."] },
      { pic: "classroom_busy_real", title: "In the Classroom", do: "Guess what is going on in the picture. Who are the people? What happened before, and what will happen next? Say why you think so.", help: ["What is going on in this lesson?", "How do the pupils feel? Why?", "What might happen tomorrow?"], start: ["It looks as though...", "He may have been...", "If I were the teacher, I'd..."] }
    ]
  },

  talk: {
    A1: [
      { topic: "At the zoo", help: ["What animals can you see?", "What are they like?", "Which animal do you like best?"], start: ["At the zoo I can see...", "The... is big/small/funny.", "I like the... best."] },
      { topic: "My breakfast", help: ["What do you eat?", "What do you drink?", "How do you make it?"], start: ["For breakfast I have...", "I drink...", "First I..."] },
      { topic: "My favourite place at home", help: ["Where is it?", "What is there?", "What do you do there?"], start: ["My favourite place is...", "There is a...", "I like it because..."] },
      { topic: "My crazy pet: half one animal, half another", help: ["Which two animals?", "What does it look like?", "What can it do?"], start: ["My pet is half... and half...", "It has got...", "It can..."] },
      { topic: "A pet I want", help: ["What animal is it?", "What does it look like?", "What does it eat?"], start: ["I want a...", "It is...", "Its name is..."] },
      { topic: "My pet (or a pet I know)", help: ["What is it?", "What colour is it?", "What can it do?"], start: ["I've got a... / My friend has got a...", "It's...", "It can..."] },
      { topic: "My best friend", help: ["What does he or she look like?", "What do you do together?", "Why do you like him or her?"], start: ["My best friend is called... (first name only)", "We like...", "He/She is..."] },
      { topic: "My favourite food", help: ["What is it?", "When do you eat it?", "Why do you like it?"], start: ["My favourite food is...", "I eat it...", "It's..."] },
      { topic: "My dream bedroom", help: ["What is in it?", "What colour is it?", "What do you do there?"], start: ["In my dream bedroom there is...", "There are...", "The walls are..."] },
      { topic: "My favourite animal", help: ["What does it look like?", "Where does it live?", "What does it eat?"], start: ["My favourite animal is...", "It lives...", "It eats..."] },
      { topic: "A great birthday party", help: ["Where is it?", "Who comes?", "What do you eat and do?"], start: ["The party is at...", "We eat...", "We play..."] },
      { topic: "My favourite sport or game", help: ["What is it?", "Where do you play it?", "Who do you play with?"], start: ["I like...", "I play it...", "I play with..."] },
      { topic: "My school bag", help: ["What is in it?", "What colour is it?", "Is it heavy?"], start: ["In my bag there is...", "There are...", "My bag is..."] },
      { topic: "My favourite season", help: ["What is the weather like?", "What do you wear?", "What do you do?"], start: ["My favourite season is...", "It is...", "I wear..."] },
      { topic: "My weekend", help: ["What do you do on Saturday?", "And on Sunday?", "What is the best part?"], start: ["On Saturday I...", "On Sunday I...", "The best part is..."] },
      { topic: "A superhero I invent", help: ["What is his or her name?", "What can he or she do?", "What does he or she wear?"], start: ["My superhero is called...", "He/She can...", "He/She wears..."] }
    ],
    A2: [
      { topic: "My hobby", help: ["What is it?", "When did you start?", "Why do you like it?"], start: ["My hobby is...", "I started when...", "I like it because..."] },
      { topic: "Things I did this week", help: ["What did you do at school?", "What did you do after school?", "What was the best thing?"], start: ["On Monday I...", "After school I...", "The best thing was..."] },
      { topic: "When I was little, I was scared of...", help: ["What were you scared of?", "Why?", "Are you scared of it now?"], start: ["When I was little, I was scared of...", "I didn't like it because...", "Now I..."] },
      { topic: "An advert for my favourite snack", help: ["What is it?", "What does it taste like?", "Why should people buy it?"], start: ["Are you hungry? Try...!", "It's crunchy/sweet/...", "Buy it today!"] },
      { topic: "Three ways to eat a biscuit", help: ["What is the first way?", "And the second and third?", "Which way is the best?"], start: ["First, you can...", "Another way is to...", "My favourite way is..."] },
      { topic: "Sell us the T-shirt you are wearing", help: ["What does it look like?", "Why is it great?", "How much is it?"], start: ["Look at this fantastic T-shirt!", "It's...", "It's only... today!"] },
      { topic: "A tourist day in a town I know", help: ["What can tourists see?", "Where can they eat?", "What can they buy?"], start: ["Tourists can visit...", "For lunch, they can...", "Don't forget to..."] },
      { topic: "A place I would like to visit", help: ["Where is it?", "How do you get there?", "What can you do there?"], start: ["I'd like to visit...", "It's in...", "You can..."] },
      { topic: "A day at the seaside", help: ["What did you see?", "What did you eat?", "Was it fun?"], start: ["Last summer we went...", "We saw...", "It was..."] },
      { topic: "My favourite film or game", help: ["What is it about?", "Who is your favourite character?", "Why do you like it?"], start: ["My favourite film is...", "It's about...", "I like it because..."] },
      { topic: "A useful invention", help: ["What is it?", "How does it help people?", "Do you use it?"], start: ["I think the most useful invention is...", "It helps people...", "I use it when..."] },
      { topic: "My plans for the summer", help: ["Where are you going to go?", "Who with?", "What are you going to do?"], start: ["This summer I'm going to...", "We're going to...", "I'm looking forward to..."] },
      { topic: "A perfect school day", help: ["What lessons are there?", "What do you eat for lunch?", "What do you do after school?"], start: ["On a perfect school day...", "First we have...", "For lunch there is..."] },
      { topic: "A funny day (you can make it up)", help: ["Where were you?", "What happened?", "How did people react?"], start: ["One day I was...", "Suddenly...", "Everyone laughed because..."] },
      { topic: "My favourite season and why", help: ["What is the weather like?", "What do you do then?", "What don't you like about the other seasons?"], start: ["I love... because...", "In... I usually...", "I don't like... because..."] },
      { topic: "A famous person I like", help: ["Who is he or she?", "What does he or she do?", "Why do you like him or her?"], start: ["I really like...", "He/She is a...", "I like him/her because..."] },
      { topic: "A city or town I know", help: ["Where is it?", "What can you see there?", "What is good or bad about it?"], start: ["I know... quite well.", "There is a...", "The best thing about it is..."] }
    ],
    B1: [
      { topic: "The best excuse for not doing your homework", help: ["What is your excuse?", "What happened (make it up!)?", "Would your teacher believe you?"], start: ["You won't believe what happened...", "First... and then...", "I hope my teacher believes me, because..."] },
      { topic: "If I were in charge of school lunches", help: ["What would you serve?", "What would you never serve?", "Would it be healthy?"], start: ["If I were in charge, I'd...", "There would never be...", "It would be healthy because..."] },
      { topic: "Stuck on a desert island", help: ["What would you do first?", "What three things would you want?", "How would you get home?"], start: ["The first thing I'd do is...", "I'd want..., ... and...", "To get home, I'd..."] },
      { topic: "Would you go to Mars?", help: ["Why or why not?", "What would you miss on Earth?", "What would you take with you?"], start: ["I would/wouldn't go to Mars, because...", "I'd really miss...", "I'd take..."] },
      { topic: "A puppy-sized elephant or an elephant-sized puppy?", help: ["Which one would you choose?", "What would be good about it?", "What problems might you have?"], start: ["I'd definitely choose...", "The best thing would be...", "The only problem is..."] },
      { topic: "You are a mad scientist: present your new invention", help: ["What is it called?", "What does it do?", "Who needs it?"], start: ["Ladies and gentlemen, this is...", "It can...", "It's perfect for people who..."] },
      { topic: "Films on TV: in English or dubbed into Czech?", help: ["What do you prefer?", "What are the advantages of each?", "Does it help you learn English?"], start: ["I prefer... because...", "The advantage of... is...", "Watching in English helps me..."] },
      { topic: "School uniforms: yes or no?", help: ["Give two reasons.", "What do other people think?", "What is your decision?"], start: ["In my opinion...", "On the one hand... on the other hand...", "All in all..."] },
      { topic: "Life 100 years ago", help: ["School", "Free time", "Would you like to live then?"], start: ["A hundred years ago, children...", "They didn't have...", "I wouldn't like to live then because..."] },
      { topic: "A job I would like to try for a day", help: ["What is it?", "What would you do?", "What might be difficult?"], start: ["I'd love to be a... for a day.", "I would...", "The hardest part would be..."] },
      { topic: "The best way to spend a free afternoon", help: ["Outside or inside?", "Alone or with friends?", "Why?"], start: ["For me, the best way is...", "I'd rather... than...", "It's relaxing because..."] },
      { topic: "An amazing place I have heard about", help: ["Where is it?", "What is special about it?", "Would you like to go there?"], start: ["I've heard about...", "What makes it special is...", "I'd like to go there because..."] },
      { topic: "Should children have pocket money?", help: ["Advantages", "Disadvantages", "How much is fair?"], start: ["I think children should...", "One advantage is...", "However..."] },
      { topic: "A festival or tradition I like", help: ["When is it?", "What do people do?", "Why do you like it?"], start: ["My favourite tradition is...", "People usually...", "What I like most is..."] },
      { topic: "How to be a good friend", help: ["What do good friends do?", "What should they never do?", "An example (you can make it up)"], start: ["A good friend always...", "A good friend never...", "For example..."] },
      { topic: "Technology: friend or enemy?", help: ["How does it help us?", "What problems does it cause?", "Your opinion"], start: ["Technology helps us...", "But it can also...", "Overall, I think..."] },
      { topic: "If I could change one thing at school", help: ["What would you change?", "Why?", "How would it help students?"], start: ["If I could change one thing, I would...", "This is because...", "Students would..."] }
    ],
    B2: [
      { topic: "Are selfies silly?", help: ["Why do people take them?", "When can they be a problem?", "Your opinion"], start: ["People take selfies because...", "They can become a problem when...", "Personally, I think..."] },
      { topic: "Will people still drive cars in 100 years?", help: ["How might transport change?", "What could replace cars?", "Would that be better?"], start: ["In a hundred years, we might...", "Cars could be replaced by...", "That would be better because..."] },
      { topic: "Are top athletes paid too much?", help: ["Why are they paid so much?", "Who deserves more money?", "Your opinion"], start: ["Top athletes earn a lot because...", "Some people argue that... deserve more.", "In my view..."] },
      { topic: "Do aliens exist?", help: ["What do you think?", "What would happen if aliens visited Earth?", "How should we greet them?"], start: ["I believe/doubt that...", "If aliens visited Earth, ...", "The first thing we should do is..."] },
      { topic: "You are an ant: persuade an anteater not to eat you", help: ["Why should it let you go?", "What can you offer?", "Make it funny!"], start: ["Dear Mr Anteater, before you...", "If you let me go, I'll...", "Think about it: ..."] },
      { topic: "Invent a story: why pelicans have big beaks", help: ["What did pelicans look like long ago?", "What happened?", "How did their beaks change?"], start: ["Long, long ago, pelicans had...", "One day...", "And that's why..."] },
      { topic: "Should phones be banned at school?", help: ["Arguments for", "Arguments against", "Your opinion"], start: ["There are good arguments on both sides.", "Supporters of a ban say...", "Personally, I believe..."] },
      { topic: "Online friends and real friends", help: ["How are they different?", "Can an online friend be a real friend?", "Advice for staying safe"], start: ["The main difference is...", "It's possible, as long as...", "My advice would be..."] },
      { topic: "Is fame a good thing?", help: ["Advantages", "Disadvantages", "Would you like to be famous?"], start: ["Fame can bring...", "On the downside...", "I wouldn't/would like to be famous because..."] },
      { topic: "The best way to learn a language", help: ["Classes, apps, travel or films?", "What has worked for you?", "Advice for a beginner"], start: ["In my experience...", "What works best for me is...", "If I were a beginner, I'd..."] },
      { topic: "How can young people help the planet?", help: ["At home", "At school", "Does it really make a difference?"], start: ["There are many small things we can do.", "For instance...", "Even if it seems small..."] },
      { topic: "Should sport be compulsory at school?", help: ["Health", "Students who don't like sport", "Your suggestion"], start: ["Some people argue that...", "On the other hand...", "A good compromise would be..."] },
      { topic: "The perfect holiday: adventure or relaxation?", help: ["What do you prefer?", "Why?", "Plan a dream trip"], start: ["I'd go for... every time.", "The reason is...", "My dream trip would be..."] },
      { topic: "Will robots do all our jobs?", help: ["Jobs robots can do", "Jobs only people can do", "How should we prepare?"], start: ["Robots are already...", "However, they will never...", "To prepare, we should..."] },
      { topic: "Are teenagers today too busy?", help: ["School, hobbies, homework", "Free time", "What would you change?"], start: ["Many teenagers feel...", "It's important to...", "If it were up to me..."] },
      { topic: "A book, film or series everyone should see", help: ["What is it?", "What is it about (no spoilers!)?", "Why should everyone see it?"], start: ["Everyone should see...", "It tells the story of...", "What makes it special is..."] }
    ]
  }
};
