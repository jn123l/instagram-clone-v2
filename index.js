const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 12504
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

const main = document.getElementById("main")

function renderPage() {
    let contentString = ""

    for (let i = 0; i < posts.length; i++) {
        contentString += 
        `
            <section>
                <div class="flex-column">
                    <div class="poster-info">
                        <div>
                            <img class="profile-picture" src="${posts[i].avatar}">
                        </div>
                        <div class="text-info">
                            <p class="bold name">${posts[i].name}</p>
                            <p class="location">${posts[i].location}</p>
                        </div>
                    </div>
                    <img class="post" id="like-post${i+1}" src="${posts[i].post}">
                    <div class="interactive">
                        <img class="btn btn-like" id="like-btn${i+1}" src="images/icon-heart.png">
                        <img class="btn btn-comment" src="images/icon-comment.png">
                        <img class="btn btn-share" src="images/icon-dm.png">
                        <p class="bold likes" id="likes-el${i+1}">${(posts[i].likes).toLocaleString("en-US")} likes</p>
                        <p class="comment"><span class="bold">${posts[i].username}</span> ${posts[i].comment}</p>
                    </div>
                </div>
            </section>
        `
    }
    main.innerHTML += contentString
}

renderPage()

const likeBtn1 = document.getElementById("like-btn1")
const likeBtn2 = document.getElementById("like-btn2")
const likeBtn3 = document.getElementById("like-btn3")

const likePost1 = document.getElementById("like-post1") 
const likePost2 = document.getElementById("like-post2")
const likePost3 = document.getElementById("like-post3")

const likeEl1 = document.getElementById("likes-el1")
const likeEl2 = document.getElementById("likes-el2")
const likeEl3 = document.getElementById("likes-el3")

let isLiked1 = false
let isLiked2 = false
let isLiked3 = false

likeBtn1.addEventListener("click", function(event) { 
    if (!isLiked1) {
        posts[0].likes++
        likeEl1.textContent = `${(posts[0].likes).toLocaleString("en-US")} likes`
        likeBtn1.src = "images/icon-heart-red.png"
        isLiked1 = true
    }
    else {
        posts[0].likes--
        likeEl1.textContent = `${(posts[0].likes).toLocaleString("en-US")} likes`
        likeBtn1.src = "images/icon-heart.png"
        isLiked1 = false
    }
})

likeBtn2.addEventListener("click", function(event) { 
    if (!isLiked2) {
        posts[1].likes++
        likeEl2.textContent = `${(posts[1].likes).toLocaleString("en-US")} likes`
        likeBtn2.src = "images/icon-heart-red.png"
        isLiked2 = true
    }
    else {
        posts[1].likes--
        likeEl2.textContent = `${(posts[1].likes).toLocaleString("en-US")} likes`
        likeBtn2.src = "images/icon-heart.png"
        isLiked2 = false
    }
})

likeBtn3.addEventListener("click", function(event) { 
    if (!isLiked3) {
        posts[2].likes++
        likeEl3.textContent = `${(posts[2].likes).toLocaleString("en-US")} likes`
        likeBtn3.src = "images/icon-heart-red.png"
        isLiked3 = true
    }
    else {
        posts[2].likes--
        likeEl3.textContent = `${(posts[2].likes).toLocaleString("en-US")} likes`
        likeBtn3.src = "images/icon-heart.png"
        isLiked3 = false
    }
})

likePost1.addEventListener("dblclick", function(event) { 
    if (!isLiked1) {
        posts[0].likes++
        likeEl1.textContent = `${(posts[0].likes).toLocaleString("en-US")} likes`
        likeBtn1.src = "images/icon-heart-red.png"
        isLiked1 = true
    }
})

likePost2.addEventListener("click", function(event) { 
    if (!isLiked2) {
        posts[1].likes++
        likeEl2.textContent = `${(posts[1].likes).toLocaleString("en-US")} likes`
        likeBtn2.src = "images/icon-heart-red.png"
        isLiked2 = true
    }
})

likePost3.addEventListener("click", function(event) { 
    if (!isLiked3) {
        posts[2].likes++
        likeEl3.textContent = `${(posts[2].likes).toLocaleString("en-US")} likes`
        likeBtn3.src = "images/icon-heart-red.png"
        isLiked3 = true
    }
})