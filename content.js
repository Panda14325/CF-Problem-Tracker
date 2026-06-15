const bookmarkImgURL=chrome.runtime.getURL("assets/bookmark.png");
const savedImgURL = chrome.runtime.getURL("assets/save.png");

window.addEventListener("load", addBookmarkButton);
const cfProblemKey="cfProblemKey";

// const observer = new MutationObserver(()=>{
//     addBookmarkButton();
// });

//observer.observe(document.body, {childList: true, subtree: true});

//addBookmarkButton();

function onProblemsPage(){
    return window.location.pathname.includes('/problem/');
}

async function addBookmarkButton(){
    if(!onProblemsPage()||document.getElementById("add-bookmark-button")) return;
    
    const currentBookmarks = await getCurrentBookmarks();

    const bookmarkButton= document.createElement('img');
    bookmarkButton.id="add-bookmark-button";
    bookmarkButton.src=bookmarkImgURL;
    bookmarkButton.style.height="30px";
    bookmarkButton.style.width="30px";
    bookmarkButton.style.marginLeft = "10px";
    bookmarkButton.style.cursor="pointer";

    if (currentBookmarks.some(bookmark => bookmark.id === extractUniqueId())) {
      bookmarkButton.src = savedImgURL;
    }

    const title = document.querySelector(".problem-statement .title");
    if (!title) return;
    title.parentNode.insertAdjacentElement("afterend",bookmarkButton);
    bookmarkButton.addEventListener("click",(event)=>{
        addNewBookmarkHandler(event.target);
    });
}

async function addNewBookmarkHandler(bookmarkButton){
    const currentBookmarks = await getCurrentBookmarks();

    const cfProblemURL=window.location.href;
    const uniqueId=extractUniqueId();
    const problemName=document.querySelector(".problem-statement .title").innerText;
    
    if(currentBookmarks.some((bookmark) => bookmark.id === uniqueId))return;
    
    const bookmarkObj = {
        id: uniqueId,
        name: problemName,
        url: cfProblemURL
    }

    const updatedBookmarks = [...currentBookmarks,bookmarkObj];

    chrome.storage.sync.set({cfProblemKey:updatedBookmarks},()=>{
        console.log("Updated the bookmarks correctly to",updatedBookmarks);
        bookmarkButton.src = savedImgURL;

    });
}

function extractUniqueId() {
    return window.location.pathname;
}

function getCurrentBookmarks(){
    return new Promise((resolve,reject) => {
        chrome.storage.sync.get([cfProblemKey],(results)=> {
            resolve(results[cfProblemKey]|| []);
        });
    });
}
