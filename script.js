// ===================================
// AY ESHU'S LITTLE UNIVERSE
// MAIN NAVIGATION
// ===================================


// OPEN MAGICAL LIBRARY

const enterButton = document.getElementById("enter-button");

const openingScreen = document.getElementById("opening-screen");

const libraryScreen = document.getElementById("library-screen");

const chapterScreen = document.getElementById("chapter-screen");


enterButton.addEventListener("click", function () {

    openingScreen.classList.add("hidden");

    libraryScreen.classList.remove("hidden");

});


// ===================================
// CHAPTER INFORMATION
// ===================================

const chapters = {

    entrance: {
        icon: "✨",
        title: "The Magical Entrance",
        description:
            "Every beautiful adventure begins somewhere. Welcome to a little universe filled with stories, magic, laughter and surprises."
    },

    magic: {
        icon: "🪄",
        title: "The School of Magic",
        description:
            "Beyond these doors lies a world of mysterious spells, enchanted classrooms, magical creatures and extraordinary discoveries."
    },

    fairytale: {
        icon: "👑",
        title: "Once Upon a Time",
        description:
            "A kingdom beneath a golden sky, castles among the clouds and stories where every chapter holds a little wonder."
    },

    marvel: {
        icon: "🦸",
        title: "The Multiverse of Madness",
        description:
            "Welcome to a universe of heroes, unexpected adventures, incredible powers and a little superhero chaos."
    },

    garden: {
        icon: "🌻",
        title: "The Golden Garden",
        description:
            "A peaceful garden filled with golden sunflowers, warm sunlight, sparkling stars and little moments of magic."
    },

    cats: {
        icon: "🐈",
        title: "The Kingdom of Cats",
        description:
            "A magical kingdom ruled by fluffy little creatures, sleepy kittens, playful paws and endless cuteness."
    },

    bookshop: {
        icon: "📚",
        title: "The Cozy Bookshop",
        description:
            "A quiet little bookshop where every shelf holds a new adventure, every page tells a story and imagination has no limits."
    },

    letter: {
        icon: "💌",
        title: "A Letter Just for You",
        description:
            "Some things are better written from the heart. This final chapter holds a little message made especially for you."
    }

};


// ===================================
// OPEN A CHAPTER
// ===================================


// ===================================
// RESET CHAPTER INTERACTIONS
// ===================================

function resetChapterInteractions() {

    // Hide opened detail panels
    document.getElementById("lesson-display").classList.add("hidden");
    document.getElementById("fairytale-display").classList.add("hidden");
    document.getElementById("dimension-display").classList.add("hidden");
    document.getElementById("flower-message").classList.add("hidden");
    document.getElementById("cat-character-display").classList.add("hidden");
    document.getElementById("cozy-book-display").classList.add("hidden");

    // Clear quiz results
    document.getElementById("spell-result").textContent = "";
    document.getElementById("hero-result").textContent = "";

    // Reset the final letter experience
    document.getElementById("envelope-section").classList.remove("hidden");
    document.getElementById("letter-paper").classList.add("hidden");
    document.getElementById("final-surprise").classList.add("hidden");
}


const chapterBooks = document.querySelectorAll(".chapter-book");

const chapterIcon = document.getElementById("chapter-icon");

const chapterTitle = document.getElementById("chapter-title");

const chapterDescription = document.getElementById("chapter-description");


