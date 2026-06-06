const bookmarkImgURL=chrome.runtime.getURL("assets/bookmark.png");
window.addEventListener("load",addBookmarkButton);

function addBookmarkButton(){
    const bookmarkButton= document.createElement('img');
    bookmarkButton.id="add-bookmark-button";
    bookmarkButton.src=bookmarkImgURL;
    bookmarkButton.style.height="30px";
    bookmarkButton.style.width="30px";
    bookmarkButton.style.marginLeft = "10px";

    const title = document.getElementsByClassName("font-rubik text-fg-grey-primary text-xl leading-[130%] font-bold")[0];
    title.parentNode.insertAdjacentElement("afterend",bookmarkButton);
}
