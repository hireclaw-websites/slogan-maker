/**
 * SloganMaker - Company Slogan Generator
 * Generates creative slogans based on company name, industry, and style
 */

// Slogan templates database
const sloganTemplates = {
    professional: {
        technology: [
            "{name}: Innovating the future, today.",
            "Your success powered by {name}.",
            "{name}: Where technology meets excellence.",
            "Transforming ideas into reality with {name}.",
            "{name}: The smart choice for smart solutions.",
            "Empowering businesses through {name} innovation.",
            "{name}: Building tomorrow's technology today.",
            "Experience the difference with {name}.",
            "{name}: Your partner in digital transformation.",
            "Leading the way with {name}."
        ],
        food: [
            "{name}: Taste the difference.",
            "Fresh flavors, unforgettable moments at {name}.",
            "{name}: Where every bite tells a story.",
            "Crafted with passion, served with pride at {name}.",
            "{name}: Excellence on every plate.",
            "Savor the experience at {name}.",
            "{name}: Quality you can taste.",
            "Bringing people together through food at {name}.",
            "{name}: Your destination for culinary excellence.",
            "Tradition meets innovation at {name}."
        ],
        fashion: [
            "{name}: Define your style.",
            "Elevate your wardrobe with {name}.",
            "{name}: Where fashion meets confidence.",
            "Dress to impress with {name}.",
            "{name}: Your style, your statement.",
            "Discover the art of fashion at {name}.",
            "{name}: Curated elegance for the modern you.",
            "Make every day a runway with {name}.",
            "{name}: Timeless style, contemporary flair.",
            "Express yourself through {name}."
        ],
        health: [
            "{name}: Your wellness journey starts here.",
            "Empowering healthier lives with {name}.",
            "{name}: Care that puts you first.",
            "Your health, our priority at {name}.",
            "{name}: Healing with heart and expertise.",
            "Transforming healthcare with {name}.",
            "{name}: Where compassion meets innovation.",
            "Building a healthier future with {name}.",
            "{name}: Excellence in every step of care.",
            "Trust your health to {name}."
        ],
        finance: [
            "{name}: Your financial future, secured.",
            "Building wealth, building trust with {name}.",
            "{name}: Smart solutions for smart investors.",
            "Your money matters at {name}.",
            "{name}: Navigating finance with expertise.",
            "Secure tomorrow with {name} today.",
            "{name}: Where your financial goals become reality.",
            "Invest in excellence with {name}.",
            "{name}: Banking on your success.",
            "Financial clarity, confident future with {name}."
        ],
        education: [
            "{name}: Unlocking potential, one learner at a time.",
            "Your journey to knowledge begins at {name}.",
            "{name}: Where learning comes alive.",
            "Empowering minds, shaping futures with {name}.",
            "{name}: Excellence in education, excellence in life.",
            "Discover the joy of learning with {name}.",
            "{name}: Building tomorrow's leaders today.",
            "Transform your future with {name}.",
            "{name}: Education that inspires action.",
            "Learn, grow, succeed with {name}."
        ],
        travel: [
            "{name}: Your gateway to the world.",
            "Creating unforgettable journeys with {name}.",
            "{name}: Where adventure meets comfort.",
            "Explore more with {name}.",
            "{name}: Travel made extraordinary.",
            "Your dream destination awaits at {name}.",
            "{name}: Crafting memories across the globe.",
            "Experience the world differently with {name}.",
            "{name}: Your passport to exceptional travel.",
            "Discover the extraordinary with {name}."
        ],
        fitness: [
            "{name}: Transform your body, transform your life.",
            "Your strongest self starts at {name}.",
            "{name}: Where determination meets results.",
            "Push your limits with {name}.",
            "{name}: Fitness for every body.",
            "Achieve the impossible with {name}.",
            "{name}: Your journey to peak performance.",
            "Sweat, smile, succeed at {name}.",
            "{name}: Building better bodies, better lives.",
            "Unleash your potential with {name}."
        ],
        beauty: [
            "{name}: Reveal your natural radiance.",
            "Beauty redefined at {name}.",
            "{name}: Where confidence meets cosmetics.",
            "Your beauty, enhanced by {name}.",
            "{name}: Luxury care for every skin.",
            "Discover your glow with {name}.",
            "{name}: Beauty that empowers.",
            "Transform your routine with {name}.",
            "{name}: Expert care, beautiful results.",
            "Elevate your beauty game with {name}."
        ],
        home: [
            "{name}: Making houses homes.",
            "Transform your space with {name}.",
            "{name}: Comfort and style for every room.",
            "Your home, your sanctuary with {name}.",
            "{name}: Where quality meets comfort.",
            "Create your perfect space with {name}.",
            "{name}: Elevating everyday living.",
            "Designed for life at {name}.",
            "{name}: The heart of your home.",
            "Live beautifully with {name}."
        ],
        automotive: [
            "{name}: Driving excellence forward.",
            "Your journey, our passion at {name}.",
            "{name}: Where performance meets precision.",
            "Experience the road differently with {name}.",
            "{name}: Power, style, reliability.",
            "Accelerate your dreams with {name}.",
            "{name}: Engineering for the drive ahead.",
            "Trust in every mile with {name}.",
            "{name}: Redefining the driving experience.",
            "Your perfect ride starts at {name}."
        ],
        entertainment: [
            "{name}: Where moments become memories.",
            "Experience the extraordinary with {name}.",
            "{name}: Entertainment that moves you.",
            "Your escape begins at {name}.",
            "{name}: Creating magic, one show at a time.",
            "Unforgettable experiences with {name}.",
            "{name}: The stage for your imagination.",
            "Laugh, cry, cheer with {name}.",
            "{name}: Where stories come alive.",
            "Entertainment excellence at {name}."
        ],
        retail: [
            "{name}: Your one-stop destination.",
            "Quality finds, exceptional value at {name}.",
            "{name}: Shopping reimagined.",
            "Discover more at {name}.",
            "{name}: Where choices meet quality.",
            "Your satisfaction, our mission at {name}.",
            "{name}: The joy of finding exactly what you need.",
            "Shop smarter with {name}.",
            "{name}: Curated for you, delivered with care.",
            "Experience retail excellence at {name}."
        ],
        consulting: [
            "{name}: Insights that drive impact.",
            "Your success is our business at {name}.",
            "{name}: Strategy meets execution.",
            "Transform your business with {name}.",
            "{name}: Expert guidance, proven results.",
            "Navigate complexity with {name}.",
            "{name}: Partners in your progress.",
            "Elevate your strategy with {name}.",
            "{name}: Where expertise creates advantage.",
            "Building better businesses with {name}."
        ],
        other: [
            "{name}: Excellence in everything we do.",
            "Your trusted partner, {name}.",
            "{name}: Where quality meets commitment.",
            "Experience the {name} difference.",
            "{name}: Built on trust, driven by excellence.",
            "Your success story starts with {name}.",
            "{name}: Innovation you can rely on.",
            "Discover what's possible with {name}.",
            "{name}: Raising the standard.",
            "Choose excellence, choose {name}."
        ]
    },
    funny: {
        technology: [
            "{name}: We make computers cry less.",
            "{name}: Because turning it off and on again is our job.",
            "404: Boring tech not found at {name}.",
            "{name}: Making the internet slightly less scary.",
            "{name}: We speak fluent robot so you don't have to.",
            "Ctrl+Alt+Delete your tech problems with {name}.",
            "{name}: Where bugs fear to tread.",
            "{name}: Your IT department's favorite IT department.",
            "{name}: Making 'have you tried restarting?' a thing of the past.",
            "{name}: Because your password shouldn't be 'password123'."
        ],
        food: [
            "{name}: Calories don't count if they're delicious.",
            "{name}: Come for the food, stay because you're too full to move.",
            "Diet starts tomorrow, {name} starts today.",
            "{name}: Where salad is just a decoration.",
            "{name}: We put the 'yum' in your tummy.",
            "Warning: {name} may cause extreme happiness.",
            "{name}: Because cooking at home is overrated.",
            "{name}: Your taste buds will write us thank-you notes.",
            "{name}: We don't judge your third helping.",
            "{name}: Making pants tighter since day one."
        ],
        fashion: [
            "{name}: Because sweatpants aren't for every occasion.",
            "{name}: Helping you look like you have your life together.",
            "{name}: Where your closet stops judging you.",
            "Dress to impress, or at least to not embarrass your mom at {name}.",
            "{name}: Because 'I woke up like this' needs help.",
            "{name}: Making 'nothing to wear' a thing of the past.",
            "{name}: Your mirror's favorite store.",
            "{name}: Where fashion emergencies become fashion statements.",
            "{name}: Because pajamas at work are frowned upon.",
            "{name}: Turning 'I have nothing to wear' into 'I have everything to wear'."
        ],
        health: [
            "{name}: Making kale slightly less terrible.",
            "{name}: Because Netflix marathons aren't a workout.",
            "{name}: Helping you survive your own lifestyle choices.",
            "{name}: Where 'I should work out' becomes 'I did work out'.",
            "{name}: Because your body is a temple, not a fast-food dumpster.",
            "{name}: Making healthy choices slightly less painful.",
            "{name}: Your excuse to wear yoga pants everywhere.",
            "{name}: Because 'I'll start Monday' never works.",
            "{name}: Turning 'ugh' into 'ahhh'.",
            "{name}: Proving vegetables can be friends, not enemies."
        ],
        finance: [
            "{name}: Making your bank account cry less.",
            "{name}: Because adulting is hard and money is confusing.",
            "{name}: Helping you afford avocado toast AND a house.",
            "{name}: Where your coffee budget becomes your investment budget.",
            "{name}: Making cents of your dollars.",
            "{name}: Because 'treat yourself' shouldn't mean 'bankrupt yourself'.",
            "{name}: Your wallet's new best friend.",
            "{name}: Turning 'I'm broke' into 'I'm budgeting'.",
            "{name}: Where your money works harder than you do.",
            "{name}: Because 'I'll check my balance later' is not a strategy."
        ],
        education: [
            "{name}: Making learning slightly less painful.",
            "{name}: Because Google doesn't have all the answers.",
            "{name}: Where 'I don't know' becomes 'Let me explain'.",
            "{name}: Proving your brain isn't full yet.",
            "{name}: Making you smarter so you don't have to fake it.",
            "{name}: Because 'winging it' only works for so long.",
            "{name}: Turning 'huh?' into 'aha!'.",
            "{name}: Where homework becomes 'home fun'... okay, maybe not.",
            "{name}: Expanding your brain, one fact at a time.",
            "{name}: Because knowing stuff is actually pretty cool."
        ],
        travel: [
            "{name}: Making your Instagram followers jealous since forever.",
            "{name}: Because your couch isn't going to see the world.",
            "{name}: Where 'getting lost' is part of the itinerary.",
            "{name}: Proving your boss was wrong about taking vacation.",
            "{name}: Making your luggage overweight in memories.",
            "{name}: Because life is short and your bucket list is long.",
            "{name}: Turning 'I wish' into 'I went'.",
            "{name}: Where getting lost is half the fun.",
            "{name}: Making your passport more interesting.",
            "{name}: Because 'staycation' is just a fancy word for boring."
        ],
        fitness: [
            "{name}: Making sweat look good on you.",
            "{name}: Because revenge body is a valid fitness goal.",
            "{name}: Where 'I can't' becomes 'I just did'.",
            "{name}: Proving your couch isn't your only friend.",
            "{name}: Making stairs less terrifying, one step at a time.",
            "{name}: Because 'beach body' shouldn't mean 'beached whale'.",
            "{name}: Turning 'I hate exercise' into 'I tolerate exercise'.",
            "{name}: Where burpees are just jumping hugs for the floor.",
            "{name}: Making your Fitbit think you're actually trying.",
            "{name}: Because 'I'll work out tomorrow' is the biggest lie we tell."
        ],
        beauty: [
            "{name}: Making you look like you got 8 hours of sleep.",
            "{name}: Because 'I woke up like this' is a lie we all tell.",
            "{name}: Where your dark circles meet their match.",
            "{name}: Helping you fake it till you make it.",
            "{name}: Because filters shouldn't be your only beauty secret.",
            "{name}: Making 'no makeup' makeup actually achievable.",
            "{name}: Where bad hair days go to die.",
            "{name}: Turning 'meh' into 'marvelous'.",
            "{name}: Because adult acne is just rude.",
            "{name}: Making you look expensive on a budget."
        ],
        home: [
            "{name}: Making your home look like you have your life together.",
            "{name}: Because 'cozy' shouldn't mean 'cluttered'.",
            "{name}: Where your Pinterest dreams become reality.",
            "{name}: Helping you hide the mess when guests come over.",
            "{name}: Making IKEA assembly someone else's problem.",
            "{name}: Because 'eclectic' is just a fancy word for mismatched.",
            "{name}: Turning 'it's a work in progress' into 'it's done'.",
            "{name}: Where your home finally matches your aesthetic.",
            "{name}: Making your mother-in-law approve of your choices.",
            "{name}: Because 'temporary' furniture shouldn't last 5 years."
        ],
        automotive: [
            "{name}: Making your commute slightly less miserable.",
            "{name}: Because walking is overrated.",
            "{name}: Where your road rage meets its match.",
            "{name}: Helping you look cool at red lights.",
            "{name}: Making parallel parking slightly less terrifying.",
            "{name}: Because 'vroom vroom' is a valid life choice.",
            "{name}: Turning 'are we there yet?' into 'already?'.",
            "{name}: Where your GPS stops yelling at you.",
            "{name}: Making your neighbors jealous of your driveway.",
            "{name}: Because public transportation is an adventure you don't need."
        ],
        entertainment: [
            "{name}: Making your social life slightly less pathetic.",
            "{name}: Because Netflix and chill gets old.",
            "{name}: Where FOMO becomes JOMO (Joy of Missing Out... on boredom).",
            "{name}: Helping you have stories worth telling.",
            "{name}: Making 'remember when' moments since forever.",
            "{name}: Because scrolling isn't a personality trait.",
            "{name}: Turning 'I'm bored' into 'that was epic'.",
            "{name}: Where your weekend plans actually happen.",
            "{name}: Making your group chat actually interesting.",
            "{name}: Because life is too short for boring weekends."
        ],
        retail: [
            "{name}: Making retail therapy actually therapeutic.",
            "{name}: Because window shopping is just torture.",
            "{name}: Where your wallet and your wants finally agree.",
            "{name}: Helping you justify purchases you don't need.",
            "{name}: Making 'I have nothing to wear' a lie.",
            "{name}: Because shopping is cheaper than therapy.",
            "{name}: Turning 'just browsing' into 'just bought everything'.",
            "{name}: Where your shopping cart dreams come true.",
            "{name}: Making your mail carrier think you have a problem.",
            "{name}: Because 'treat yourself' is basically medical advice."
        ],
        consulting: [
            "{name}: Making your business problems someone else's problem.",
            "{name}: Because 'winging it' isn't a business strategy.",
            "{name}: Where your chaos meets our coffee-fueled solutions.",
            "{name}: Helping you look like you know what you're doing.",
            "{name}: Making buzzwords actually mean something.",
            "{name}: Because 'synergy' shouldn't be your only plan.",
            "{name}: Turning 'we'll figure it out' into 'we figured it out'.",
            "{name}: Where your meetings finally have a point.",
            "{name}: Making your boss think you're a genius.",
            "{name}: Because 'fake it till you make it' needs backup."
        ],
        other: [
            "{name}: Making the impossible slightly more possible.",
            "{name}: Because 'good enough' isn't good enough.",
            "{name}: Where problems go to get solved.",
            "{name}: Helping you pretend you have everything under control.",
            "{name}: Making adulting slightly less painful.",
            "{name}: Because 'I'll deal with it later' never works.",
            "{name}: Turning 'uh oh' into 'no worries'.",
            "{name}: Where your to-do list actually gets done.",
            "{name}: Making you look like you have your life together.",
            "{name}: Because someone has to be the responsible one."
        ]
    },
    rhyming: {
        technology: [
            "{name}: Tech so slick, it does the trick.",
            "{name}: Code so fine, it's simply divine.",
            "{name}: Apps that flow, watch your business grow.",
            "{name}: Digital dreams, bursting at the seams.",
            "{name}: Click and play, the modern way.",
            "{name}: Bytes so bright, day or night.",
            "{name}: Surf the net, no need to fret.",
            "{name}: Tech so grand, at your command.",
            "{name}: Data's might, shining bright.",
            "{name}: Cloud so high, touch the sky."
        ],
        food: [
            "{name}: Taste so great, clean your plate.",
            "{name}: Flavors bold, never old.",
            "{name}: Eat with glee, feel so free.",
            "{name}: Dishes divine, come and dine.",
            "{name}: Spice and heat, can't be beat.",
            "{name}: Sweet and sour, every hour.",
            "{name}: Fresh and new, just for you.",
            "{name}: Bite and chew, dreams come true.",
            "{name}: Yum and fun, second to none.",
            "{name}: Plate so neat, what a treat."
        ],
        fashion: [
            "{name}: Dress to impress, look your best.",
            "{name}: Style so fine, truly shine.",
            "{name}: Threads so tight, day or night.",
            "{name}: Fashion's art, play your part.",
            "{name}: Wear with pride, far and wide.",
            "{name}: Look so chic, unique technique.",
            "{name}: Clothes so grand, take a stand.",
            "{name}: Trend so new, just for you.",
            "{name}: Style and grace, win the race.",
            "{name}: Dressed to kill, what a thrill."
        ],
        health: [
            "{name}: Feel so well, ring the bell.",
            "{name}: Health so bright, feel just right.",
            "{name}: Care so true, just for you.",
            "{name}: Strong and fit, never quit.",
            "{name}: Heal with heart, make a start.",
            "{name}: Wellness flows, everyone knows.",
            "{name}: Live so long, sing the song.",
            "{name}: Health in sight, future bright.",
            "{name}: Care with love, rise above.",
            "{name}: Feel so grand, take a stand."
        ],
        finance: [
            "{name}: Save and grow, watch it flow.",
            "{name}: Money smart, play your part.",
            "{name}: Invest with care, future's there.",
            "{name}: Cash so tight, sleep at night.",
            "{name}: Wealth so grand, take a stand.",
            "{name}: Bank with pride, far and wide.",
            "{name}: Save today, bright display.",
            "{name}: Coins that gleam, live the dream.",
            "{name}: Finance's art, make a start.",
            "{name}: Money's might, shining bright."
        ],
        education: [
            "{name}: Learn and grow, knowledge flow.",
            "{name}: Books so bright, future's light.",
            "{name}: Study hard, play your card.",
            "{name}: Mind so keen, sights unseen.",
            "{name}: Learn with glee, feel so free.",
            "{name}: Wisdom's art, make a start.",
            "{name}: Teach so true, dreams come through.",
            "{name}: School so grand, take a stand.",
            "{name}: Learn each day, find your way.",
            "{name}: Knowledge's might, shining bright."
        ],
        travel: [
            "{name}: Roam so free, land or sea.",
            "{name}: Travel far, under star.",
            "{name}: Journey's call, see it all.",
            "{name}: Explore and play, find your way.",
            "{name}: Pack your bag, wave the flag.",
            "{name}: Trip so grand, take a stand.",
            "{name}: Fly so high, touch the sky.",
            "{name}: World so wide, take a ride.",
            "{name}: Adventure's art, make a start.",
            "{name}: Roam with glee, feel so free."
        ],
        fitness: [
            "{name}: Train so hard, play your card.",
            "{name}: Sweat and shine, feel divine.",
            "{name}: Lift and run, have some fun.",
            "{name}: Strong and fit, never quit.",
            "{name}: Gym so grand, take a stand.",
            "{name}: Work it out, remove the doubt.",
            "{name}: Flex and pose, strike a pose.",
            "{name}: Health in sight, future bright.",
            "{name}: Move and groove, improve.",
            "{name}: Power's might, shining bright."
        ],
        beauty: [
            "{name}: Glow so bright, pure delight.",
            "{name}: Beauty's art, play your part.",
            "{name}: Shine so grand, take a stand.",
            "{name}: Look so fine, truly shine.",
            "{name}: Glam so chic, unique technique.",
            "{name}: Style and grace, win the race.",
            "{name}: Glow with pride, far and wide.",
            "{name}: Beauty flows, everyone knows.",
            "{name}: Radiant light, day or night.",
            "{name}: Pretty sight, pure delight."
        ],
        home: [
            "{name}: Home so sweet, can't be beat.",
            "{name}: Comfort's art, make a start.",
            "{name}: Cozy space, warm embrace.",
            "{name}: Home so grand, take a stand.",
            "{name}: Nest so neat, life complete.",
            "{name}: Live with glee, feel so free.",
            "{name}: Room so bright, pure delight.",
            "{name}: Home's the place, warm embrace.",
            "{name}: Comfort flows, everyone knows.",
            "{name}: Sweet abode, life's best road."
        ],
        automotive: [
            "{name}: Drive so free, land or sea.",
            "{name}: Wheels so grand, take a stand.",
            "{name}: Ride so smooth, in the groove.",
            "{name}: Car so sleek, unique technique.",
            "{name}: Drive with pride, far and wide.",
            "{name}: Motor's art, make a start.",
            "{name}: Speed and style, mile by mile.",
            "{name}: Wheels that gleam, live the dream.",
            "{name}: Drive so bright, day or night.",
            "{name}: Ride so fine, truly shine."
        ],
        entertainment: [
            "{name}: Fun so grand, take a stand.",
            "{name}: Play with glee, feel so free.",
            "{name}: Laugh and cheer, have no fear.",
            "{name}: Joy so bright, pure delight.",
            "{name}: Fun's the art, play your part.",
            "{name}: Smile so wide, take a ride.",
            "{name}: Enjoy the show, watch it grow.",
            "{name}: Thrills so neat, can't be beat.",
            "{name}: Fun flows free, you and me.",
            "{name}: Play all day, find your way."
        ],
        retail: [
            "{name}: Shop with glee, feel so free.",
            "{name}: Deals so grand, take a stand.",
            "{name}: Buy with pride, far and wide.",
            "{name}: Shop so smart, play your part.",
            "{name}: Save and spend, start to end.",
            "{name}: Find the best, beat the rest.",
            "{name}: Shop so bright, day or night.",
            "{name}: Bargain's art, make a start.",
            "{name}: Deals so sweet, can't be beat.",
            "{name}: Shop and save, be so brave."
        ],
        consulting: [
            "{name}: Guide so true, dreams come through.",
            "{name}: Advise with art, make a start.",
            "{name}: Wisdom's flow, watch it grow.",
            "{name}: Help so grand, take a stand.",
            "{name}: Guide with pride, far and wide.",
            "{name}: Strategy's might, shining bright.",
            "{name}: Plan so neat, can't be beat.",
            "{name}: Solve with glee, feel so free.",
            "{name}: Insight's art, play your part.",
            "{name}: Lead the way, win the day."
        ],
        other: [
            "{name}: Quality's art, make a start.",
            "{name}: Service grand, take a stand.",
            "{name}: Trust so true, just for you.",
            "{name}: Excellence bright, day or night.",
            "{name}: Best in show, watch it grow.",
            "{name}: Top of class, never pass.",
            "{name}: Prime and pure, that's for sure.",
            "{name}: Finest kind, peace of mind.",
            "{name}: Gold so bright, pure delight.",
            "{name}: Simply the best, beat the rest."
        ]
    },
    short: {
        technology: [
            "{name}: Future ready.",
            "{name}: Simply smarter.",
            "{name}: Tech evolved.",
            "{name}: Power on.",
            "{name}: Innovate always.",
            "{name}: Code brilliant.",
            "{name}: Connect better.",
            "{name}: Digital first.",
            "{name}: Build bold.",
            "{name}: Next now."
        ],
        food: [
            "{name}: Simply delicious.",
            "{name}: Taste matters.",
            "{name}: Eat happy.",
            "{name}: Flavor first.",
            "{name}: Fresh always.",
            "{name}: Love food.",
            "{name}: Savor life.",
            "{name}: Pure yum.",
            "{name}: Eat well.",
            "{name}: Good food."
        ],
        fashion: [
            "{name}: Wear bold.",
            "{name}: Style first.",
            "{name}: Dress sharp.",
            "{name}: Look great.",
            "{name}: Fashion forward.",
            "{name}: Stay chic.",
            "{name}: Wear art.",
            "{name}: Simply stylish.",
            "{name}: Own it.",
            "{name}: Be you."
        ],
        health: [
            "{name}: Live well.",
            "{name}: Feel better.",
            "{name}: Health first.",
            "{name}: Care always.",
            "{name}: Be strong.",
            "{name}: Wellness wins.",
            "{name}: Heal here.",
            "{name}: Thrive daily.",
            "{name}: Better health.",
            "{name}: Life well."
        ],
        finance: [
            "{name}: Grow wealth.",
            "{name}: Save smart.",
            "{name}: Invest wise.",
            "{name}: Money matters.",
            "{name}: Bank better.",
            "{name}: Secure future.",
            "{name}: Build rich.",
            "{name}: Cash smart.",
            "{name}: Finance forward.",
            "{name}: Prosper here."
        ],
        education: [
            "{name}: Learn more.",
            "{name}: Grow minds.",
            "{name}: Knowledge wins.",
            "{name}: Study smart.",
            "{name}: Think big.",
            "{name}: Learn always.",
            "{name}: Dream achieve.",
            "{name}: Excel here.",
            "{name}: Future built.",
            "{name}: Wisdom shared."
        ],
        travel: [
            "{name}: Go explore.",
            "{name}: Wander free.",
            "{name}: Travel bold.",
            "{name}: See world.",
            "{name}: Journey on.",
            "{name}: Explore more.",
            "{name}: Discover joy.",
            "{name}: Roam wide.",
            "{name}: Adventure awaits.",
            "{name}: Fly high."
        ],
        fitness: [
            "{name}: Be strong.",
            "{name}: Train hard.",
            "{name}: Sweat daily.",
            "{name}: Move more.",
            "{name}: Lift heavy.",
            "{name}: Run far.",
            "{name}: Push limits.",
            "{name}: Stay fit.",
            "{name}: Power up.",
            "{name}: Crush goals."
        ],
        beauty: [
            "{name}: Glow up.",
            "{name}: Look fab.",
            "{name}: Beauty first.",
            "{name}: Shine on.",
            "{name}: Feel pretty.",
            "{name}: Love skin.",
            "{name}: Be radiant.",
            "{name}: Glam daily.",
            "{name}: Stay gorgeous.",
            "{name}: Beauty wins."
        ],
        home: [
            "{name}: Live well.",
            "{name}: Home sweet.",
            "{name}: Comfort first.",
            "{name}: Love home.",
            "{name}: Cozy living.",
            "{name}: Style space.",
            "{name}: Dream home.",
            "{name}: Live beautiful.",
            "{name}: Home perfect.",
            "{name}: Nest well."
        ],
        automotive: [
            "{name}: Drive on.",
            "{name}: Ride bold.",
            "{name}: Go far.",
            "{name}: Speed matters.",
            "{name}: Drive smart.",
            "{name}: Wheels up.",
            "{name}: Motor on.",
            "{name}: Cruise free.",
            "{name}: Drive dream.",
            "{name}: Road ready."
        ],
        entertainment: [
            "{name}: Have fun.",
            "{name}: Play on.",
            "{name}: Enjoy more.",
            "{name}: Laugh loud.",
            "{name}: Fun first.",
            "{name}: Live loud.",
            "{name}: Party on.",
            "{name}: Thrill seek.",
            "{name}: Joy always.",
            "{name}: Fun wins."
        ],
        retail: [
            "{name}: Shop smart.",
            "{name}: Buy better.",
            "{name}: Save more.",
            "{name}: Find deals.",
            "{name}: Shop happy.",
            "{name}: Love shopping.",
            "{name}: Best buys.",
            "{name}: Shop here.",
            "{name}: Great finds.",
            "{name}: Value first."
        ],
        consulting: [
            "{name}: Solve smart.",
            "{name}: Advise well.",
            "{name}: Guide right.",
            "{name}: Strategy first.",
            "{name}: Lead better.",
            "{name}: Think wise.",
            "{name}: Plan smart.",
            "{name}: Consult pro.",
            "{name}: Excel always.",
            "{name}: Win together."
        ],
        other: [
            "{name}: Be best.",
            "{name}: Do great.",
            "{name}: Quality first.",
            "{name}: Trust us.",
            "{name}: Simply better.",
            "{name}: Choose wise.",
            "{name}: Excellence always.",
            "{name}: Top tier.",
            "{name}: Best choice.",
            "{name}: Pure quality."
        ]
    }
};