chapterBooks.forEach(function (book) {

    book.addEventListener("click", function () {

        const chapterName = book.dataset.chapter;

        resetChapterInteractions();

        // CHANGE MUSIC FOR THE SELECTED CHAPTER
        changeChapterMusic(chapterName);

        const chapter = chapters[chapterName];

        if (!chapter) {
            return;
        }

        chapterIcon.textContent = chapter.icon;

chapterTitle.textContent = chapter.title;

chapterDescription.textContent = chapter.description;

libraryScreen.classList.add("hidden");

chapterScreen.classList.remove("hidden");

// Reset special chapter styles
chapterScreen.classList.remove("magical-entrance");

chapterScreen.classList.remove("magic-academy");

chapterScreen.classList.remove("fairytale-theme");

chapterScreen.classList.remove("multiverse-theme");

chapterScreen.classList.remove("garden-theme");

chapterScreen.classList.remove("cat-kingdom-theme");

chapterScreen.classList.remove("bookshop-theme");

chapterScreen.classList.remove("final-letter-theme");

// RESET THE FINAL LETTER

document.getElementById("envelope-section").classList.remove("hidden");

document.getElementById("letter-paper").classList.add("hidden");

document.getElementById("final-surprise").classList.add("hidden");

document.getElementById("final-letter").classList.add("hidden");

document.getElementById("cozy-bookshop").classList.add("hidden");

document.getElementById("cat-kingdom").classList.add("hidden");

document.getElementById("golden-garden").classList.add("hidden");

document.getElementById("multiverse-world").classList.add("hidden");

document.getElementById("fairytale-world").classList.add("hidden");

document.getElementById("magic-school").classList.add("hidden");

document.getElementById("entrance-story").classList.add("hidden");

document.getElementById("coming-soon").classList.remove("hidden");

// Special experience for Chapter 1
if (chapterName === "entrance") {

    chapterScreen.classList.add("magical-entrance");

    document.getElementById("entrance-story").classList.remove("hidden");

    document.getElementById("coming-soon").classList.add("hidden");

}

// SCHOOL OF MAGIC EXPERIENCE

if (chapterName === "magic") {

    chapterScreen.classList.add("magic-academy");

    document.getElementById("magic-school").classList.remove("hidden");

    document.getElementById("coming-soon").classList.add("hidden");

}

// FAIRYTALE KINGDOM EXPERIENCE

if (chapterName === "fairytale") {

    chapterScreen.classList.add("fairytale-theme");

    document.getElementById("fairytale-world").classList.remove("hidden");

    document.getElementById("coming-soon").classList.add("hidden");

}

// MULTIVERSE EXPERIENCE

if (chapterName === "marvel") {

    chapterScreen.classList.add("multiverse-theme");

    document.getElementById("multiverse-world").classList.remove("hidden");

    document.getElementById("coming-soon").classList.add("hidden");

}


// CHAPTER 5: GOLDEN GARDEN

if (chapterName === "garden") {

    chapterScreen.classList.add("garden-theme");

    document.getElementById("golden-garden").classList.remove("hidden");

    document.getElementById("coming-soon").classList.add("hidden");

}


// CHAPTER 6: KINGDOM OF CATS

if (chapterName === "cats") {

    chapterScreen.classList.add("cat-kingdom-theme");

    document.getElementById("cat-kingdom").classList.remove("hidden");

    document.getElementById("coming-soon").classList.add("hidden");

}


// CHAPTER 7: THE COZY BOOKSHOP

if (chapterName === "bookshop") {

    chapterScreen.classList.add("bookshop-theme");

    document.getElementById("cozy-bookshop").classList.remove("hidden");

    document.getElementById("coming-soon").classList.add("hidden");

}


// CHAPTER 8: A LETTER JUST FOR YOU

if (chapterName === "letter") {

    chapterScreen.classList.add("final-letter-theme");

    document.getElementById("final-letter").classList.remove("hidden");

    document.getElementById("coming-soon").classList.add("hidden");

}


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});

// ===================================
// BACK TO MAGICAL LIBRARY
// ===================================

const backButton = document.getElementById("back-button");


backButton.addEventListener("click", function () {

    chapterScreen.classList.add("hidden");

    libraryScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ENTER THE MAGICAL UNIVERSE

const enterUniverseButton = document.getElementById(
    "enter-universe-button"
);

enterUniverseButton.addEventListener("click", function () {

    chapterScreen.classList.remove("magical-entrance");

    chapterScreen.classList.add("hidden");

    libraryScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// MAGICAL LESSONS

const lessons = {

    spells: {
        title: "🪄 The Art of Spells",
        description:
            "Words can open doors to wonderful worlds. Your first lesson is to remember that imagination is its own kind of magic!"
    },

    potions: {
        title: "🧪 The Potion Room",
        description:
            "Welcome to the mysterious potion room! Here, colourful bottles, bubbling cauldrons and curious ingredients fill every corner."
    },

    creatures: {
        title: "🐉 Magical Creatures",
        description:
            "From tiny glowing fairies to magnificent dragons, this world is full of extraordinary creatures waiting to be discovered."
    }

};

const lessonCards = document.querySelectorAll(".lesson-card");

const lessonDisplay = document.getElementById("lesson-display");

const lessonTitle = document.getElementById("lesson-title");

const lessonDescription = document.getElementById("lesson-description");

lessonCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const lesson = lessons[card.dataset.lesson];

        lessonTitle.textContent = lesson.title;

        lessonDescription.textContent = lesson.description;

        lessonDisplay.classList.remove("hidden");

        lessonDisplay.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});

document.getElementById("close-lesson").addEventListener("click", function() {

    lessonDisplay.classList.add("hidden");

});


// MAGICAL ABILITY CHALLENGE

const spellMessages = {

    time: "⏳ Time traveller! Imagine all the wonderful stories you could explore across history!",

    invisibility: "👻 A master of mystery! You could explore secret magical libraries!",

    teleport: "🌌 An adventurer! Every corner of the universe would be just one blink away!"

};

document.querySelectorAll(".spell-option").forEach(function(button) {

    button.addEventListener("click", function() {

        const choice = button.dataset.spell;

        document.getElementById("spell-result").textContent =
            spellMessages[choice];

    });

});

// FAIRYTALE KINGDOM LOCATIONS

const fairytalePlaces = {

    castle: {
        title: "🏰 The Royal Castle",
        description:
            "Welcome to a magnificent castle with golden towers, grand halls and beautiful gardens. Every window holds a different story."
    },

    rose: {
        title: "🌹 The Enchanted Rose",
        description:
            "In a quiet garden grows a magical rose. Its golden glow lights up the garden, reminding everyone that even little things can hold extraordinary beauty."
    },

    ballroom: {
        title: "✨ The Royal Ballroom",
        description:
            "A magnificent ballroom filled with glowing chandeliers, beautiful music and sparkling lights. Tonight, the stars are the guests of honour."
    }

};

const fairytaleCards = document.querySelectorAll(".fairytale-card");

const fairytaleDisplay = document.getElementById("fairytale-display");

fairytaleCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const place = fairytalePlaces[card.dataset.place];

        document.getElementById("fairytale-place-title").textContent =
            place.title;

        document.getElementById("fairytale-place-description").textContent =
            place.description;

        fairytaleDisplay.classList.remove("hidden");

        fairytaleDisplay.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});

document.getElementById("fairytale-close").addEventListener("click", function() {

    fairytaleDisplay.classList.add("hidden");

});

// MULTIVERSE DIMENSIONS

const dimensions = {

    spider: {
        title: "🕷️ The Web Universe",
        description:
            "A city full of skyscrapers, amazing inventions and daring adventures. A clever masked hero swings through the city, always ready to help."
    },

    genius: {
        title: "🤖 The Genius Universe",
        description:
            "Welcome to a world of futuristic technology, brilliant ideas and extraordinary inventions. Here, imagination and intelligence work together."
    },

    chaos: {
        title: "💥 The Chaos Universe",
        description:
            "A wonderfully unpredictable dimension where unexpected surprises, hilarious moments and wild adventures are around every corner."
    }

};

document.querySelectorAll(".dimension-card").forEach(function(card) {

    card.addEventListener("click", function() {

        const dimension = dimensions[card.dataset.dimension];

        document.getElementById("dimension-title").textContent =
            dimension.title;

        document.getElementById("dimension-description").textContent =
            dimension.description;

        document.getElementById("dimension-display").classList.remove("hidden");

        document.getElementById("dimension-display").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});

document.getElementById("dimension-close").addEventListener("click", function() {

    document.getElementById("dimension-display").classList.add("hidden");

});


// SUPERPOWER CHALLENGE

const heroPowers = {

    strength:
        "💪 A powerhouse! You could lift impossible things and help people with your incredible strength.",

    intelligence:
        "🧠 A brilliant mind! You could invent extraordinary technology and solve the toughest mysteries.",

    speed:
        "⚡ Faster than a shooting star! You could explore the entire world in the blink of an eye."

};

document.querySelectorAll(".hero-option").forEach(function(button) {

    button.addEventListener("click", function() {

        const power = button.dataset.power;

        document.getElementById("hero-result").textContent =
            heroPowers[power];

    });

});


// =================================
// GOLDEN GARDEN FLOWER INTERACTIONS
// =================================

const flowerMessages = {

    sunshine: {
        title: "☀️ A Little Sunshine",
        description: "Some people make ordinary days feel a little brighter. Never forget that your presence can bring warmth to the world around you."
    },

    smile: {
        title: "🌼 A Little Smile",
        description: "Here's a tiny reminder to enjoy the little things: silly jokes, unexpected surprises and moments that make you smile."
    },

    magic: {
        title: "✨ A Little Magic",
        description: "Magic isn't always about spells and enchanted castles. Sometimes it's hidden in stories, kindness and the little moments we remember."
    },

    dreams: {
        title: "🌷 A Little Dream",
        description: "May your imagination always take you to wonderful places, and may you discover something beautiful in every new chapter."
    }

};

const sunflowerCards = document.querySelectorAll(".sunflower-card");

sunflowerCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const flowerName = card.dataset.flower;
        const message = flowerMessages[flowerName];

        document.getElementById("flower-title").textContent = message.title;

        document.getElementById("flower-description").textContent = message.description;

        document.getElementById("flower-message").classList.remove("hidden");

    });

});

