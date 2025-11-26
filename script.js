let reelsData = [
    {
        user: "fitnessbymegha",
        muted: true,
        likes: 27450,
        liked: false,
        comments: 540,
        shares: 87,
        follow: true,
        caption: "No gym? No problem. Do this 12-min workout at home.",
        video: "video1.mp4",
        dp: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6"
    },
    {
        user: "designbysan",
        muted: true,
        likes: 9820,
        liked: true,
        comments: 184,
        shares: 41,
        follow: false,
        caption: "UI tip: Padding is personality. Give your elements some space.",
        video: "video2.mp4",
        dp: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79"
    },
    {
        user: "frontend.ninja",
        muted: true,
        likes: 22150,
        liked: false,
        comments: 612,
        shares: 138,
        follow: true,
        caption: "When flexbox finally aligns the way you wanted 😭🔥",
        video: "video3.mp4",
        dp: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126"
    },
    {
        user: "snackstories",
        muted: true,
        likes: 18400,
        liked: false,
        comments: 310,
        shares: 95,
        follow: false,
        caption: "Tried making this cheesy fries at home… worth it 😭🧀",
        video: "video4.mp4",
        dp: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
    },
    {
        user: "nightvibes.fm",
        muted: true,
        likes: 7600,
        liked: true,
        comments: 120,
        shares: 39,
        follow: true,
        caption: "Rain + lo-fi + long drives >>> 🌧️🎶",
        video: "video5.mp4",
        dp: "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
    },
    {
        user: "techreviewbuzz",
        muted: true,
        likes: 17650,
        liked: false,
        comments: 410,
        shares: 89,
        follow: false,
        caption: "This mid-range phone actually shocked me 😳📱",
        video: "video6.mp4",
        dp: "https://images.unsplash.com/photo-1511367461989-f85a21fda167"
    },
    {
        user: "codescenes",
        muted: true,
        likes: 5400,
        liked: true,
        comments: 150,
        shares: 42,
        follow: true,
        caption: "Spent 3 hours debugging a comma… yes, a comma. 😭",
        video: "video7.mp4",
        dp: "https://images.unsplash.com/photo-1599566150163-29194dcaad36"
    },
    {
        user: "wanderwithniya",
        muted: true,
        likes: 30200,
        liked: false,
        comments: 690,
        shares: 180,
        follow: false,
        caption: "Manali snow sunrise is unreal ❄️🌄",
        video: "video8.mp4",
        dp: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d"
    },
    {
        user: "musictimes",
        muted: true,
        likes: 12400,
        liked: false,
        comments: 240,
        shares: 63,
        follow: true,
        caption: "A small piano loop I made last night 🎹✨",
        video: "video9.mp4",
        dp: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe"
    },
    {
        user: "travelwithriya",
        muted: true,
        likes: 54200,
        liked: false,
        comments: 822,
        shares: 201,
        follow: false,
        caption: "My solo Bali trip changed everything 🌴",
        video: "video10.mp4",
        dp: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
    }
];


let globalSound = false; 

let container = document.querySelector(".all-reels");

function showReelsOnce() {
    let ui = "";

    reelsData.forEach((r, i) => {
        ui += `
        <div class="reel" data-id="${i}">
            <video src="${r.video}" muted autoplay loop></video>

            <div class="mute" data-id="${i}">
                <i class="ri-volume-mute-fill"></i>
            </div>

            <div class="bottom">
                <div class="user">
                    <img src="${r.dp}">
                    <h4>${r.user}</h4>
                    <button class="followBtn" data-id="${i}">
                        ${r.follow ? "Unfollow" : "Follow"}
                    </button>
                </div>

                <h3>${r.caption}</h3>
            </div>

            <div class="right">
                <div class="likeBtn" data-id="${i}">
                    <h4>
                        ${r.liked ? `<i class="ri-heart-3-fill love"></i>` 
                                  : `<i class="ri-heart-3-line"></i>`}
                    </h4>
                    <h6 class="likesCount">${r.likes}</h6>
                </div>

                <div>
                    <i class="ri-chat-3-line"></i>
                    <h6>${r.comments}</h6>
                </div>

                <div>
                    <i class="ri-share-forward-line"></i>
                    <h6>${r.shares}</h6>
                </div>
            </div>
        </div>`;
    });

    container.innerHTML = ui;
}

showReelsOnce();

function updateLikeUI(id) {
    let reel = document.querySelector(`.reel[data-id="${id}"]`);

    reel.querySelector(".likesCount").innerText = reelsData[id].likes;

    reel.querySelector(".likeBtn h4").innerHTML =
        reelsData[id].liked
            ? `<i class="ri-heart-3-fill love"></i>`
            : `<i class="ri-heart-3-line"></i>`;
}

function updateFollowUI(id) {
    let btn = document.querySelector(`.followBtn[data-id="${id}"]`);
    btn.innerText = reelsData[id].follow ? "Unfollow" : "Follow";
}

function updateMuteUI(id) {
    let icon = document.querySelector(`.mute[data-id="${id}"] i`);

    icon.className = reelsData[id].muted
        ? "ri-volume-mute-fill"
        : "ri-volume-up-fill";
}

container.addEventListener("click", (e) => {

    if (e.target.closest(".likeBtn")) {
        let id = e.target.closest(".likeBtn").dataset.id;
        reelsData[id].liked = !reelsData[id].liked;
        reelsData[id].likes += reelsData[id].liked ? 1 : -1;

        updateLikeUI(id);
    }

    if (e.target.classList.contains("followBtn")) {
        let id = e.target.dataset.id;
        reelsData[id].follow = !reelsData[id].follow;
        updateFollowUI(id);
    }

    if (e.target.closest(".mute")) {
        let id = e.target.closest(".mute").dataset.id;

        reelsData[id].muted = !reelsData[id].muted;

        if (reelsData[id].muted === false) {
            globalSound = true;    
        } else {
            globalSound = false;    
        }

        updateMuteUI(id);

        let currentVideo = document.querySelector(`.reel[data-id="${id}"] video`);
        currentVideo.muted = reelsData[id].muted;
    }
});


function playOnlyActive() {
    let reelNodes = document.querySelectorAll(".reel");
    let height = window.innerHeight;
    let scrollTop = container.scrollTop;

    let activeIndex = Math.round(scrollTop / height);

    reelNodes.forEach((box, i) => {
        let vid = box.querySelector("video");

        if (i === activeIndex) {
            vid.play();

            if (globalSound) {
                vid.muted = false;
                reelsData[i].muted = false;
                updateMuteUI(i);
            } else {
                vid.muted = reelsData[i].muted;
            }

        } else {
            vid.pause();
            vid.muted = true;
        }
    });
}

container.addEventListener("scroll", playOnlyActive);
setTimeout(playOnlyActive, 200);