// State management
let currentStyle = 'professional';
let savedSlogans = JSON.parse(localStorage.getItem('savedSlogans')) || [];
let generatedSlogans = [];

// DOM Elements
const companyNameInput = document.getElementById('companyName');
const industrySelect = document.getElementById('industry');
const styleButtons = document.querySelectorAll('.style-btn');
const generateBtn = document.getElementById('generateBtn');
const resultsSection = document.getElementById('resultsSection');
const slogansList = document.getElementById('slogansList');
const savedSection = document.getElementById('savedSection');
const savedList = document.getElementById('savedList');
const clearSavedBtn = document.getElementById('clearSavedBtn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Initialize
function init() {
    setupEventListeners();
    updateSavedSection();
}

// Event Listeners
function setupEventListeners() {
    // Style selection
    styleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            styleButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentStyle = btn.dataset.style;
        });
    });

    // Generate button
    generateBtn.addEventListener('click', generateSlogans);

    // Clear saved
    clearSavedBtn.addEventListener('click', clearSavedSlogans);

    // Enter key on inputs
    companyNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') generateSlogans();
    });
}

// Generate slogans
function generateSlogans() {
    const companyName = companyNameInput.value.trim();
    const industry = industrySelect.value;

    if (!companyName) {
        showToast('Please enter a company name', 'error');
        companyNameInput.focus();
        return;
    }

    if (!industry) {
        showToast('Please select an industry', 'error');
        industrySelect.focus();
        return;
    }

    // Show loading state
    generateBtn.innerHTML = '<span class="loading"></span> Generating...';
    generateBtn.disabled = true;

    // Simulate processing delay for effect
    setTimeout(() => {
        const templates = sloganTemplates[currentStyle][industry] || sloganTemplates[currentStyle].other;
        generatedSlogans = templates.map(template => template.replace(/{name}/g, companyName));

        displaySlogans(generatedSlogans);
        
        // Reset button
        generateBtn.innerHTML = '<i class="fas fa-magic"></i> Generate Slogans';
        generateBtn.disabled = false;

        // Show results
        resultsSection.classList.remove('hidden');
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 600);
}

// Display generated slogans
function displaySlogans(slogans) {
    slogansList.innerHTML = '';

    slogans.forEach((slogan, index) => {
        const isSaved = savedSlogans.includes(slogan);
        
        const card = document.createElement('div');
        card.className = 'slogan-card';
        card.style.animationDelay = `${index * 0.05}s`;
        
        card.innerHTML = `
            <p class="slogan-text">${escapeHtml(slogan)}</p>
            <div class="slogan-actions">
                <button class="action-btn copy-btn" onclick="copySlogan('${escapeJs(slogan)}')" title="Copy to clipboard">
                    <i class="fas fa-copy"></i>
                </button>
                <button class="action-btn save-btn ${isSaved ? 'saved' : ''}" onclick="toggleSaveSlogan('${escapeJs(slogan)}', this)" title="${isSaved ? 'Remove from favorites' : 'Save to favorites'}">
                    <i class="fas ${isSaved ? 'fa-heart' : 'fa-heart'}"></i>
                </button>
            </div>
        `;
        
        slogansList.appendChild(card);
    });
}

// Copy slogan to clipboard
function copySlogan(slogan) {
    navigator.clipboard.writeText(slogan).then(() => {
        showToast('Copied to clipboard!');
    }).catch(() => {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = slogan;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Copied to clipboard!');
    });
}

// Toggle save slogan
function toggleSaveSlogan(slogan, btn) {
    const index = savedSlogans.indexOf(slogan);
    
    if (index === -1) {
        savedSlogans.push(slogan);
        btn.classList.add('saved');
        showToast('Added to favorites!');
    } else {
        savedSlogans.splice(index, 1);
        btn.classList.remove('saved');
        showToast('Removed from favorites');
    }
    
    localStorage.setItem('savedSlogans', JSON.stringify(savedSlogans));
    updateSavedSection();
}

// Update saved section
function updateSavedSection() {
    if (savedSlogans.length === 0) {
        savedSection.classList.add('hidden');
        return;
    }

    savedSection.classList.remove('hidden');
    savedList.innerHTML = '';

    savedSlogans.forEach((slogan, index) => {
        const card = document.createElement('div');
        card.className = 'slogan-card saved';
        card.style.animationDelay = `${index * 0.05}s`;
        
        card.innerHTML = `
            <p class="slogan-text">${escapeHtml(slogan)}</p>
            <div class="slogan-actions">
                <button class="action-btn copy-btn" onclick="copySlogan('${escapeJs(slogan)}')" title="Copy to clipboard">
                    <i class="fas fa-copy"></i>
                </button>
                <button class="action-btn save-btn saved" onclick="removeSavedSlogan('${escapeJs(slogan)}')" title="Remove from favorites">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        `;
        
        savedList.appendChild(card);
    });
}

// Remove saved slogan
function removeSavedSlogan(slogan) {
    const index = savedSlogans.indexOf(slogan);
    if (index !== -1) {
        savedSlogans.splice(index, 1);
        localStorage.setItem('savedSlogans', JSON.stringify(savedSlogans));
        updateSavedSection();
        
        // Update the generate button state if this slogan is currently displayed
        const saveBtns = document.querySelectorAll('.slogan-card:not(.saved) .save-btn');
        saveBtns.forEach(btn => {
            const cardText = btn.closest('.slogan-card').querySelector('.slogan-text').textContent;
            if (cardText === slogan) {
                btn.classList.remove('saved');
            }
        });
        
        showToast('Removed from favorites');
    }
}

// Clear all saved slogans
function clearSavedSlogans() {
    if (savedSlogans.length === 0) return;
    
    if (confirm('Are you sure you want to clear all saved slogans?')) {
        savedSlogans = [];
        localStorage.removeItem('savedSlogans');
        updateSavedSection();
        
        // Update all save buttons
        document.querySelectorAll('.save-btn').forEach(btn => {
            btn.classList.remove('saved');
        });
        
        showToast('All favorites cleared');
    }
}

// Show toast notification
function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    toast.querySelector('i').className = type === 'error' ? 'fas fa-exclamation-circle' : 'fas fa-check-circle';
    toast.querySelector('i').style.color = type === 'error' ? '#ef4444' : 'var(--success)';
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// Utility: Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Utility: Escape JS string
function escapeJs(text) {
    return text.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\n/g, '\\n');
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);
