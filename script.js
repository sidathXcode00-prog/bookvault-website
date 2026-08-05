// BookVault JavaScript


// Upload Button

const uploadButtons = document.querySelectorAll(".upload, .outline-btn");


uploadButtons.forEach(button => {

    button.addEventListener("click", () => {

        alert("Upload PDF feature coming soon 📚");

    });

});




// Explore Books Button

const exploreButton = document.querySelector(".primary-btn");


exploreButton.addEventListener("click", () => {

    alert("Opening Book Library 📖");

});





// Glass Card Mouse Move Effect


const bookCard = document.querySelector(".glass-book");


bookCard.addEventListener("mousemove", (e)=>{


    const x = e.clientX - bookCard.offsetLeft;

    const y = e.clientY - bookCard.offsetTop;


    bookCard.style.transform =
    `rotateX(${y/50}deg) rotateY(${x/50}deg)`;


});



bookCard.addEventListener("mouseleave",()=>{


    bookCard.style.transform =
    "rotateX(0) rotateY(0)";


});





// Scroll Reveal Animation


const revealElements = document.querySelectorAll(
".hero-content, .glass-book, .stats"
);



window.addEventListener("scroll", ()=>{


    revealElements.forEach(element=>{


        const position =
        element.getBoundingClientRect().top;


        if(position < window.innerHeight - 100){


            element.style.opacity="1";

            element.style.transform="translateY(0)";


        }


    });


});




// Initial Animation Style


revealElements.forEach(element=>{


    element.style.opacity="0";

    element.style.transform="translateY(40px)";

    element.style.transition="0.8s ease";


});

// Load Books


const bookContainer =
document.getElementById("bookContainer");



if(bookContainer){


books.forEach(book=>{


bookContainer.innerHTML += `


<div class="book-card">


<div class="book-image">

${book.cover}

</div>



<h3>
${book.title}
</h3>



<p>
${book.author}
</p>



<div class="book-info">


<span>
${book.size}
</span>


<span>
⭐ ${book.rating}
</span>


</div>



<button onclick="openBook(${book.id})">

View Book

</button>



</div>


`;



});


}






// Open Book Page


function openBook(id){


window.location.href =
`book.html?id=${id}`;


}