document.getElementById("flower-close").addEventListener("click", function() {

    document.getElementById("flower-message").classList.add("hidden");

});


// =================================
// KINGDOM OF CATS INTERACTIONS
// =================================

const catCharacters = {

    king: {
        title: "👑 The Royal King",
        description: "This is the king of the castle. He believes every room belongs to him, every chair is his throne, and every human is his royal assistant. His Majesty does not accept arguments."
    },

    wizard: {
        title: "🪄 The Magic Cat",
        description: "A mysterious little wizard who knows all the secrets of the kingdom. His favourite spell? Making snacks disappear when nobody is watching!"
    },

    sleepy: {
        title: "😴 The Sleepy Prince",
        description: "The prince has three important duties: sleep, dream about snacks, and sleep again. His royal motto is: 'Tomorrow is a wonderful day to do absolutely nothing.'"
    },

    mischief: {
        title: "😼 The Mischief Maker",
        description: "Nobody knows what this little troublemaker is planning. One minute everything is peaceful, and the next minute the entire kingdom is investigating a mysterious missing sock."
    }

};

const royalCatCards = document.querySelectorAll(".royal-cat-card");

royalCatCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const catName = card.dataset.cat;
        const character = catCharacters[catName];

        document.getElementById("cat-character-title").textContent =
            character.title;

        document.getElementById("cat-character-description").textContent =
            character.description;

        document.getElementById("cat-character-display").classList.remove("hidden");

    });

});

