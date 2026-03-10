const shortcutData = [
    {question:"Copy selected text", answer:"ctrl+c"},
    {question:"Paste copied text", answer:"ctrl+v"},
    {question:"Cut selected text", answer:"ctrl+x"},
    {question:"Undo last action", answer:"ctrl+z"},
    {question:"Redo last action", answer:"ctrl+y"},
    {question:"Select all content", answer:"ctrl+a"},
    {question:"Save file", answer:"ctrl+s"},
    {question:"Open new tab", answer:"ctrl+t"}
];

let currentIndex = 0;

function showShortcut(){
    document.getElementById("shortcutQuestion").innerText =
        shortcutData[currentIndex].question;
    document.getElementById("shortcutInput").value="";
    document.getElementById("shortcutResult").innerText="";
}

function checkShortcut(){
    const user = document.getElementById("shortcutInput").value.toLowerCase().replace(/\s/g,'');
    const correct = shortcutData[currentIndex].answer;

    if(user === correct){
        document.getElementById("shortcutResult").innerText = "✅ Correct!";
    }else{
        document.getElementById("shortcutResult").innerText =
        "❌ Correct shortcut: " + correct.toUpperCase();
    }
}

function nextShortcut(){
    currentIndex = (currentIndex + 1) % shortcutData.length;
    showShortcut();
}

window.onload = showShortcut;0'