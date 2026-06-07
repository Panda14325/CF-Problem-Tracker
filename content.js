const bookmarkImgURL=chrome.runtime.getURL("assets/bookmark.png");
window.addEventListener("load",addBookmarkButton);

const azProblemKey="azProblemKey";

const observer = new MutationObserver(()=>{
    addBookmarkButton();
});

observer.observe(document.body, {childList: true, subtree: true});

addBookmarkButton();

function onProblemsPage(){
    return window.location.pathname.startsWith('/problems/');
}

function addBookmarkButton(){
    if(!onProblemsPage()||document.getElementById("add-bookmark-button")) return;

    const bookmarkButton= document.createElement('img');
    bookmarkButton.id="add-bookmark-button";
    bookmarkButton.src=bookmarkImgURL;
    bookmarkButton.style.height="30px";
    bookmarkButton.style.width="30px";
    bookmarkButton.style.marginLeft = "10px";
    bookmarkButton.style.cursor="pointer";

    const title = document.getElementsByClassName("font-rubik text-fg-grey-primary text-xl leading-[130%] font-bold")[0];
    title.parentNode.insertAdjacentElement("afterend",bookmarkButton);
    bookmarkButton.addEventListener("click",addNewBookmarkHandler);
}

async function addNewBookmarkHandler(){
    const currentBookmarks = await getCurrentBookmarks();

    const azProblemURL=window.location.href;
    const uniqueId=extractUniqueId(azProblemURL);
    const problemName=document.getElementsByClassName("font-rubik text-fg-grey-primary text-xl leading-[130%] font-bold")[0].innerText;
    
    if(currentBookmarks.some((bookmark) => bookmark.id === uniqueId))return;
    
    const bookmarkObj = {
        id: uniqueId,
        name: problemName,
        url: azProblemURL
    }

    const updatedBookmarks = [...currentBookmarks,bookmarkObj];

    chrome.storage.sync.set({azProblemKey:updatedBookmarks},()=>{
        console.log("Updated the bookmarks correctly to",updatedBookmarks);
    })
}

function extractUniqueId(url){
    const start=url.indexOf("problems/")+"problems/".length;
    const end=url.indexOf("?",start);
    return end === -1? url.substring(start) : url.substring(start,end);
}

function getCurrentBookmarks(){
    return new Promise((resolve,reject) => {
        chrome.storage.sync.get([azProblemKey],(results)=> {
            resolve(results[azProblemKey]|| []);
        });
    });
}