document.getElementById("cat-character-close").addEventListener("click", function() {

    document.getElementById("cat-character-display").classList.add("hidden");

});


// =================================
// COZY BOOKSHOP INTERACTIONS
// =================================

const cozyBookMessages = {

    adventure: {
        title: "🗺️ The Adventure Book",
        description: "Once upon a time, a curious explorer discovered a mysterious map. It didn't lead to treasure or gold. It led to a thousand wonderful places waiting to be explored. The greatest adventures begin with curiosity!"
    },

    fairytale: {
        title: "👑 The Fairytale Book",
        description: "In a kingdom beyond the clouds stood a beautiful castle. Its greatest treasure wasn't a crown or a magical jewel. It was the imagination that made every ordinary day feel like a fairytale."
    },

    mystery: {
        title: "🔮 The Mystery Book",
        description: "A little golden key appeared between the pages of an old book. Nobody knew what it opened. Perhaps the best mysteries are the ones that make us curious enough to keep turning pages."
    },

    friendship: {
        title: "💌 The Friendship Book",
        description: "Some stories are written with ink, while others are written through laughter, silly conversations and unforgettable memories. Those are the stories worth keeping close."
    }

};

const cozyBookCards = document.querySelectorAll(".cozy-book-card");

cozyBookCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const bookName = card.dataset.book;
        const book = cozyBookMessages[bookName];

        document.getElementById("cozy-book-display-title").textContent =
            book.title;

        document.getElementById("cozy-book-display-description").textContent =
            book.description;

        document.getElementById("cozy-book-display").classList.remove("hidden");

    });

});

