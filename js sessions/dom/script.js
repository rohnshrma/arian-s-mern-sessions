// DOM : Document Object Model
// When the browser opens an HTML file, it doesn't keep it as plain text.
// It turns every tag into a JS object and joins them in a family tree
// (html is the grandparent, body is the parent, h1 and p are the kids and so on).
// That tree is called the DOM. "document" is the top of that tree,
// and through it JS can find any tag, read it, change it, or listen to it.
// Think of the HTML file as a house plan, and the DOM as the real house
// that JS can walk into and repaint, rearrange or put a doorbell on.

// ---------------- 1. FINDING (SELECTING) ELEMENTS ----------------

// the OLD ways (getElement...)

// getElementById finds the ONE tag with this id (no # needed here)
// ids should be unique on a page, so we only ever get one thing back
// console.log(document.getElementById("heading"));
// getElementsByClassName finds EVERY tag with this class (no . needed here)
// it gives back an HTMLCollection, which looks like an array but is NOT a real one
// (so no forEach, map etc. on it directly)
// console.log(document.getElementsByClassName("para"));
// getElementsByTagName finds EVERY tag of this type, here every <p>
// also gives back an HTMLCollection
// console.log(document.getElementsByTagName("p"));

// the NEW ways (querySelector), these use CSS selectors, same as in a CSS file
// # for id, . for class, and just the name for a tag

// querySelector gives back only the FIRST match it finds, never more than one
// "#heading" -> the tag whose id is heading
// console.log(document.querySelector("#heading"));
// ".para" -> the FIRST tag with class para (the other two get ignored)
// console.log(document.querySelector(".para"));
// "p" -> the FIRST <p> tag on the page
// console.log(document.querySelector("p"));

// querySelectorAll gives back EVERY match, inside a NodeList
// a NodeList is also not a real array, but it DOES have forEach
// even if only one thing matches (like an id), you still get a list with 1 item in it
// console.log(document.querySelectorAll("#heading"));
// all 3 paragraphs with class para
// console.log(document.querySelectorAll(".para"));
// all <p> tags on the page
// console.log(document.querySelectorAll("p"));

// we grab the h1 once and keep it in a box called heading,
// so we don't have to search the page again and again every time we need it
const heading = document.querySelector("#heading");

// ---------------- 2. READING THE CONTENT ----------------

// innerHTML -> gives the text WITH the tags inside it, so you see "Hello <u>world</u>"
// console.log(heading.innerHTML);
// innerText -> gives only the text you can SEE on screen, tags removed, "Hello world"
// it cares about CSS, so text hidden with display:none won't show up
// console.log(heading.innerText);
// textContent -> also only text, no tags, but it gives ALL the text,
// even hidden text and the extra spaces/new lines from the HTML file
// console.log(heading.textContent);

// ---------------- 3. CHANGING THE CONTENT ----------------

// innerText treats everything as plain text, so the <u> tags show up on screen as letters
// you will literally see "Bye Bye <u>World</u>" on the page
// heading.innerText = "Bye Bye <u>World</u>";
// textContent does the same thing here, tags show up as plain letters
// heading.textContent = "Bye Bye <u>World</u>";
// innerHTML reads the tags as real HTML, so "World" actually gets underlined
// careful : never put text typed by a user inside innerHTML,
// someone could type a sneaky <script> or <img> tag and run their own code on your page
// heading.innerHTML = "Bye Bye <u>World</u>";

// ---------------- 4. CHANGING THE STYLE (CSS) ----------------

// .style shows every CSS property this tag can have, as one big object
// only the ones written inline (inside style="") will have a value
// console.log(heading.style);

// overwrites the pre written inline css
// giving style a whole string wipes out the old inline CSS (blue color and orange border are gone)
// and puts only "color:pink" in its place
// heading.style = "color:pink";

// set a specific property
// this changes only ONE property and leaves the rest alone
// in CSS it's border-color, but in JS dashes aren't allowed in names,
// so we write it in camelCase : borderColor, backgroundColor, fontSize etc.
// heading.style.borderColor = "green";

// ---------------- 5. ATTRIBUTES ----------------
// attributes are the extra info written inside the opening tag, like id="", class="", src="", style=""

// .attributes gives a list of every attribute on the h1 (here id and style)
console.log(heading.attributes);
// getAttribute reads the value of one attribute, here we get "heading"
console.log(heading.getAttribute("id"));
// here we get the whole inline style as a string : "color: blue; border: 2px solid orange"
console.log(heading.getAttribute("style"));

// setAttribute(name, value) adds an attribute, or changes it if it's already there
// the h1 had no class before, now it becomes <h1 class="one" ...>
heading.setAttribute("class", "one");

// print the list again, now it has 3 attributes : id, style and class
console.log(heading.attributes);

// reading it back to prove it worked, prints "one"
console.log(heading.getAttribute("class"));

// ---------------- 6. EVENTS ----------------
// an event is something that happens on the page : a click, a key press, mouse moving etc.
// addEventListener("what to wait for", what to do) is like putting a doorbell on the h1.
// JS doesn't keep checking, the browser rings our function when the click happens.
// the arrow function is a callback, we don't call it ourselves, the browser calls it for us.

// "click" -> run the function below every time someone clicks the heading
heading.addEventListener("click", () => {
  // find the first <img> on the page
  document
    .querySelector("img")
    // and swap its src (the picture address) to a new link,
    // so the old picture is replaced with a new one without reloading the page
    .setAttribute(
      "src",
      "https://m.media-amazon.com/images/S/pv-target-images/eff581eef749ceb4d19a8c928c54d6474d24756be635030777d1a0e356cc9cef._SX1080_FMjpg_.jpg",
    );
});

// quick recap :
// find it      -> getElementById, getElementsByClassName, getElementsByTagName,
//                 querySelector (first match), querySelectorAll (all matches)
// read/change  -> innerHTML (with tags), innerText (visible text), textContent (all text)
// style it     -> el.style.property = "value" (camelCase names)
// attributes   -> attributes, getAttribute, setAttribute
// react to it  -> addEventListener("click", callback)

let newDiv = document.createElement("div");

newDiv.innerHTML = "<h2>hello world</h2>";

document.querySelector("#main").appendChild(newDiv);
