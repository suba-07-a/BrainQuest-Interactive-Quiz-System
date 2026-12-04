// All quiz questions and answers are stored in JavaScript arrays.
// "answer" is the index of the correct option (0 = first option).
const quizData = [
  {
    topic: "HTML", icon: "📄",
    questions: [
      { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], answer: 0 },
      { q: "Which tag creates a hyperlink?", options: ["<link>", "<a>", "<href>", "<nav>"], answer: 1 },
      { q: "Which tag is used for the largest heading?", options: ["<h6>", "<head>", "<h1>", "<heading>"], answer: 2 },
      { q: "Which attribute gives alternative text for an image?", options: ["title", "src", "name", "alt"], answer: 3 },
      { q: "Which tag creates an unordered list?", options: ["<ul>", "<ol>", "<li>", "<list>"], answer: 0 }
    ]
  },
  {
    topic: "CSS", icon: "🎨",
    questions: [
      { q: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style System", "Colorful Style Sheets"], answer: 1 },
      { q: "Which property changes the text color?", options: ["font-color", "text-style", "color", "background"], answer: 2 },
      { q: "Which selector targets an element with id 'box'?", options: [".box", "box", "*box", "#box"], answer: 3 },
      { q: "Which property adds space inside an element's border?", options: ["padding", "margin", "spacing", "gap-outside"], answer: 0 },
      { q: "Which value of 'display' enables Flexbox?", options: ["block", "flex", "inline", "float"], answer: 1 }
    ]
  },
  {
    topic: "JavaScript", icon: "⚡",
    questions: [
      { q: "Which keyword declares a constant?", options: ["var", "let", "const", "fixed"], answer: 2 },
      { q: "Which method adds an item to the end of an array?", options: ["pop()", "shift()", "add()", "push()"], answer: 3 },
      { q: "What does DOM stand for?", options: ["Document Object Model", "Data Object Management", "Digital Order Method", "Document Oriented Mode"], answer: 0 },
      { q: "What is the result of typeof [] ?", options: ["array", "object", "list", "undefined"], answer: 1 },
      { q: "Which method attaches an event to an element?", options: ["attach()", "onEvent()", "addEventListener()", "listen()"], answer: 2 }
    ]
  },
  {
    topic: "General Knowledge", icon: "🌍",
    questions: [
      { q: "What is the capital of Tamil Nadu?", options: ["Coimbatore", "Chennai", "Madurai", "Salem"], answer: 1 },
      { q: "Which planet is known as the Red Planet?", options: ["Venus", "Jupiter", "Mars", "Saturn"], answer: 2 },
      { q: "Who wrote the Thirukkural?", options: ["Bharathiyar", "Kambar", "Ilango Adigal", "Thiruvalluvar"], answer: 3 },
      { q: "What is the national bird of India?", options: ["Peacock", "Parrot", "Eagle", "Sparrow"], answer: 0 },
      { q: "How many continents are there?", options: ["5", "7", "6", "8"], answer: 1 }
    ]
  }
];