document.getElementById("cozy-book-close").addEventListener("click", function() {

    document.getElementById("cozy-book-display").classList.add("hidden");

});


// =================================
// CHAPTER 8: FINAL LETTER EXPERIENCE
// =================================

// OPEN THE LETTER

document.getElementById("open-letter-button").addEventListener("click", function() {

    document.getElementById("envelope-section").classList.add("hidden");

    document.getElementById("letter-paper").classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// FINISH THE LETTER

document.getElementById("finish-letter-button").addEventListener("click", function() {

    document.getElementById("letter-paper").classList.add("hidden");

    document.getElementById("final-surprise").classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// BACKGROUND MUSIC SYSTEM

const music = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");
const musicIcon = document.getElementById("music-icon");
const musicLabel = document.getElementById("music-label");

const chapterMusic = {
    entrance: "assets/audio/entrance.mp3",
    magic: "assets/audio/magic.mp3",
    fairytale: "assets/audio/fairytale.mp3",
    marvel: "assets/audio/marvel.mp3",
    garden: "assets/audio/garden.mp3",
    cats: "assets/audio/cats.mp3",
    bookshop: "assets/audio/bookshop.mp3",
    letter: "assets/audio/letter.mp3"
};

let currentTrack = "";
let musicEnabled = false;

function updateMusicButton() {
    if (music.paused) {
        musicIcon.textContent = "♫";
        musicLabel.textContent = "Play Music";
    } else {
        musicIcon.textContent = "Ⅱ";
        musicLabel.textContent = "Pause Music";
    }
}

function changeChapterMusic(chapterName) {
    const newTrack = chapterMusic[chapterName];

    if (!newTrack || newTrack === currentTrack) return;

    currentTrack = newTrack;
    music.src = newTrack;
    music.load();

    if (musicEnabled) {
        music.play()
            .then(updateMusicButton)
            .catch(() => {
                musicEnabled = false;
                updateMusicButton();
                console.error("Could not play:", newTrack);
            });
    }
}

musicToggle.addEventListener("click", async () => {
    if (music.paused) {
        if (!currentTrack) {
            console.log("Open a chapter first.");
            return;
        }

        try {
            await music.play();
            musicEnabled = true;
            updateMusicButton();
        } catch (error) {
            console.error("Music playback error:", error);
        }
    } else {
        music.pause();
        musicEnabled = false;
        updateMusicButton();
    }
});

music.addEventListener("ended", updateMusicButton);

// END BACKGROUND MUSIC SYSTEM